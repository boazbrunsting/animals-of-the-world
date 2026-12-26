/* Backups: a .zip with backup.json and, in a full backup, the photos as separate
 * files. Uses Store for the data and knows nothing about the screens.
 *
 * backup.json, format 2:
 *   {app:'wildlog', format:2, kind:'full'|'quick', exported, regions:[{id,name}],
 *    sightings:[...], photos:[{...details, file:'photos/x.jpg'}]}
 * Sightings and photo details are as described in storage.js. "file" is only
 * there if the picture is in the zip. Format 1 was a bare .json with "v":1 and
 * the photos inside the sightings.
 */
const Backup=(()=>{
  const FORMAT=2;
  const problem=message=>Object.assign(new Error(message), {forUser:true});

  /* ---------- zip ---------- */
  const CRC_TABLE=Uint32Array.from({length:256}, (_,n)=>{
    for(let k=0;k<8;k++) n=n&1 ? 0xEDB88320^(n>>>1) : n>>>1;
    return n;
  });
  function crc32(bytes){
    let c=0xFFFFFFFF;
    for(let i=0;i<bytes.length;i++) c=CRC_TABLE[(c^bytes[i])&0xFF]^(c>>>8);
    return (c^0xFFFFFFFF)>>>0;
  }
  // [size, value] pairs, little-endian
  function fields(...pairs){
    const view=new DataView(new ArrayBuffer(pairs.reduce((n,[size])=>n+size,0)));
    let at=0;
    for(const [size,value] of pairs){ size===2 ? view.setUint16(at,value,true) : view.setUint32(at,value,true); at+=size; }
    return view.buffer;
  }
  // Files are stored as they are: photos don't get smaller by zipping.
  function zipWriter(){
    const parts=[], directory=[], now=new Date();
    const time=now.getHours()<<11 | now.getMinutes()<<5 | now.getSeconds()>>1;
    const date=(now.getFullYear()-1980)<<9 | (now.getMonth()+1)<<5 | now.getDate();
    let offset=0;
    return {
      add(name, bytes){
        const nameBytes=new TextEncoder().encode(name);
        const common=[[2,20],[2,0x0800],[2,0],[2,time],[2,date],[4,crc32(bytes)],[4,bytes.length],[4,bytes.length],[2,nameBytes.length],[2,0]];
        // a Blob per file, so the browser can keep them out of memory
        parts.push(new Blob([fields([4,0x04034b50],...common), nameBytes, bytes]));
        directory.push(fields([4,0x02014b50],[2,20],...common,[2,0],[2,0],[2,0],[4,0],[4,offset]), nameBytes);
        offset+=30+nameBytes.length+bytes.length;
        if(offset>0xF0000000 || directory.length/2>65000) throw problem('There are too many photos for one backup file (the limit is about 4 GB).');
      },
      finish(){
        const size=directory.reduce((n,d)=>n+d.byteLength,0), count=directory.length/2;
        return new Blob([...parts, ...directory, fields([4,0x06054b50],[2,0],[2,0],[2,count],[2,count],[4,size],[4,offset],[2,0])], {type:'application/zip'});
      },
    };
  }
  const view=async blob=>new DataView(await blob.arrayBuffer());
  // name -> function that reads the file. Also reads zips made by other
  // programs, because a Mac may unpack a downloaded backup by itself and the
  // user then has to zip it again.
  async function readZip(file){
    const tailStart=Math.max(0, file.size-65557), tail=await view(file.slice(tailStart));
    let end=tail.byteLength-22;
    while(end>=0 && tail.getUint32(end,true)!==0x06054b50) end--;
    if(end<0) throw problem('This backup file is incomplete. Try copying it to this device again.');
    const count=tail.getUint16(end+10,true), size=tail.getUint32(end+12,true), start=tail.getUint32(end+16,true);
    if(start===0xFFFFFFFF || count===0xFFFF || start+size>file.size) throw problem('This backup file is damaged or too large to read.');
    const dir=await view(file.slice(start, start+size)), entries=new Map();
    for(let i=0, at=0; i<count; i++){
      if(at+46>dir.byteLength || dir.getUint32(at,true)!==0x02014b50) throw problem('This backup file is damaged.');
      const method=dir.getUint16(at+10,true), crc=dir.getUint32(at+16,true), packed=dir.getUint32(at+20,true);
      const nameLength=dir.getUint16(at+28,true), offset=dir.getUint32(at+42,true);
      const name=new TextDecoder().decode(new Uint8Array(dir.buffer, at+46, nameLength));
      entries.set(name, async()=>{
        const head=await view(file.slice(offset, offset+30));
        if(head.byteLength<30 || head.getUint32(0,true)!==0x04034b50) throw new Error('Damaged zip entry '+name);
        const from=offset+30+head.getUint16(26,true)+head.getUint16(28,true);
        let data=file.slice(from, from+packed);
        if(method===8) data=await new Response(data.stream().pipeThrough(new DecompressionStream('deflate-raw'))).blob();
        else if(method!==0) throw new Error('Unknown compression in '+name);
        const bytes=new Uint8Array(await data.arrayBuffer());
        if(crc32(bytes)!==crc) throw new Error('Damaged zip entry '+name);
        return bytes;
      });
      at+=46+nameLength+dir.getUint16(at+30,true)+dir.getUint16(at+32,true);
    }
    return entries;
  }

  /* ---------- export ---------- */
  const EXTENSIONS={'image/jpeg':'jpg','image/png':'png','image/webp':'webp','image/gif':'gif'};
  // Resolves to {blob, name, photos, missing}; missing counts photos that belong
  // to a sighting but aren't on this device, so can't be in the backup.
  async function create({withPhotos, regions, onProgress=()=>{}}){
    const sightings=Store.sightings(), zip=zipWriter(), photos=[], names=new Set();
    const withPhoto=sightings.filter(s=>s.photoId);
    let included=0, missing=0;
    for(const [i,s] of withPhoto.entries()){
      const entry={...(Store.photo(s.photoId) || Store.newPhoto(s.photoId))};
      delete entry.file;
      if(withPhotos){
        const file=await Store.photoFile(s.photoId);
        if(file){
          const base=s.photoId.replace(/[^\w-]/g,'_'), ext=EXTENSIONS[file.type]||'img';
          let name=`photos/${base}.${ext}`;
          for(let n=2; names.has(name.toLowerCase()); n++) name=`photos/${base}-${n}.${ext}`;
          names.add(name.toLowerCase());
          zip.add(name, new Uint8Array(await file.arrayBuffer()));
          entry.file=name; included++;
        } else missing++;
        onProgress(i+1, withPhoto.length);
      }
      photos.push(entry);
    }
    const kind=withPhotos?'full':'quick';
    zip.add('backup.json', new TextEncoder().encode(JSON.stringify({app:'wildlog', format:FORMAT, kind, exported:Date.now(), regions, sightings, photos}, null, 2)));
    const d=new Date(), day=[d.getFullYear(), d.getMonth()+1, d.getDate()].map(n=>String(n).padStart(2,'0')).join('-');
    return {blob:zip.finish(), name:`wildlog-${kind}-backup-${day}.zip`, photos:included, missing};
  }

  /* ---------- import ---------- */
  // -> {data, readPhoto(name)}
  async function read(file){
    const start=new Uint8Array(await file.slice(0,4).arrayBuffer());
    let text, readPhoto=async()=>null;
    if(start[0]===0x50 && start[1]===0x4B){
      const entries=await readZip(file);
      const name=[...entries.keys()].filter(n=>/(^|\/)backup\.json$/.test(n) && !n.startsWith('__MACOSX/')).sort((a,b)=>a.length-b.length)[0];
      if(!name) throw problem('This zip file is not a backup of this app.');
      const folder=name.slice(0, -'backup.json'.length);
      try{ text=new TextDecoder().decode(await entries.get(name)()); }
      catch(e){ throw problem('This backup file is damaged.'); }
      readPhoto=async n=>entries.has(folder+n) ? entries.get(folder+n)() : null;
    } else text=await file.text();
    let data; try{ data=JSON.parse(text); }catch(e){ throw problem('Could not read that backup file.'); }
    if(!data || !Array.isArray(data.sightings)) throw problem('Could not read that backup file.');
    if(data.format>FORMAT) throw problem('This backup was made by a newer version of the app. Update the app first, then import it again.');
    return {data, readPhoto};
  }
  // Adds what this device doesn't have yet. A sighting that is already here stays
  // as it is; it only gets its photo back if it has none here. So nothing is ever
  // removed or overwritten, and importing twice changes nothing.
  // Resolves to {added, restored, unreadable}: new sightings, photos added to
  // sightings that were already here, and photos the file should have but hasn't.
  async function restore(file, onProgress=()=>{}){
    const {data, readPhoto}=await read(file);
    await Store.refresh();
    const details=new Map((Array.isArray(data.photos) ? data.photos : []).filter(p=>p && p.id).map(p=>[String(p.id),p]));
    const items=Store.fromLegacy(data.sightings);
    const result={added:0, restored:0, unreadable:0};
    let batch=[], batchBytes=0, added=0, restored=0;
    const usedPhotoIds=new Set(Store.sightings().map(s=>s.photoId));
    const flush=async()=>{
      try{ await Store.put(batch); }
      catch(e){ e.imported=result; throw e; }
      result.added+=added; result.restored+=restored;
      batch=[]; batchBytes=added=restored=0;
    };
    for(const [i,item] of items.entries()){
      let {sighting, photo, file:picture}=item;
      const here=Store.sighting(sighting.id);
      const photoId=sighting.photoId;
      const wanted=photoId && (!here || !here.photoId || (here.photoId===photoId && !Store.hasFile(photoId)));
      if(wanted && !picture){
        const {file:name, ...info}=details.get(photoId) || {};
        photo=Store.newPhoto(photoId, {...info, id:photoId});
        if(name){
          const bytes=await readPhoto(name).catch(()=>null);
          if(bytes) picture=new Blob([bytes], {type:/^image\/[\w.+-]+$/.test(info.type) ? info.type : 'image/jpeg'});
          else result.unreadable++;
        }
      }
      if(photo && picture) photo={...photo, type:picture.type, size:picture.size};
      if(!here){
        // never take over the photo of another sighting
        if(photo && usedPhotoIds.has(photoId)){ photo={...photo, id:`${photoId}-${sighting.id}`}; sighting={...sighting, photoId:photo.id}; }
        if(photo) usedPhotoIds.add(photo.id);
        batch.push({sighting, photo, file:picture}); added++;
      } else if(wanted && picture){
        if(here.photoId) batch.push({photo:{...Store.photo(photoId), ...photo, libraryLink:(Store.photo(photoId)||photo).libraryLink}, file:picture});
        else if(!usedPhotoIds.has(photoId)){ usedPhotoIds.add(photoId); batch.push({sighting:{...here, photoId}, photo, file:picture}); }
        else { onProgress(i+1, items.length); continue; }
        restored++;
      }
      batchBytes+=picture ? picture.size : 0;
      if(batchBytes>8e6 || batch.length>=200){ await flush(); }
      onProgress(i+1, items.length);
    }
    if(batch.length) await flush();
    return result;
  }

  return {create, restore};
})();

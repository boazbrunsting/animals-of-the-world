/* All reading and saving of the user's own data goes through Store. Nothing
 * else in the app touches IndexedDB or localStorage, so a native app can swap
 * in its own storage by providing another Store with the same functions:
 *
 *   open()                  start up; upgrades data of older versions
 *   problem()               null, or what went wrong in open(): 'upgrade' (older
 *                           data could not be moved, saving is off), 'unreadable'
 *                           (an older list is damaged and was left alone) or
 *                           'unavailable' (no storage at all)
 *   refresh()               read again, in case another tab changed something
 *   sightings()             all sightings
 *   sighting(id), photo(id) one sighting, or the details of one photo
 *   hasFile(photoId)        is the picture itself on this device?
 *   photoFile(photoId)      promise of the picture as a Blob, null if not here
 *   put(items)              save [{sighting, photo, file}] together: all or
 *                           nothing. Each part is optional; file is a Blob. A
 *                           photo that a sighting no longer uses is deleted.
 *   remove(sightingId)      delete a sighting and its photo
 *   eraseAll()
 *   photoUsage()            {count, bytes} of the pictures on this device
 *   protect(), isProtected() ask the system not to clear the data, and whether
 *                           it agreed
 *   pref(key), setPref()    small settings, fine to lose
 *
 * A sighting: {id, speciesId, region, date, lat, lng, acc, notes, photoId}
 * A photo:    {id, libraryLink,                  link to the phone's own photo
 *                                                library, empty until there is one
 *              originalName, takenAt,            as they were before compressing,
 *              originalWidth, originalHeight,    '' or null if not known
 *              type, size, width, height}        of the picture we keep
 */
const Store=(()=>{
  const FIRST_REGION='southern-africa'; // the only region there was before regions existed
  const LEGACY_KEY='wildlog_sightings_v1'; // everything, photos included, until December 2026
  const DB_NAME='wildlog';

  /* ---------- IndexedDB ---------- */
  // "files" holds the pictures apart from their details, so the details can be
  // read without loading the pictures. They are kept as the bytes of the image
  // file rather than as Blobs, because Safari has a history of losing Blobs that
  // are stored in IndexedDB (WebKit bugs 235687 and 240216, among others).
  let dbPromise=null;
  function connect(){
    if(!dbPromise){
      dbPromise=new Promise((resolve,reject)=>{
        const timer=setTimeout(()=>reject(new Error('IndexedDB did not answer')), 15000);
        const req=indexedDB.open(DB_NAME,1);
        req.onupgradeneeded=()=>{
          req.result.createObjectStore('sightings',{keyPath:'id'});
          req.result.createObjectStore('photos',{keyPath:'id'});
          req.result.createObjectStore('files');
        };
        req.onerror=()=>{ clearTimeout(timer); reject(req.error); };
        req.onsuccess=()=>{
          clearTimeout(timer);
          req.result.onclose=()=>{ dbPromise=null; };
          req.result.onversionchange=()=>{ req.result.close(); dbPromise=null; };
          resolve(req.result);
        };
      });
      dbPromise.catch(()=>{ dbPromise=null; });
    }
    return dbPromise;
  }
  // Runs work(tx) in one transaction and resolves once it is safely stored.
  // work may return a function that gives the result. iPhones drop the
  // connection when the app has been in the background, hence the second try;
  // work must therefore be safe to repeat.
  async function transact(mode, work){
    for(let attempt=0;;attempt++){
      try{
        const db=await connect();
        return await new Promise((resolve,reject)=>{
          const tx=db.transaction(['sightings','photos','files'], mode, {durability:'strict'});
          let result;
          tx.oncomplete=()=>resolve(result && result());
          tx.onabort=()=>reject(tx.error || new Error('Storage transaction stopped'));
          try{ result=work(tx); }catch(e){ reject(e); try{ tx.abort(); }catch(_){} }
        });
      }catch(e){
        if(attempt || (e && e.name==='QuotaExceededError')) throw e;
        const old=dbPromise; dbPromise=null;
        if(old) old.then(db=>db.close(), ()=>{});
      }
    }
  }
  const readFile=id=>transact('readonly', tx=>{ const r=tx.objectStore('files').get(id); return ()=>r.result; });
  function readItem(id){
    return transact('readonly', tx=>{
      const item={}, s=tx.objectStore('sightings').get(id);
      s.onsuccess=()=>{
        item.sighting=s.result;
        if(!s.result || !s.result.photoId) return;
        const p=tx.objectStore('photos').get(s.result.photoId), f=tx.objectStore('files').get(s.result.photoId);
        p.onsuccess=()=>{ item.photo=p.result; };
        f.onsuccess=()=>{ item.file=f.result; };
      };
      return ()=>item;
    });
  }

  /* ---------- What the app sees: everything except the pictures ---------- */
  let sightings=new Map(), photos=new Map(), files=new Set();
  let problem=null;
  let legacyFiles=new Map(); // pictures that could not be moved, see open()
  async function load(){
    const [s,p,f]=await transact('readonly', tx=>{
      const all=[tx.objectStore('sightings').getAll(), tx.objectStore('photos').getAll(), tx.objectStore('files').getAllKeys()];
      return ()=>all.map(r=>r.result);
    });
    sightings=new Map(s.map(x=>[x.id,x]));
    photos=new Map(p.map(x=>[x.id,x]));
    files=new Set(f);
  }

  /* ---------- Data of older versions ---------- */
  function newPhoto(id, details){
    return {id, libraryLink:'', originalName:'', takenAt:'', originalWidth:null, originalHeight:null,
      type:'', size:0, width:null, height:null, ...details};
  }
  function dataUrlToBytes(url){
    const m=typeof url==='string' && url.match(/^data:(image\/[\w.+-]+);base64,/);
    if(!m) return null;
    try{
      const text=atob(url.slice(m[0].length)), bytes=new Uint8Array(text.length);
      for(let i=0;i<text.length;i++) bytes[i]=text.charCodeAt(i);
      return bytes.length ? {type:m[1], bytes} : null;
    }catch(e){ return null; }
  }
  const sortKeys=o=>JSON.stringify(o, (k,v)=>v && typeof v==='object' && !Array.isArray(v)
    ? Object.fromEntries(Object.entries(v).sort(([a],[b])=>a<b?-1:1)) : v);
  // Turns sightings as older versions stored them, and as older backups have
  // them (photo inside the sighting as a data: address, perhaps no region), into
  // items for put(). Newer sightings pass through unchanged. The result is the
  // same every time, so doing it again creates no duplicates.
  function fromLegacy(list){
    const items=[], taken=new Map();
    for(const original of list){
      if(!original || typeof original!=='object') continue;
      const base=original.id==null || original.id==='' ? `s-${original.date}-${original.speciesId}` : String(original.id);
      // the same id twice: keep both, unless they are identical
      let id=base, n=1;
      while(taken.has(id) && sortKeys(taken.get(id))!==sortKeys(original)) id=`${base}-${++n}`;
      if(taken.has(id)) continue;
      taken.set(id, original);
      const {photo, ...rest}=original;
      const item={original, sighting:{...rest, id, region:rest.region || FIRST_REGION, photoId:rest.photoId || null}};
      if(photo){
        const file=dataUrlToBytes(photo);
        if(file){
          item.sighting.photoId='p-'+id;
          item.photo=newPhoto('p-'+id, {type:file.type, size:file.bytes.length});
          item.file=new Blob([file.bytes], {type:file.type});
        } else item.sighting.unreadablePhoto=photo;
      }
      items.push(item);
    }
    return items;
  }
  // Is everything of this older sighting in the stored item?
  function holds(stored, original, id){
    if(!stored.sighting) return false;
    const {photo, ...rest}=original;
    const {photoId, unreadablePhoto, ...have}=stored.sighting;
    if(sortKeys(have)!==sortKeys({...rest, id, region:rest.region || FIRST_REGION})) return false;
    const file=dataUrlToBytes(photo);
    if(!file) return !photo || unreadablePhoto===photo;
    if(!stored.photo || !stored.file || stored.file.type!==file.type) return false;
    const bytes=new Uint8Array(stored.file.bytes);
    return bytes.length===file.bytes.length && bytes.every((b,i)=>b===file.bytes[i]);
  }
  function parseLegacy(raw){
    try{ const list=JSON.parse(raw); return Array.isArray(list) ? list : null; }catch(e){ return null; }
  }
  // Copies the old list in one transaction, reads all of it back, and only
  // removes the old list if every sighting and photo is there. If anything goes
  // wrong or the app is closed halfway, the old list is still there and this
  // simply runs again at the next start.
  async function upgradeLegacy(){
    for(;;){
      const raw=localStorage.getItem(LEGACY_KEY);
      if(raw===null) return null;
      const list=parseLegacy(raw);
      if(!list) return 'unreadable';
      const items=fromLegacy(list), ids=new Set(items.map(i=>i.sighting.id)), write=[];
      for(const item of items){
        const base=item.sighting.id;
        for(let n=1;;){
          const have=await readItem(item.sighting.id);
          if(have.sighting && holds(have, item.original, item.sighting.id)) break; // copied before
          if(!have.sighting){ write.push(item); break; }
          // a different sighting has this id: keep both
          let id; do id=`${base}-${++n}`; while(ids.has(id));
          ids.add(id);
          item.sighting={...item.sighting, id};
          if(item.photo){ item.photo={...item.photo, id:'p-'+id}; item.sighting.photoId='p-'+id; }
        }
      }
      await writeItems(write);
      for(const item of items){
        if(holds(await readItem(item.sighting.id), item.original, item.sighting.id)) continue;
        await transact('readwrite', tx=>{ for(const i of write) deleteItem(tx, i.sighting.id, i.sighting.photoId); });
        throw new Error('Sighting '+item.sighting.id+' did not arrive in the new storage unchanged');
      }
      // An older version still open in another tab may just have added one.
      if(localStorage.getItem(LEGACY_KEY)===raw){ localStorage.removeItem(LEGACY_KEY); return null; }
    }
  }

  /* ---------- Changing things ---------- */
  function deleteItem(tx, sightingId, photoId){
    tx.objectStore('sightings').delete(sightingId);
    if(photoId){ tx.objectStore('photos').delete(photoId); tx.objectStore('files').delete(photoId); }
  }
  async function writeItems(items){
    const ready=[];
    for(const {sighting, photo, file} of items) ready.push({sighting, photo, file:file && {type:file.type, bytes:await file.arrayBuffer()}});
    const unused=ready.map(i=>i.sighting && sightings.get(i.sighting.id)).filter((old,i)=>old && old.photoId && old.photoId!==ready[i].sighting.photoId).map(old=>old.photoId);
    await transact('readwrite', tx=>{
      for(const {sighting, photo, file} of ready){
        if(sighting) tx.objectStore('sightings').put(sighting);
        if(photo) tx.objectStore('photos').put(photo);
        if(file) tx.objectStore('files').put(file, photo.id);
      }
      for(const id of unused){ tx.objectStore('photos').delete(id); tx.objectStore('files').delete(id); }
    });
    for(const {sighting, photo, file} of ready){
      if(sighting) sightings.set(sighting.id, sighting);
      if(photo) photos.set(photo.id, photo);
      if(file) files.add(photo.id);
    }
    for(const id of unused){ photos.delete(id); files.delete(id); }
  }
  function assertWritable(){
    if(problem==='upgrade' || problem==='unavailable') throw Object.assign(new Error('Storage is not ready'), {name:'StorageNotReady'});
  }

  return {
    FIRST_REGION, newPhoto, fromLegacy,
    async open(){
      problem=null; legacyFiles=new Map();
      try{
        await connect();
        const found=await upgradeLegacy();
        await load();
        problem=found;
      }catch(e){
        console.error('Could not open the storage', e);
        // Show what is there, but don't add to it until the upgrade works.
        sightings=new Map(); photos=new Map(); files=new Set();
        await load().catch(()=>{});
        let raw=null; try{ raw=localStorage.getItem(LEGACY_KEY); }catch(_){}
        const list=raw && parseLegacy(raw);
        problem=list ? 'upgrade' : 'unavailable';
        for(const {sighting, photo, file} of fromLegacy(list || [])){
          if(sightings.has(sighting.id)) continue;
          sightings.set(sighting.id, sighting);
          if(photo){ photos.set(photo.id, photo); files.add(photo.id); legacyFiles.set(photo.id, file); }
        }
      }
    },
    problem:()=>problem,
    async refresh(){ if(problem!=='upgrade' && problem!=='unavailable') await load(); },
    sightings:()=>[...sightings.values()],
    sighting:id=>sightings.get(id),
    photo:id=>photos.get(id),
    hasFile:id=>files.has(id),
    async photoFile(id){
      if(legacyFiles.has(id)) return legacyFiles.get(id);
      const f=await readFile(id);
      return f ? new Blob([f.bytes], {type:f.type}) : null;
    },
    async put(items){ assertWritable(); await writeItems(items); },
    async remove(id){
      assertWritable();
      const s=sightings.get(id);
      if(!s) return;
      await transact('readwrite', tx=>deleteItem(tx, id, s.photoId));
      sightings.delete(id); photos.delete(s.photoId); files.delete(s.photoId);
    },
    async eraseAll(){
      await transact('readwrite', tx=>{ for(const name of ['sightings','photos','files']) tx.objectStore(name).clear(); });
      localStorage.removeItem(LEGACY_KEY);
      problem=null; legacyFiles=new Map();
      sightings=new Map(); photos=new Map(); files=new Set();
    },
    photoUsage(){
      let bytes=0;
      for(const id of files) bytes+=(photos.get(id)||{size:0}).size;
      return {count:files.size, bytes};
    },
    async protect(){
      try{ return await navigator.storage.persisted() || await navigator.storage.persist(); }catch(e){ return false; }
    },
    async isProtected(){ try{ return await navigator.storage.persisted(); }catch(e){ return false; } },
    pref(key){ try{ return localStorage.getItem(key); }catch(e){ return null; } },
    setPref(key,value){ try{ localStorage.setItem(key,value); }catch(e){ /* not worth stopping for */ } },
  };
})();

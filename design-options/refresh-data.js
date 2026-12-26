// Real species, photos and maps from species.json and regions.json, for the mockup only.
const REGIONS=[
 {
  "id": "southern-africa",
  "name": "Southern Africa",
  "total": 370,
  "bounds": [
   [
    -35.2,
    11.5
   ],
   [
    -8.5,
    41
   ]
  ],
  "cats": [
   {
    "id": "mammals",
    "name": "Mammals",
    "total": 115,
    "groups": [
     {
      "name": "Cats",
      "total": 7,
      "cover": "images/cheetah/primary.jpg",
      "open": true
     },
     {
      "name": "Canids & hyenas",
      "total": 6,
      "cover": "images/african-wild-dog/primary.jpg",
      "open": false
     },
     {
      "name": "Other carnivores",
      "total": 11,
      "cover": "images/honey-badger/primary.jpg",
      "open": false
     },
     {
      "name": "Pangolins",
      "total": 1,
      "cover": "images/pangolin/primary.jpg",
      "open": false
     },
     {
      "name": "Elephants & hyraxes",
      "total": 2,
      "cover": "images/elephant/primary.jpg",
      "open": false
     },
     {
      "name": "Rhinos & horses",
      "total": 4,
      "cover": "images/plains-zebra/primary.jpg",
      "open": false
     },
     {
      "name": "Antelope & other ungulates",
      "total": 30,
      "cover": "images/giraffe/primary.jpg",
      "open": false
     },
     {
      "name": "Pigs & hippos",
      "total": 3,
      "cover": "images/warthog/primary.jpg",
      "open": false
     },
     {
      "name": "Primates",
      "total": 5,
      "cover": "images/chacma-baboon/primary.jpg",
      "open": false
     },
     {
      "name": "Rodents & small mammals",
      "total": 22,
      "cover": "images/cape-ground-squirrel-southern-african-ground-squirrel/primary.jpg",
      "open": false
     },
     {
      "name": "Bats & shrews",
      "total": 9,
      "cover": "images/egyptian-fruit-bat/primary.jpg",
      "open": false
     },
     {
      "name": "Whales, dolphins & seals",
      "total": 14,
      "cover": "images/short-beaked-common-dolphin/primary.jpg",
      "open": false
     },
     {
      "name": "Other",
      "total": 1,
      "cover": "images/aardvark/primary.jpg",
      "open": false
     }
    ]
   },
   {
    "id": "birds",
    "name": "Birds",
    "total": 255,
    "groups": [
     {
      "name": "Raptors",
      "total": 31,
      "cover": "images/african-fish-eagle/primary.jpg",
      "open": false
     },
     {
      "name": "Owls & nightjars",
      "total": 8,
      "cover": "images/marsh-owl/primary.jpg",
      "open": false
     },
     {
      "name": "Gamebirds",
      "total": 5,
      "cover": "images/helmeted-guineafowl/primary.jpg",
      "open": false
     },
     {
      "name": "Waterfowl",
      "total": 7,
      "cover": "images/red-billed-teal/primary.jpg",
      "open": false
     },
     {
      "name": "Waders",
      "total": 15,
      "cover": "images/african-jacana/primary.jpg",
      "open": false
     },
     {
      "name": "Herons, storks & ibises",
      "total": 15,
      "cover": "images/african-spoonbill/primary.jpg",
      "open": false
     },
     {
      "name": "Bustards & secretary bird",
      "total": 4,
      "cover": "images/secretarybird/primary.jpg",
      "open": false
     },
     {
      "name": "Kingfishers, bee-eaters & rollers",
      "total": 9,
      "cover": "images/malachite-kingfisher/primary.jpg",
      "open": true
     },
     {
      "name": "Hornbills, hoopoes & woodpeckers",
      "total": 13,
      "cover": "images/african-hoopoe/primary.jpg",
      "open": false
     },
     {
      "name": "Pigeons, parrots & cuckoos",
      "total": 12,
      "cover": "images/african-green-pigeon/primary.jpg",
      "open": false
     },
     {
      "name": "Larks & pipits",
      "total": 7,
      "cover": "images/cape-longclaw/primary.jpg",
      "open": false
     },
     {
      "name": "Other large/medium passerines",
      "total": 30,
      "cover": "images/african-paradise-flycatcher/primary.jpg",
      "open": false
     },
     {
      "name": "Weavers, bishops & finches",
      "total": 27,
      "cover": "images/blue-waxbill/primary.jpg",
      "open": false
     },
     {
      "name": "Sunbirds & other small passerines",
      "total": 37,
      "cover": "images/amethyst-sunbird/primary.jpg",
      "open": false
     },
     {
      "name": "Other",
      "total": 35,
      "cover": "images/african-darter/primary.jpg",
      "open": false
     }
    ]
   }
  ]
 },
 {
  "id": "india",
  "name": "India",
  "total": 593,
  "bounds": [
   [
    6.5,
    68
   ],
   [
    36,
    97.5
   ]
  ],
  "cats": [
   {
    "id": "mammals",
    "name": "Mammals",
    "total": 141,
    "groups": [
     {
      "name": "Cats",
      "total": 15,
      "cover": "images/fishing-cat/primary.webp",
      "open": true
     },
     {
      "name": "Canids & hyenas",
      "total": 6,
      "cover": "images/dhole/primary.webp",
      "open": false
     },
     {
      "name": "Bears",
      "total": 4,
      "cover": "images/sloth-bear/primary.webp",
      "open": false
     },
     {
      "name": "Other carnivores",
      "total": 14,
      "cover": "images/indian-grey-mongoose/primary.webp",
      "open": false
     },
     {
      "name": "Pangolins",
      "total": 2,
      "cover": "images/indian-pangolin/primary.jpg",
      "open": false
     },
     {
      "name": "Elephants",
      "total": 1,
      "cover": "images/asian-elephant/primary.jpg",
      "open": false
     },
     {
      "name": "Rhinos & wild asses",
      "total": 3,
      "cover": "images/indian-rhinoceros/primary.webp",
      "open": false
     },
     {
      "name": "Antelope, wild cattle & goats",
      "total": 19,
      "cover": "images/blackbuck/primary.webp",
      "open": false
     },
     {
      "name": "Deer",
      "total": 9,
      "cover": "images/barasingha/primary.webp",
      "open": false
     },
     {
      "name": "Pigs",
      "total": 2,
      "cover": "images/wild-boar/primary.webp",
      "open": false
     },
     {
      "name": "Primates",
      "total": 20,
      "cover": "images/bengal-sacred-langur/primary.webp",
      "open": false
     },
     {
      "name": "Rodents & small mammals",
      "total": 33,
      "cover": "images/three-striped-palm-squirrel/primary.webp",
      "open": false
     },
     {
      "name": "Bats & shrews",
      "total": 10,
      "cover": "images/greater-short-nosed-fruit-bat/primary.webp",
      "open": false
     },
     {
      "name": "Dolphins & dugong",
      "total": 3,
      "cover": "images/indian-ocean-humpback-dolphin/primary.jpg",
      "open": false
     }
    ]
   },
   {
    "id": "birds",
    "name": "Birds",
    "total": 312,
    "groups": [
     {
      "name": "Raptors",
      "total": 31,
      "cover": "images/black-kite/primary.jpg",
      "open": false
     },
     {
      "name": "Owls & nightjars",
      "total": 8,
      "cover": "images/spotted-owlet/primary.webp",
      "open": false
     },
     {
      "name": "Gamebirds",
      "total": 17,
      "cover": "images/indian-peafowl/primary.jpg",
      "open": false
     },
     {
      "name": "Waterfowl",
      "total": 14,
      "cover": "images/indian-spot-billed-duck/primary.webp",
      "open": false
     },
     {
      "name": "Waders",
      "total": 24,
      "cover": "images/river-lapwing/primary.webp",
      "open": false
     },
     {
      "name": "Gulls & terns",
      "total": 6,
      "cover": "images/river-tern/primary.webp",
      "open": false
     },
     {
      "name": "Herons, storks & ibises",
      "total": 21,
      "cover": "images/black-crowned-night-heron/primary.jpg",
      "open": false
     },
     {
      "name": "Bustards",
      "total": 3,
      "cover": "images/great-indian-bustard/primary.jpg",
      "open": false
     },
     {
      "name": "Kingfishers, bee-eaters & rollers",
      "total": 11,
      "cover": "images/white-throated-kingfisher/primary.webp",
      "open": false
     },
     {
      "name": "Hornbills, hoopoes & woodpeckers",
      "total": 15,
      "cover": "images/coppersmith-barbet/primary.webp",
      "open": false
     },
     {
      "name": "Pigeons, parrots & cuckoos",
      "total": 20,
      "cover": "images/rose-ringed-parakeet/primary.webp",
      "open": false
     },
     {
      "name": "Larks, pipits & wagtails",
      "total": 9,
      "cover": "images/western-yellow-wagtail/primary.jpg",
      "open": false
     },
     {
      "name": "Flycatchers & chats",
      "total": 25,
      "cover": "images/oriental-magpie-robin/primary.webp",
      "open": false
     },
     {
      "name": "Babblers & laughingthrushes",
      "total": 10,
      "cover": "images/jungle-babbler/primary.webp",
      "open": false
     },
     {
      "name": "Other large/medium passerines",
      "total": 38,
      "cover": "images/common-myna/primary.jpg",
      "open": false
     },
     {
      "name": "Weavers, sparrows & munias",
      "total": 10,
      "cover": "images/baya-weaver/primary.webp",
      "open": false
     },
     {
      "name": "Sunbirds & other small passerines",
      "total": 28,
      "cover": "images/purple-sunbird/primary.webp",
      "open": false
     },
     {
      "name": "Other",
      "total": 22,
      "cover": "images/common-moorhen/primary.jpg",
      "open": false
     }
    ]
   },
   {
    "id": "reptiles",
    "name": "Reptiles",
    "total": 80,
    "groups": [
     {
      "name": "Vipers, cobras & kraits",
      "total": 13,
      "cover": "images/king-cobra/primary.webp",
      "open": true
     },
     {
      "name": "Other snakes",
      "total": 17,
      "cover": "images/indian-vine-snake/primary.jpg",
      "open": false
     },
     {
      "name": "Crocodiles & gharials",
      "total": 3,
      "cover": "images/gharial/primary.jpg",
      "open": false
     },
     {
      "name": "Turtles & tortoises",
      "total": 17,
      "cover": "images/indian-star-tortoise/primary.jpg",
      "open": false
     },
     {
      "name": "Geckos",
      "total": 10,
      "cover": "images/northern-house-gecko/primary.webp",
      "open": false
     },
     {
      "name": "Other lizards",
      "total": 20,
      "cover": "images/rock-dragon/primary.webp",
      "open": false
     }
    ]
   },
   {
    "id": "amphibians",
    "name": "Amphibians",
    "total": 60,
    "groups": [
     {
      "name": "Toads",
      "total": 9,
      "cover": "images/asian-common-toad/primary.webp",
      "open": false
     },
     {
      "name": "Tree & bush frogs",
      "total": 21,
      "cover": "images/malabar-gliding-frog/primary.jpg",
      "open": false
     },
     {
      "name": "Narrow-mouthed frogs",
      "total": 10,
      "cover": "images/painted-globular-frog/primary.webp",
      "open": false
     },
     {
      "name": "Other frogs",
      "total": 17,
      "cover": "images/indus-valley-bullfrog/primary.jpg",
      "open": false
     },
     {
      "name": "Newts & caecilians",
      "total": 3,
      "cover": "images/peninsular-caecilian/primary.webp",
      "open": false
     }
    ]
   }
  ]
 }
];
const SPECIES=[
{"id": "brown-hooded-kingfisher", "name": "Brown-Hooded Kingfisher", "sci": "Halcyon albiventris", "cat": "birds", "text": "A woodland kingfisher that rarely goes near water: brown-streaked head and breast, blue wing panels and tail, and a heavy black-and-red bill with a bright red lower mandible. Gives a loud, descending trilling whistle from an exposed perch, often repeated through the heat of the day. Hunts insects, lizards and small prey by dropping from a perch rather than diving for fish. About 22-24cm long.", "images": {"primary": {"file": "images/brown-hooded-kingfisher/primary.jpg", "w": 378, "h": 480, "by": "Derek Keats from Johannesburg, South Africa", "licence": "CC BY 2.0", "source": "https://commons.wikimedia.org/wiki/File:Male_Brown-hooded_Kingfisher,_Halcyon_albiventris_caught_a_wasp,_Tzaneen_area,_Limpopo,_South_Africa_(14710550180).jpg"}}, "regions": {"southern-africa": {"group": "Kingfishers, bee-eaters & rollers", "map": "images/brown-hooded-kingfisher/map.png", "w": 226, "h": 201}}},
{"id": "european-bee-eater", "name": "European Bee-Eater", "sci": "Merops apiaster", "cat": "birds", "text": "A brilliantly coloured migrant bee-eater, with a chestnut-and-gold back, turquoise underparts, yellow throat and a black stripe through the eye. Flocks give a distinctive liquid, rolling \"prrup\" call almost continuously in flight as they hawk bees, wasps and other flying insects on long pointed wings. Often seen in large, loose flocks migrating high overhead or perched in a row on wires. About 27-29cm long including short tail streamers.", "images": {"primary": {"file": "images/european-bee-eater/primary.jpg", "w": 384, "h": 480, "by": "Andy Morffew from Itchen Abbas, Hampshire, UK", "licence": "CC BY 2.0", "source": "https://commons.wikimedia.org/wiki/File:Bee-eater_(19270331108).jpg"}}, "regions": {"southern-africa": {"group": "Kingfishers, bee-eaters & rollers", "map": "images/european-bee-eater/map.png", "w": 226, "h": 201}}},
{"id": "giant-kingfisher", "name": "Giant Kingfisher", "sci": "Megaceryle maximus", "cat": "birds", "text": "Africa's largest kingfisher, a heavy-billed, shaggily crested bird with black upperparts finely spotted white and a chestnut breast band (more extensive in the female, restricted to a narrow band with spotted flanks in the male). Gives a loud, harsh \"kakakakaka\" rattle in flight, usually along its territory over rivers and estuaries. Hunts from a low overhanging perch, plunge-diving for fish, crabs and frogs. About 42-46cm long.", "images": {"primary": {"file": "images/giant-kingfisher/primary.jpg", "w": 480, "h": 320, "by": "Charles J. Sharp", "licence": "CC BY-SA 4.0", "source": "https://commons.wikimedia.org/wiki/File:Giant_kingfisher_(Megaceryle_maxima)_male.jpg"}}, "regions": {"southern-africa": {"group": "Kingfishers, bee-eaters & rollers", "map": "images/giant-kingfisher/map.png", "w": 226, "h": 201}}},
{"id": "lilac-breasted-roller", "name": "Lilac-Breasted Roller", "sci": "Coracias caudata", "cat": "birds", "text": "A stocky, brilliantly multicoloured bird with a lilac throat, blue-green wings and a turquoise belly, usually seen alone on an exposed perch such as a dead branch or wire. Named for its tumbling, rolling display flight, accompanied by harsh, grating calls. Sits still for long spells scanning for insects and small reptiles before dropping to the ground to catch them. About 36-38cm long including the elongated outer tail feathers.", "images": {"primary": {"file": "images/lilac-breasted-roller/primary.jpg", "w": 480, "h": 320, "by": "Giles Laurent", "licence": "CC BY-SA 4.0", "source": "https://commons.wikimedia.org/wiki/File:143_Lilac-breasted_roller_in_Etosha_National_Park_Photo_by_Giles_Laurent.jpg"}}, "regions": {"southern-africa": {"group": "Kingfishers, bee-eaters & rollers", "map": "images/lilac-breasted-roller/map.png", "w": 226, "h": 201}}},
{"id": "little-bee-eater", "name": "Little Bee-Eater", "sci": "Merops pusillus", "cat": "birds", "text": "The smallest bee-eater in the region, bright grass-green above with a yellow throat bordered by a narrow black gorget, a black eye-stripe and a warm chestnut wash on the crown. Sits on low perches -- reeds, fences, dead twigs -- sallying out to snatch flying insects before returning to the same spot. Calls are soft, quiet \"seep\" notes rather than anything loud or musical. About 15-17cm long.", "images": {"primary": {"file": "images/little-bee-eater/primary.jpg", "w": 390, "h": 480, "by": "Charles J. Sharp", "licence": "CC BY-SA 4.0", "source": "https://commons.wikimedia.org/wiki/File:Little_bee-eater_(Merops_pusillus_argutus)_Namibia.jpg"}}, "regions": {"southern-africa": {"group": "Kingfishers, bee-eaters & rollers", "map": "images/little-bee-eater/map.png", "w": 226, "h": 201}}},
{"id": "malachite-kingfisher", "name": "Malachite Kingfisher", "sci": "Alcedo cristata", "cat": "birds", "text": "A tiny, jewel-like kingfisher with an iridescent blue-violet back and wings, bright orange-rufous underparts and cheeks, and a short blue-and-black barred crest. Typically perches low over still or slow-moving water on a reed or overhanging twig, diving for small fish and aquatic insects, then returning to the same perch. Flight is fast and low, accompanied by a sharp, high-pitched \"peep\". About 13-14cm long.", "images": {"primary": {"file": "images/malachite-kingfisher/primary.jpg", "w": 480, "h": 480, "by": "Charles J. Sharp", "licence": "CC BY-SA 4.0", "source": "https://commons.wikimedia.org/wiki/File:Malachite_kingfisher_(Corythornis_cristatus_cristatus).jpg"}}, "regions": {"southern-africa": {"group": "Kingfishers, bee-eaters & rollers", "map": "images/malachite-kingfisher/map.png", "w": 226, "h": 201}}},
{"id": "pied-kingfisher", "name": "Pied Kingfisher", "sci": "Ceryle rudis", "cat": "birds", "text": "A black-and-white kingfisher — the only widespread one in the region with this pattern — with males showing a double black breast band and females a single, often broken, band. Frequently hovers over water on rapidly beating wings before plunge-diving for fish, giving sharp, chattering calls in flight. Usually seen singly or in pairs along rivers, dams and estuaries. About 25-29cm long.", "images": {"primary": {"file": "images/pied-kingfisher/primary.jpg", "w": 480, "h": 480, "by": "Charles J. Sharp", "licence": "CC BY-SA 4.0", "source": "https://commons.wikimedia.org/wiki/File:Pied_kingfisher_(Ceryle_rudis_leucomelanurus)_male.jpg"}, "secondary": {"file": "images/pied-kingfisher/secondary.jpg", "w": 480, "h": 360, "by": "Neill Erasmus", "licence": "CC BY-NC 4.0", "source": "https://www.gbif.org/occurrence/5938644476", "sex": "female"}}, "regions": {"southern-africa": {"group": "Kingfishers, bee-eaters & rollers", "map": "images/pied-kingfisher/map.png", "w": 226, "h": 201}}},
{"id": "southern-carmine-bee-eater", "name": "Southern Carmine Bee-Eater", "sci": "Merops nubicoides", "cat": "birds", "text": "A spectacularly colourful bee-eater, deep carmine-pink over most of the body with a turquoise-blue crown, throat patch and undertail, and long central tail streamers that trail behind it in flight. Highly gregarious, nesting colonially in burrows dug into vertical riverbanks and often seen hawking insects in loose flocks, sometimes riding on the backs of large mammals or following fires to catch flushed prey. About 34-37cm including the streamers.", "images": {"primary": {"file": "images/southern-carmine-bee-eater/primary.jpg", "w": 480, "h": 320, "by": "Bernard DUPONT from FRANCE", "licence": "CC BY-SA 2.0", "source": "https://commons.wikimedia.org/wiki/File:Southern_Carmine_Bee-eater_(Merops_nubicoides)_(16732824032).jpg"}}, "regions": {"southern-africa": {"group": "Kingfishers, bee-eaters & rollers", "map": "images/southern-carmine-bee-eater/map.png", "w": 226, "h": 201}}},
{"id": "woodland-kingfisher", "name": "Woodland Kingfisher", "sci": "Halcyon senegalensis", "cat": "birds", "text": "A vividly coloured kingfisher with a pale grey head and breast, turquoise-blue wings and back, and a heavy black-and-red bill. Despite the name it rarely fishes, instead hunting large insects and small reptiles from an exposed perch in woodland. Its loud, shrill, trilling call, often given at dawn from a bare branch, is one of the most familiar sounds of the summer bushveld. About 23cm long.", "images": {"primary": {"file": "images/woodland-kingfisher/primary.jpg", "w": 480, "h": 480, "by": "Bernard DUPONT from FRANCE", "licence": "CC BY-SA 2.0", "source": "https://commons.wikimedia.org/wiki/File:Woodland_Kingfisher_(Halcyon_senegalensis)_South_Africa.jpg"}}, "regions": {"southern-africa": {"group": "Kingfishers, bee-eaters & rollers", "map": "images/woodland-kingfisher/map.png", "w": 226, "h": 201}}},
{"id": "leopard", "name": "Leopard", "sci": "Panthera pardus", "cat": "mammals", "text": "A powerful, solitary and notoriously elusive cat, patterned with dark rosettes on a tawny coat that gives excellent camouflage in woodland and scrub. Immensely strong for its size, it often hauls kills into trees to keep them from lions and hyaenas. Mostly silent, but gives a distinctive rasping, sawing call, especially when marking territory at night. Largely nocturnal and solitary except when mating or raising cubs.", "images": {"primary": {"file": "images/leopard/primary.jpg", "w": 480, "h": 480, "by": "Sumeet Moghe", "licence": "CC BY-SA 4.0", "source": "https://commons.wikimedia.org/wiki/File:African_leopard_male_(cropped).jpg"}, "spoor": {"file": "images/leopard/spoor.jpg", "w": 360, "h": 270, "by": "Johann van Biljon", "licence": "CC BY-NC 4.0", "source": "https://www.gbif.org/occurrence/6130998939"}, "droppings": {"file": "images/leopard/droppings.jpg", "w": 270, "h": 360, "by": "michaelraimondo", "licence": "CC BY-NC 4.0", "source": "https://www.gbif.org/occurrence/5133685679"}}, "regions": {"southern-africa": {"group": "Cats", "map": "images/leopard/map.png", "w": 226, "h": 201}, "india": {"group": "Cats", "note": "In India the leopard lives in most forested country, including the Western Ghats, the central Indian hills and the Himalayan foothills. Where tigers are common it keeps out of their way.", "map": "images/leopard/map-india.png", "w": 205, "h": 224, "approximate": true}}},
{"id": "cheetah", "name": "Cheetah", "sci": "Acinonyx jubatus", "cat": "mammals", "text": "A slim, long-legged cat built purely for speed, with solid round black spots on a tawny coat and a distinctive black \"tear line\" running from the inner eye down to the mouth. Unlike other big cats it hunts mainly by day, relying on explosive short bursts of speed to run down antelope in open country. It cannot roar, but purrs, and gives a surprisingly high, bird-like chirping call to contact cubs or other cheetahs. Slightly built for its size, standing about 70-90cm at the shoulder.", "images": {"primary": {"file": "images/cheetah/primary.jpg", "w": 480, "h": 320, "by": "AfricanConservation", "licence": "CC BY-SA 4.0", "source": "https://commons.wikimedia.org/wiki/File:Male_cheetah_facing_left_in_South_Africa.jpg"}}, "regions": {"southern-africa": {"group": "Cats", "map": "images/cheetah/map.png", "w": 226, "h": 201}}},
{"id": "lion", "name": "Lion", "sci": "Panthera leo", "cat": "mammals", "text": "The largest African cat and the only truly social one, living in prides of related females, cubs and a coalition of males. Adult males are unmistakable with a shaggy mane that darkens and thickens with age; females are maneless and more streamlined for hunting. Their deep, far-carrying roar can be heard several kilometres away and is used to advertise territory. Most active at dusk and through the night.", "images": {"primary": {"file": "images/lion/primary.jpg", "w": 480, "h": 320, "by": "Giles Laurent", "licence": "CC BY-SA 4.0", "source": "https://commons.wikimedia.org/wiki/File:020_The_lion_king_Snyggve_in_the_Serengeti_National_Park_Photo_by_Giles_Laurent.jpg"}, "secondary": {"file": "images/lion/secondary.jpg", "w": 270, "h": 480, "by": "jniff", "licence": "CC BY-NC 4.0", "source": "https://www.gbif.org/occurrence/5938306747", "sex": "female"}, "spoor": {"file": "images/lion/spoor.jpg", "w": 360, "h": 240, "by": "Callum Evans", "licence": "CC BY-NC 4.0", "source": "https://www.gbif.org/occurrence/1838364306"}, "droppings": {"file": "images/lion/droppings.jpg", "w": 360, "h": 360, "by": "melchaney", "licence": "CC BY-NC 4.0", "source": "https://www.gbif.org/occurrence/4127078072"}}, "regions": {"southern-africa": {"group": "Cats", "map": "images/lion/map.png", "w": 226, "h": 201}, "india": {"group": "Cats", "note": "India's only wild lions live in and around Gir National Park in Gujarat. Males there have a thinner mane than African lions, so the ears usually show, and they tend to live apart from the females instead of in one large pride.", "map": "images/lion/map-india.png", "w": 205, "h": 224, "approximate": true}}},
{"id": "serval", "name": "Serval", "sci": "Leptailurus serval", "cat": "mammals", "text": "A tall, slim-bodied cat with disproportionately long legs, a small head and very large rounded ears, its coat marked with bold black spots and stripes on golden fur. It hunts rodents in long grass and reedbeds by listening intently then leaping high in a pouncing arc to pin prey under its front paws. Mostly silent, though it can give a loud, high-pitched call at night. Stands roughly 55-65cm at the shoulder, taller-looking than its weight of 10-18kg suggests.", "images": {"primary": {"file": "images/serval/primary.jpg", "w": 480, "h": 477, "by": "Diego Delso", "licence": "CC BY-SA 4.0", "source": "https://commons.wikimedia.org/wiki/File:Servalcropped.png"}, "spoor": {"file": "images/serval/spoor.jpg", "w": 270, "h": 360, "by": "Connor Ryan", "licence": "CC BY-NC 4.0", "source": "https://www.gbif.org/occurrence/6184725910"}, "droppings": {"file": "images/serval/droppings.jpg", "w": 270, "h": 360, "by": "sarah-notts", "licence": "CC BY-NC 4.0", "source": "https://www.gbif.org/occurrence/6184851584"}}, "regions": {"southern-africa": {"group": "Cats", "map": "images/serval/map.png", "w": 226, "h": 201}}},
{"id": "caracal", "name": "Caracal", "sci": "Caracal caracal", "cat": "mammals", "text": "A robust, reddish-tan cat with an unspotted coat and long black tufts on the tips of its pointed ears, which give it its other common name of \"African lynx\". Its powerful hindquarters let it leap remarkably high to snatch birds out of the air, and it also takes small antelope well above its own size. Solitary and mostly nocturnal, it communicates with hisses, growls and spitting rather than any far-carrying call. Medium-sized, standing about 40-50cm at the shoulder.", "images": {"primary": {"file": "images/caracal/primary.jpg", "w": 388, "h": 480, "by": "Derek Keats", "licence": "CC BY 2.0", "source": "https://commons.wikimedia.org/wiki/File:Caracal_on_the_road,_early_morning_in_Kgalagadi_(36173878220)_(cropped).jpg"}, "spoor": {"file": "images/caracal/spoor.jpg", "w": 270, "h": 360, "by": "Justin Hawthorne", "licence": "CC BY-NC 4.0", "source": "https://www.gbif.org/occurrence/6131289315"}, "droppings": {"file": "images/caracal/droppings.jpg", "w": 270, "h": 360, "by": "ambering21", "licence": "CC BY-NC 4.0", "source": "https://www.gbif.org/occurrence/6130819880"}}, "regions": {"southern-africa": {"group": "Cats", "map": "images/caracal/map.png", "w": 226, "h": 201}, "india": {"group": "Cats", "note": "Very rare in India, where perhaps fewer than a hundred remain, in dry scrub and ravines of Rajasthan and Gujarat.", "map": "images/caracal/map-india.webp", "w": 205, "h": 224}}},
{"id": "african-wild-cat", "name": "African Wild Cat", "sci": "Felis sylvestris", "cat": "mammals", "text": "Very similar to a slender domestic tabby, with a sandy-grey coat, faint dark stripes and spots, and a give-away reddish tinge to the backs of the ears. Longer-legged and more upright than a house cat, it hunts rodents and birds alone at night across savanna and scrub. Its calls are much like a domestic cat's -- meows, hisses and growls -- which is part of why it's easily overlooked or confused with feral cats. About the size of a large domestic cat, though hybridisation with feral cats makes pure individuals hard to confirm by sight alone.", "images": {"primary": {"file": "images/african-wild-cat/primary.jpg", "w": 320, "h": 480, "by": "Lviatour", "licence": "CC BY-SA 3.0", "source": "https://commons.wikimedia.org/wiki/File:Felis_silvestris_silvestris_Luc_Viatour.jpg"}, "spoor": {"file": "images/african-wild-cat/spoor.jpg", "w": 360, "h": 184, "by": "Tony Rebelo", "licence": "CC BY-SA 4.0", "source": "https://www.gbif.org/occurrence/4126739367"}, "droppings": {"file": "images/african-wild-cat/droppings.jpg", "w": 360, "h": 220, "by": "Callum Evans", "licence": "CC BY-NC 4.0", "source": "https://www.gbif.org/occurrence/4039261308"}}, "regions": {"southern-africa": {"group": "Cats", "map": "images/african-wild-cat/map.png", "w": 226, "h": 201}, "india": {"group": "Cats", "name": "Asiatic Wildcat", "note": "The wildcat of north-western India looks different from the African one: pale sandy, with many small dark spots instead of faint stripes, and a thin tail with a few rings and a black tip. It lives in the dry scrub and desert of Rajasthan and Gujarat.", "map": "images/african-wild-cat/map-india.webp", "w": 205, "h": 224, "approximate": true}}},
{"id": "small-spotted-cat-black-footed-cat", "name": "Small Spotted Cat (Black-Footed Cat)", "sci": "Felis nigripes", "cat": "mammals", "text": "Africa's smallest wild cat, barely larger than a kitten, with a pale tawny to cinnamon coat boldly marked with dense round black spots and bars, and black soles to the feet. Fiercely predatory for its size, it hunts small rodents and birds alone at night and is rarely seen even where present. It gives a surprisingly loud rasping call for its size when contacting other black-footed cats. Weighs only around 1.6-2.5kg, with a body length of about 35-40cm.", "images": {"primary": {"file": "images/small-spotted-cat-black-footed-cat/primary.jpg", "w": 318, "h": 480, "by": "Patrick Ch. Apfeld, derivative editing by Poke2001", "licence": "CC BY 3.0", "source": "https://commons.wikimedia.org/wiki/File:Zoo_Wuppertal_Schwarzfusskatze.jpg"}, "spoor": {"file": "images/small-spotted-cat-black-footed-cat/spoor.jpg", "w": 270, "h": 360, "by": "Dewald du Plessis", "licence": "CC BY-NC 4.0", "source": "https://www.gbif.org/occurrence/3097048447"}}, "regions": {"southern-africa": {"group": "Cats", "map": "images/small-spotted-cat-black-footed-cat/map.png", "w": 226, "h": 201}}},
{"id": "tiger", "name": "Tiger", "sci": "Panthera tigris", "cat": "mammals", "text": "India's largest cat and impossible to mistake: an orange coat with black, mostly upright stripes, and white on the belly, cheeks and above the eyes. The tail is ringed and about half as long as the body. Lives alone and is usually seen at first or last light, on a forest track or cooling off in water, which it enters readily. Its roar carries far, but alarm calls of deer and monkeys are often the first hint that one is near. Head and body 1.4-2.8m, plus a tail of up to 1.1m.", "images": {"primary": {"file": "images/tiger/primary.jpg", "w": 480, "h": 320, "by": "Charles J. Sharp", "licence": "CC BY-SA 4.0", "source": "https://commons.wikimedia.org/wiki/File:Bengal_tiger_(Panthera_tigris_tigris)_female_3_crop.jpg"}, "spoor": {"file": "images/tiger/spoor.jpg", "w": 288, "h": 360, "by": "Gaurav Pawar", "licence": "CC BY-NC 4.0", "source": "https://www.gbif.org/occurrence/6130916304"}, "droppings": {"file": "images/tiger/droppings.jpg", "w": 270, "h": 360, "by": "Samarth Jain", "licence": "CC BY-NC 4.0", "source": "https://www.gbif.org/occurrence/6159469496"}}, "regions": {"india": {"group": "Cats", "map": "images/tiger/map-india.png", "w": 205, "h": 224, "approximate": true}}},
{"id": "indian-cobra", "name": "Indian Cobra", "sci": "Naja naja", "cat": "reptiles", "text": "A thick-bodied snake best known for the wide hood it spreads when threatened, often with a pale spectacle-shaped mark on the back of it. Colour varies from yellowish or brown to almost black, usually with dark bands across the throat. Found in farmland, forest and even towns, sheltering in termite mounds, embankments and rock piles, often near water. Highly venomous and one of the snakes behind most serious bites in India: keep well back. Usually 1-1.5m long.", "images": {"primary": {"file": "images/indian-cobra/primary.jpg", "w": 480, "h": 472, "by": "Pavan Kumar N", "licence": "CC BY-SA 3.0", "source": "https://commons.wikimedia.org/wiki/File:Indian_Cobra,_crop.jpg"}}, "regions": {"india": {"group": "Vipers, cobras & kraits", "map": "images/indian-cobra/map-india.png", "w": 205, "h": 224}}, "venomous": "dangerous"},
{"id": "russell-s-viper", "name": "Russell's Viper", "sci": "Daboia russelii", "cat": "reptiles", "text": "A stout, rough-looking viper with a flat, triangular head and three rows of large dark brown spots, each ringed with black and edged in white or yellow, running down a tan or brown back. Mostly active at night in grassy, bushy country and farmland, where it lies still and is easily stepped on. When disturbed it coils and hisses extremely loudly. Highly venomous and one of the snakes behind most serious bites in India: keep well back. About 1.2m long on average.", "images": {"primary": {"file": "images/russell-s-viper/primary.jpg", "w": 480, "h": 360, "by": "AChawla", "licence": "CC BY-SA 3.0", "source": "https://commons.wikimedia.org/wiki/File:Daboia_russelii_A_Chawla01.jpg"}}, "regions": {"india": {"group": "Vipers, cobras & kraits", "map": "images/russell-s-viper/map-india.png", "w": 205, "h": 224}}, "venomous": "dangerous"},
{"id": "malabarian-pit-viper", "name": "Malabarian Pit Viper", "sci": "Craspedocephalus malabaricus", "cat": "reptiles", "text": "Venomous. A pit viper of the Western Ghats, mostly seen in the monsoon on rocks and low branches beside streams. The colour varies widely: green, yellow, orange, brown or bluish, usually with darker blotches along the back. Broad, triangular head and thin neck. Sits still for days and relies on not being seen, so look before you put down a hand. Up to about 1m.", "images": {"primary": {"file": "images/malabarian-pit-viper/primary.webp", "w": 355, "h": 480, "by": "Umakant S Chavan", "licence": "CC BY-SA 4.0", "source": "https://commons.wikimedia.org/wiki/File:Malabar_Pit_Viper_GM.jpg"}}, "regions": {"india": {"group": "Vipers, cobras & kraits", "map": "images/malabarian-pit-viper/map-india.webp", "w": 205, "h": 224}}, "venomous": "dangerous"},
{"id": "common-bamboo-viper", "name": "Common Bamboo Viper", "sci": "Craspedocephalus gramineus", "cat": "reptiles", "text": "Venomous. A bright green pit viper of bamboo, bushes and streams in the hills of the peninsula. It has a broad, triangular head on a thin neck, often a pale or yellow line low on the side, and a tail tip that may be yellow or red. Harmless green vine snakes are much thinner with a long, pointed snout. Active at night. Up to about 75cm.", "images": {"primary": {"file": "images/common-bamboo-viper/primary.webp", "w": 480, "h": 320, "by": "Macrogiants", "licence": "CC BY-SA 4.0", "source": "https://commons.wikimedia.org/wiki/File:Bamboo_Pit_Viper_macrogiants.jpg"}}, "regions": {"india": {"group": "Vipers, cobras & kraits", "map": "images/common-bamboo-viper/map-india.webp", "w": 205, "h": 224}}, "venomous": "dangerous"},
{"id": "common-krait", "name": "Common Krait", "sci": "Bungarus caeruleus", "cat": "reptiles", "text": "Highly venomous, and one of the four snakes that cause most deaths in India. Glossy black or bluish black with thin white crossbars, often in pairs, which are faint or missing near the head. Active at night and enters houses; the bite can be almost painless and still be deadly. Go to hospital at once. The harmless wolf snake is browner. Usually about 90cm, up to 1.75m.", "images": {"primary": {"file": "images/common-krait/primary.webp", "w": 480, "h": 310, "by": "Jayendra Chiplunkar", "licence": "CC BY-SA 3.0", "source": "https://commons.wikimedia.org/wiki/File:Bungarus_caerulus.jpg"}}, "regions": {"india": {"group": "Vipers, cobras & kraits", "map": "images/common-krait/map-india.webp", "w": 205, "h": 224}}, "venomous": "dangerous"},
{"id": "saw-scaled-viper", "name": "Saw-scaled Viper", "sci": "Echis carinatus", "cat": "reptiles", "text": "Highly venomous. A small, stout viper of dry, open and stony ground. Brownish with a row of pale, dark-edged spots along the back and a wavy white line on each side; on the head there is a pale mark like an arrow or a bird's foot. When threatened it folds into loops and rubs its scales together with a loud, sawing sound. Strikes fast. Usually 30-60cm.", "images": {"primary": {"file": "images/saw-scaled-viper/primary.webp", "w": 480, "h": 360, "by": "Shantanu Kuveskar", "licence": "CC BY-SA 4.0", "source": "https://commons.wikimedia.org/wiki/File:Saw-scaled_Viper_(Echis_carinatus)_Photographed_By_Shantanu_Kuveskar.jpg"}}, "regions": {"india": {"group": "Vipers, cobras & kraits", "map": "images/saw-scaled-viper/map-india.webp", "w": 205, "h": 224}}, "venomous": "dangerous"},
{"id": "hump-nosed-viper", "name": "Hump-nosed Viper", "sci": "Hypnale hypnale", "cat": "reptiles", "text": "Venomous. A small, stocky viper of forest floors and plantations in the Western Ghats, with a pointed, upturned snout. Greyish to brown with a double row of large dark spots, exactly the colours of dead leaves. Often coiled beside paths, with its head raised at an angle. A bite can cause serious illness. 30-45cm.", "images": {"primary": {"file": "images/hump-nosed-viper/primary.webp", "w": 480, "h": 321, "by": "Vssekm at en.wikipedia", "licence": "Public domain", "source": "https://commons.wikimedia.org/wiki/File:Babysnake800pix.jpg"}}, "regions": {"india": {"group": "Vipers, cobras & kraits", "map": "images/hump-nosed-viper/map-india.webp", "w": 205, "h": 224}}, "venomous": "dangerous"},
{"id": "beaked-sea-snake", "name": "Beaked Sea Snake", "sci": "Hydrophis schistosus", "cat": "reptiles", "text": "Highly venomous. A sea snake of shallow coastal waters, river mouths and mangroves, often caught in fishing nets. Grey to olive, with dark bands that are clearest in young ones, a flat, paddle-like tail and an upper jaw that bends over the lower like a beak. It bites readily, so never touch one, even on a beach. Usually about 1m.", "images": {"primary": {"file": "images/beaked-sea-snake/primary.webp", "w": 360, "h": 480, "by": "Shaunak Modi", "licence": "CC BY 4.0", "source": "https://commons.wikimedia.org/wiki/File:Hydrophis_schistosus_by_Shaunak_Modi,_iNaturalist.jpg"}}, "regions": {"india": {"group": "Vipers, cobras & kraits", "map": "images/beaked-sea-snake/map-india.webp", "w": 205, "h": 224}}, "venomous": "dangerous"},
{"id": "king-cobra", "name": "King Cobra", "sci": "Ophiophagus hannah", "cat": "reptiles", "text": "Highly venomous, and the longest venomous snake in the world. Olive, brown or blackish with pale crossbars, strongest in young ones, and a long, narrow hood without the spectacle mark of the Indian Cobra. It can lift the front third of its body off the ground. Lives in dense forest of the Western Ghats, the Himalayan foothills, the north-east and the Andamans. Usually 3-4m, up to more than 5m.", "images": {"primary": {"file": "images/king-cobra/primary.webp", "w": 480, "h": 359, "by": "Michael Allen Smith from Seattle, USA", "licence": "CC BY-SA 2.0", "source": "https://commons.wikimedia.org/wiki/File:12_-_The_Mystical_King_Cobra_and_Coffee_Forests.jpg"}}, "regions": {"india": {"group": "Vipers, cobras & kraits", "map": "images/king-cobra/map-india.webp", "w": 205, "h": 224}}, "venomous": "dangerous"},
{"id": "banded-krait", "name": "Banded Krait", "sci": "Bungarus fasciatus", "cat": "reptiles", "text": "Highly venomous. Easy to know by the broad, equal bands of black and yellow that go right round the body. The back has a sharp ridge, so the body looks three-cornered, and the tail ends bluntly. Found in the east, north-east and centre, near water and villages. Quiet by day, active at night. Usually up to 1.8m.", "images": {"primary": {"file": "images/banded-krait/primary.webp", "w": 480, "h": 332, "by": "Arup2602", "licence": "CC BY-SA 4.0", "source": "https://commons.wikimedia.org/wiki/File:The_Banded_Krait.jpg"}}, "regions": {"india": {"group": "Vipers, cobras & kraits", "map": "images/banded-krait/map-india.webp", "w": 205, "h": 224}}, "venomous": "dangerous"},
{"id": "monocled-cobra", "name": "Monocled Cobra", "sci": "Naja kaouthia", "cat": "reptiles", "text": "Highly venomous. A cobra of the east and north-east with one round, pale mark, like an O, on the back of its hood; the Indian Cobra has a pair of spectacles there. The body is brown, olive or blackish, sometimes with bands. Common in rice fields and villages, active mostly at dusk. Raises its hood and hisses when disturbed. Usually 1.3-1.5m.", "images": {"primary": {"file": "images/monocled-cobra/primary.webp", "w": 409, "h": 480, "by": "Akash M. Deshmukh", "licence": "CC BY-SA 4.0", "source": "https://commons.wikimedia.org/wiki/File:Monocled_cobra_(cropped).jpg"}}, "regions": {"india": {"group": "Vipers, cobras & kraits", "map": "images/monocled-cobra/map-india.webp", "w": 205, "h": 224}}, "venomous": "dangerous"},
{"id": "himalayan-pit-viper", "name": "Himalayan Pit Viper", "sci": "Gloydius himalayanus", "cat": "reptiles", "text": "Venomous. A pit viper of rocky slopes, forest edge and stone walls high in the western Himalaya, usually between 2,000m and 3,000m, sometimes much higher. Brown and mottled, with darker crossbars or blotches that run into each other, a broad, long head and a dark stripe behind the eye. Slow and easily overlooked among stones. Usually 50-60cm.", "images": {"primary": {"file": "images/himalayan-pit-viper/primary.webp", "w": 480, "h": 321, "by": "Name", "licence": "CC BY 4.0", "source": "https://commons.wikimedia.org/wiki/File:Gloydius_himalayanus_189211920.jpg"}}, "regions": {"india": {"group": "Vipers, cobras & kraits", "map": "images/himalayan-pit-viper/map-india.webp", "w": 205, "h": 224}}, "venomous": "dangerous"},
{"id": "yellow-lipped-sea-krait", "name": "Yellow-lipped Sea Krait", "sci": "Laticauda colubrina", "cat": "reptiles", "text": "Highly venomous. A sea snake with even black bands on a blue-grey body, a yellow upper lip and snout, and a flat, paddle-like tail. Unlike other sea snakes it often comes ashore to rest among rocks, in India on the beaches of the Andamans and Nicobars. Calm and slow to bite, but never touch it. Up to about 1.4m.", "images": {"primary": {"file": "images/yellow-lipped-sea-krait/primary.webp", "w": 480, "h": 316, "by": "Bernard DUPONT from FRANCE", "licence": "CC BY-SA 2.0", "source": "https://commons.wikimedia.org/wiki/File:Banded_Sea_Krait_(Laticauda_colubrina)_(14641328165).jpg"}}, "regions": {"india": {"group": "Vipers, cobras & kraits", "map": "images/yellow-lipped-sea-krait/map-india.webp", "w": 205, "h": 224}}, "venomous": "dangerous"},
{"id": "jungle-cat", "name": "Jungle Cat", "sci": "Felis chaus", "cat": "mammals", "text": "A long-legged, plain sandy to grey cat, bigger than a house cat, with a short, ringed tail with a black tip. The ears are tall and pointed with small dark tufts, and faint bars show on the legs. Often hunts by day in tall grass, reeds, sugar cane and near villages. Head and body 59-76cm.", "images": {"primary": {"file": "images/jungle-cat/primary.webp", "w": 480, "h": 351, "by": "L. Shyamal", "licence": "CC BY-SA 3.0", "source": "https://commons.wikimedia.org/wiki/File:FelisChausMunsiari1.jpg"}}, "regions": {"india": {"group": "Cats", "map": "images/jungle-cat/map-india.webp", "w": 205, "h": 224}}},
{"id": "snow-leopard", "name": "Snow Leopard", "sci": "Panthera uncia", "cat": "mammals", "text": "The big cat of the highest mountains. Pale grey, almost white below, with dark open rosettes, and a very long, thick tail that it uses for balance. Its coat matches the rocks so well that it is usually found only by patient searching with a telescope. Best known from Hemis in Ladakh and from Spiti, in winter. About 56cm at the shoulder.", "images": {"primary": {"file": "images/snow-leopard/primary.webp", "w": 480, "h": 360, "by": "Irbis1983", "licence": "Public domain", "source": "https://commons.wikimedia.org/wiki/File:Irbis4.JPG"}, "spoor": {"file": "images/snow-leopard/spoor.webp", "w": 270, "h": 360, "by": "Artik Kumbhani", "licence": "CC BY-NC 4.0", "source": "https://www.gbif.org/occurrence/5292236503"}}, "regions": {"india": {"group": "Cats", "map": "images/snow-leopard/map-india.webp", "w": 205, "h": 224, "approximate": true}}},
{"id": "mainland-leopard-cat", "name": "Mainland Leopard Cat", "sci": "Prionailurus bengalensis", "cat": "mammals", "text": "A small, slender wild cat about the size of a house cat, yellowish brown with many solid black spots and dark lines running from the head to the shoulders. The backs of the ears are black with a white spot. Mostly seen at night, on the ground or in low branches, in forest and plantations. The Rusty-spotted Cat is even smaller and greyer.", "images": {"primary": {"file": "images/mainland-leopard-cat/primary.webp", "w": 480, "h": 348, "by": "Abujoy", "licence": "CC BY-SA 3.0", "source": "https://commons.wikimedia.org/wiki/File:Prionailurus_bengalensis_bengalensis_2-D%C3%A9coupe.JPG"}, "droppings": {"file": "images/mainland-leopard-cat/droppings.webp", "w": 360, "h": 271, "by": "Kapish Garg", "licence": "CC BY-NC 4.0", "source": "https://www.gbif.org/occurrence/6235576426"}}, "regions": {"india": {"group": "Cats", "map": "images/mainland-leopard-cat/map-india.webp", "w": 205, "h": 224}}},
{"id": "rusty-spotted-cat", "name": "Rusty-spotted Cat", "sci": "Prionailurus rubiginosus", "cat": "mammals", "text": "The smallest wild cat in Asia, only about half the size of a house cat. Short, reddish-grey fur with rows of rust-coloured spots, dark lines over the forehead and a plain tail without rings. Active at night in dry forest, scrub and rocky places, and sometimes near villages. The large eyes shine brightly in torchlight. Head and body 35-48cm.", "images": {"primary": {"file": "images/rusty-spotted-cat/primary.webp", "w": 480, "h": 320, "by": "Davidvraju", "licence": "CC BY-SA 4.0", "source": "https://commons.wikimedia.org/wiki/File:Rusty_spotted_cat_1.jpg"}, "spoor": {"file": "images/rusty-spotted-cat/spoor.webp", "w": 360, "h": 203, "by": "Viral joshi", "licence": "CC BY-NC 4.0", "source": "https://www.gbif.org/occurrence/3773431768"}}, "regions": {"india": {"group": "Cats", "map": "images/rusty-spotted-cat/map-india.webp", "w": 205, "h": 224, "approximate": true}}},
{"id": "fishing-cat", "name": "Fishing Cat", "sci": "Prionailurus viverrinus", "cat": "mammals", "text": "A stocky, short-legged cat of marshes and mangroves, about twice the size of a house cat. Greyish olive with rows of dark spots that form lines on the neck, a broad head, small rounded ears and a short, thick, ringed tail. It wades and swims after fish. The Sundarbans are a stronghold. Head and body 57-78cm.", "images": {"primary": {"file": "images/fishing-cat/primary.webp", "w": 480, "h": 320, "by": "Kelinahandbasket", "licence": "CC BY 2.0", "source": "https://commons.wikimedia.org/wiki/File:Prionailurus_viverrinus_01.jpg"}}, "regions": {"india": {"group": "Cats", "map": "images/fishing-cat/map-india.webp", "w": 205, "h": 224, "approximate": true}}},
{"id": "pallas-s-cat", "name": "Pallas's Cat", "sci": "Otocolobus manul", "cat": "mammals", "text": "A small, round cat of cold, stony plateaus in eastern Ladakh and Sikkim. Very long, dense, silver-grey fur makes it look fat. The ears are small, round and set low at the sides of a broad, flat face, with two dark lines on the cheeks, and the thick tail has dark rings and a black tip. Hunts pikas at dawn and dusk. Head and body 46-65cm.", "images": {"primary": {"file": "images/pallas-s-cat/primary.webp", "w": 480, "h": 480, "by": "Sander van der Wel", "licence": "CC BY-SA 2.0", "source": "https://commons.wikimedia.org/wiki/File:Manoel.jpg"}}, "regions": {"india": {"group": "Cats", "map": "images/pallas-s-cat/map-india.webp", "w": 205, "h": 224, "approximate": true}}},
{"id": "eurasian-lynx", "name": "Eurasian Lynx", "sci": "Lynx lynx", "cat": "mammals", "text": "A long-legged, medium-sized cat with a very short, black-tipped tail, black tufts on the ears and a ruff on the cheeks. In India only in Ladakh and neighbouring high valleys, where the coat is pale sandy grey with few spots. Hunts hares and birds among willow scrub and rocks. 55-75cm at the shoulder.", "images": {"primary": {"file": "images/eurasian-lynx/primary.webp", "w": 480, "h": 322, "by": "Aconcagua (talk)", "licence": "CC BY-SA 3.0", "source": "https://commons.wikimedia.org/wiki/File:Lynx_Nationalpark_Bayerischer_Wald_01.jpg"}}, "regions": {"india": {"group": "Cats", "map": "images/eurasian-lynx/map-india.webp", "w": 205, "h": 224}}},
{"id": "marbled-cat", "name": "Marbled Cat", "sci": "Pardofelis marmorata", "cat": "mammals", "text": "A rarely seen, tree-living cat of forests in the eastern Himalaya and north-east. The size of a house cat, but with a very long, thick tail, as long as the head and body. The sides are covered in large dark-edged blotches, with spots on the legs. The Clouded Leopard has a similar pattern but is far bigger. Head and body 45-62cm.", "images": {"primary": {"file": "images/marbled-cat/primary.webp", "w": 480, "h": 323, "by": "James Eaton", "licence": "CC0", "source": "https://commons.wikimedia.org/wiki/File:Pardofelis_marmorata_-_James_Eaton_-_339015539_(cropped).jpeg"}}, "regions": {"india": {"group": "Cats", "map": "images/marbled-cat/map-india.webp", "w": 205, "h": 224, "approximate": true}}},
{"id": "asiatic-golden-cat", "name": "Asiatic Golden Cat", "sci": "Catopuma temminckii", "cat": "mammals", "text": "A stocky forest cat of the north-east, two or three times as heavy as a house cat. Usually plain golden to reddish brown, but some animals are grey, black or patterned with rosettes. The white and dark-edged lines across the cheeks and forehead and the white underside of the tail tip are always there. Very shy. Head and body 66-105cm.", "images": {"primary": {"file": "images/asiatic-golden-cat/primary.webp", "w": 456, "h": 480, "by": "Karen Stout", "licence": "CC BY-SA 2.0", "source": "https://commons.wikimedia.org/wiki/File:Asian_Golden_cat.jpg"}, "droppings": {"file": "images/asiatic-golden-cat/droppings.webp", "w": 360, "h": 270, "by": "Satyajit Gupte", "licence": "CC BY-NC 4.0", "source": "https://www.gbif.org/occurrence/4535867111"}}, "regions": {"india": {"group": "Cats", "map": "images/asiatic-golden-cat/map-india.webp", "w": 205, "h": 224, "approximate": true}}},
{"id": "clouded-leopard", "name": "Clouded Leopard", "sci": "Neofelis nebulosa", "cat": "mammals", "text": "A forest cat of the eastern Himalaya and north-east, named after the large, cloud-shaped blotches with dark edges on its sides. It has short legs, a long, thick tail with black rings and very long canine teeth. An excellent climber, able to come down a trunk head first. Mostly active at night and seldom seen. Head and body 69-108cm.", "images": {"primary": {"file": "images/clouded-leopard/primary.webp", "w": 480, "h": 320, "by": "Rushenb", "licence": "CC BY-SA 4.0", "source": "https://commons.wikimedia.org/wiki/File:Neofelis_nebulosa,_Clouded_leopard.jpg"}, "droppings": {"file": "images/clouded-leopard/droppings.webp", "w": 203, "h": 360, "by": "Ronith Urs", "licence": "CC BY 4.0", "source": "https://www.gbif.org/occurrence/5206603388"}}, "regions": {"india": {"group": "Cats", "map": "images/clouded-leopard/map-india.webp", "w": 205, "h": 224, "approximate": true}}}
];
const MAPS={"southern-africa": {"h": 987, "land": "M982,102 980,105 981,108 982,112 983,115 984,121 983,125 983,129 983,134 982,138 985,139 987,143 988,147 984,149 984,152 980,153 982,156 986,154 985,159 985,164 985,168 984,173 984,177 986,181 986,185 988,188 988,191 987,195 984,196 987,199 990,197 991,200 989,203 988,206 987,210 990,205 994,205 992,209 994,212 995,218 990,222 992,225 989,224 990,228 987,229 984,229 986,232 989,233 986,240 984,244 981,247 978,250 972,257 968,260 968,264 966,268 962,269 959,271 960,274 958,277 955,280 939,289 937,291 936,294 931,296 928,297 923,298 918,299 915,301 906,304 903,303 903,306 900,307 895,308 889,312 885,314 877,319 874,320 871,322 867,327 864,332 862,329 859,327 861,332 861,338 857,340 850,348 848,350 845,356 844,359 841,359 839,356 839,361 835,363 835,360 831,364 828,366 819,372 816,376 814,379 812,382 801,392 797,395 793,398 791,395 787,393 785,390 782,388 786,394 789,396 787,399 789,403 789,408 785,409 788,411 786,416 787,419 785,423 789,423 791,425 792,428 796,429 797,433 798,437 800,439 799,442 799,446 799,451 801,446 800,450 801,453 802,456 805,460 806,467 807,472 808,479 807,490 810,493 811,490 810,486 811,482 813,479 814,487 815,482 815,491 813,496 813,501 815,510 813,519 813,522 811,530 810,539 808,548 809,545 812,545 813,541 815,544 813,551 807,563 803,567 800,571 785,580 779,581 754,590 740,597 736,598 734,600 724,608 721,612 720,615 718,620 715,623 711,623 714,624 717,628 718,631 723,635 725,628 726,634 726,645 725,655 724,663 723,667 718,682 715,696 714,707 711,712 708,715 708,721 698,731 695,731 691,736 687,736 678,747 675,750 673,753 667,760 663,769 663,773 657,780 648,798 640,811 638,814 630,824 623,833 618,835 614,840 611,843 607,844 603,851 600,855 596,859 589,868 580,876 578,879 572,884 565,888 563,892 557,897 550,901 546,906 542,908 530,916 523,921 518,923 514,925 509,928 501,928 495,926 490,926 487,926 482,928 478,935 481,938 478,940 474,939 464,936 458,936 455,938 452,943 452,946 446,945 440,944 437,942 433,941 429,940 423,939 411,937 404,938 402,940 392,941 390,939 388,941 383,939 381,937 376,937 371,940 365,940 362,941 360,943 354,947 353,950 349,953 340,952 332,955 324,953 319,952 315,954 317,957 311,956 305,957 301,961 296,964 293,966 291,968 289,971 283,968 278,969 268,962 264,963 266,960 264,954 258,954 259,950 254,952 250,952 248,950 248,945 247,941 239,941 235,944 236,947 236,950 233,948 232,945 232,940 233,935 236,934 234,923 231,920 231,916 229,914 225,911 223,905 220,903 224,905 222,901 221,898 217,899 216,893 215,890 217,886 222,888 230,883 231,880 232,875 231,871 232,867 230,855 228,850 228,846 221,835 217,831 214,826 212,822 205,811 205,807 202,803 196,791 195,787 193,784 192,778 189,771 188,765 187,760 184,753 181,747 180,743 178,740 175,735 173,733 172,728 169,724 164,722 158,715 154,710 150,707 144,701 142,698 137,690 136,686 129,674 127,670 127,665 126,660 124,658 122,654 121,650 123,648 122,640 117,637 117,631 118,626 116,621 113,615 113,611 115,607 112,596 113,594 114,589 112,584 111,579 109,575 105,570 105,566 102,559 100,553 100,549 102,545 101,540 102,534 99,528 101,525 101,519 99,515 99,511 99,508 100,511 103,509 103,500 102,496 98,486 95,483 89,474 83,468 81,461 79,456 71,445 66,436 64,432 63,426 60,420 58,413 57,410 53,407 51,401 41,382 40,378 38,375 36,371 33,367 32,364 27,356 23,354 20,351 17,344 15,340 12,336 10,330 7,315 9,305 9,291 9,288 11,277 9,264 10,261 8,257 9,253 12,253 14,249 17,247 18,241 19,233 22,231 22,224 24,219 26,216 27,208 29,201 28,197 28,193 31,188 32,185 34,177 34,170 38,167 39,164 43,162 49,155 48,150 50,147 57,141 60,141 66,138 68,133 70,131 73,129 75,123 77,118 78,113 77,103 78,97 80,90 80,85 76,78 77,75 71,68 69,66 68,61 66,58 62,51 62,48 57,41 57,33 51,20 52,16 54,13 51,20 54,16 57,12 60,9 58,11 60,10 64,9 65,5 63,2 62,-1 64,-5 60,-11 57,-18 50,-32 48,-40 46,-42 45,-51 45,-54 41,-58 38,-60 32,-70 30,-74 28,-78 26,-82 34,-82 39,-84 42,-84 48,-86 50,-89 55,-89 48,-92 43,-90 41,-86 38,-86 32,-84 30,-87 25,-91 22,-96 23,-101 25,-103 21,-113 18,-118 22,-118 17,-119 11,-127 9,-131 10,-134 7,-138 -3,-146 -5,-150 -15,-157 -17,-163 -29,-172 -29,-176 -32,-179 -35,-183 -39,-186 -54,-198 -61,-206 -58,-204 -54,-203 -52,-200 -49,-202 -46,-202 -48,-205 -51,-202 -54,-205 -57,-207 -60,-206 -63,-209 -66,-215 -71,-220 -76,-226 -73,-224 -69,-224 -68,-221 -69,-226 -72,-228 -76,-227 -76,-231 -77,-236 -84,-245 -85,-247 -82,-244 -79,-239 -76,-237 -75,-232 -71,-234 -66,-235 -68,-238 -72,-236 -75,-236 -76,-239 -73,-242 -73,-246 -74,-243 -77,-242 -80,-244 -84,-245 -84,-249 -86,-252 -89,-256 -95,-269 -92,-268 -91,-264 -88,-265 -85,-262 -83,-265 -82,-268 -79,-271 -75,-277 -74,-282 -73,-286 1064,-289 1060,-285 1054,-279 1051,-277 1050,-273 1040,-262 1036,-261 1034,-256 1032,-259 1033,-254 1030,-249 1028,-246 1022,-236 1019,-233 1016,-229 1010,-222 1006,-222 1001,-220 1000,-225 999,-220 995,-223 996,-219 997,-215 998,-211 996,-214 993,-212 994,-209 990,-206 988,-203 983,-203 979,-202 974,-199 972,-196 972,-190 972,-185 970,-181 966,-175 962,-167 959,-168 961,-166 959,-156 955,-156 956,-152 953,-155 951,-151 955,-151 952,-144 951,-139 947,-134 943,-132 939,-130 938,-127 938,-122 938,-125 937,-121 935,-117 934,-111 933,-107 932,-104 930,-99 929,-95 927,-92 926,-88 925,-84 926,-81 927,-78 927,-74 929,-71 933,-69 939,-64 941,-61 942,-57 948,-56 951,-51 951,-47 947,-45 945,-42 944,-39 942,-35 942,-31 942,-26 946,-25 946,-20 947,-17 945,-11 944,-8 943,-4 942,0 944,3 944,7 947,9 950,13 946,13 949,15 949,21 954,24 954,27 953,31 955,34 957,38 958,41 960,46 956,50 956,53 958,51 963,53 965,56 966,59 966,56 971,57 970,61 974,62 974,58 976,61 978,64 981,62 980,65 982,68 983,71 986,74 983,78 987,81 984,83 983,87 983,91 981,95 978,97 981,100 982,102ZM963,-30 962,-26 960,-20 957,-18 954,-18 956,-22 960,-24 963,-30Z", "borders": "M763,34 772,41 781,52 783,62 782,66 782,70 783,72M760,42 761,38 763,34M784,72 785,74 786,77 785,83 783,87 784,90 787,93 788,96 789,98M783,72 784,72M790,97 793,99 795,103 795,106M789,98 790,97M195,709 193,704 190,701 189,701M189,701 187,702M187,702 186,702M186,702 185,703M185,703 184,702M184,702 182,707M181,707 181,706M181,706 181,708M182,707 182,707M182,707 181,707M181,708 180,708M180,708 180,711M201,728 201,723 197,718 200,716 198,709M198,709 195,709M180,711 179,710M179,710 180,714 179,717 177,719M288,716 286,717M286,717 285,717M285,717 282,719 278,720 274,720 272,723 270,727 266,729M177,719 176,718M176,718 173,720 169,722M209,730 207,727 206,726M206,726 201,728M266,729 265,728M265,728 263,731 264,734 260,737 257,737M227,735 223,734 217,730 212,729M212,729 209,730M257,737 253,734 246,733M246,733 239,734 237,734M237,734 236,734M236,734 234,735M234,735 231,734M231,734 227,735M786,121 788,124 786,125M786,125 786,121M782,120 782,120M727,34 726,31M729,39 729,34 728,34M728,34 727,34M744,79 748,74 751,72 750,69 748,65 747,63 747,59 739,54 741,48 739,45 736,42 735,38 732,37M732,37 732,40M732,40 730,38M730,38 729,39M742,79 744,79M738,81 742,79M737,81 738,81M737,83 737,81M738,101 739,97 742,92 739,87 738,83 738,83M738,83 737,83M737,100 738,101M737,106 737,100M742,132 739,127 737,123 739,117 739,113 739,107 738,106M738,106 737,106M746,132 744,132M744,132 742,132M740,139 744,136 747,133 746,132M746,132 746,132M739,139 740,139M734,142 737,139 739,139M731,141 732,142M719,175 722,174 725,171 727,164 728,159 728,156 729,152 727,150 730,142 731,141M733,141 734,142M732,142 733,141M718,175 719,175M727,188 725,184 721,182 721,178 718,177 718,175M736,191 734,188M734,188 731,190 729,192M729,192 728,188 728,188M728,188 727,188M783,120 783,123M782,120 783,120M783,123 781,121 782,120M607,-138 607,-134 604,-125 606,-116 609,-112 610,-106 613,-98 614,-93 610,-88 611,-75 615,-70 617,-64 623,-60 628,-57 630,-55 637,-46 640,-41 642,-31 649,-20 653,-10M653,-10 653,-7 657,-1 661,3 664,4 665,4M668,3 670,4M665,4 668,3M673,3 675,5M670,4 673,3M675,5 679,7 680,11 684,14 685,14M675,5 675,5M688,13 693,15 692,18 694,20M685,14 688,13M696,19 698,20M694,20 696,19M699,19 702,22 703,22M698,20 699,19M708,22 712,26 719,27 721,29M703,22 708,22M721,29 726,31M721,29 721,29M466,324 465,327 466,331 471,336 475,346 479,349 483,354 484,358 490,364 490,367 490,371 493,376 497,386 502,388 505,391 510,395 512,398 516,400 519,401 524,403M525,403 529,406M524,403 525,403M530,406 534,411 535,416 535,421M529,406 530,406M537,420 544,420M535,421 537,420M545,420 549,421 549,426 549,430 548,434 548,442 552,446 556,451 558,455 558,458M544,420 545,420M558,458 560,460 570,461 575,463M558,458 558,458M578,462 589,467 593,467 594,472 594,475 598,478M575,463 578,462M601,478 605,482M598,478 601,478M699,656 699,643 697,640 696,635 698,630 697,626 693,622M593,735 589,730 586,729 583,727 582,723 581,722M581,722 572,724 570,727 569,728M569,728 567,727M567,727 565,727M565,727 565,727M565,727 560,734 559,734M559,734 557,733M557,733 555,735M581,783 588,780 598,775 597,771 599,765 603,763 603,759 607,755 608,753 605,746 604,742 600,741 597,738 595,736 593,735M593,735 593,735M555,735 551,735M551,735 550,738M550,738 549,738M549,738 548,741 547,742M547,742 547,741M547,741 543,747 541,750 539,753 537,758M537,758 536,758M536,758 530,761 528,763M528,763 528,762M528,762 527,763M527,763 527,763M527,763 527,766 528,768M528,768 532,777 534,779 536,783M578,782 581,783M575,783 578,782M538,783 537,786 538,790 539,790M536,783 538,783M573,783 575,783M562,804 563,799 564,796 567,793 566,789 569,787 572,784 573,783M540,790 543,793 546,797 550,801 553,802M539,790 540,790M555,801 557,803 562,804M553,802 555,801M604,483 602,482M602,482 595,484 592,487 590,492M605,482 604,483M590,492 589,492M589,492 580,496M580,496 579,496M579,496 577,497M577,497 575,496M575,496 571,497 568,500 565,502 563,506 561,509 557,511 557,514 553,516 553,517M553,517 552,517M552,517 550,521M550,521 549,519M549,519 547,521M547,521 546,520M546,520 545,523 541,526 540,528M540,528 539,527M539,527 538,528M538,528 537,527M537,527 532,530 532,532M532,532 531,531M531,531 531,532M531,532 530,532M530,532 530,533M530,533 530,533M530,533 529,534M529,534 528,535M529,534 529,534M528,535 528,535M528,535 527,537M527,537 526,536M526,536 523,542 520,559 515,561 513,564 510,566 507,570 505,573M505,573 503,572M503,572 492,575 490,577M490,577 489,576M489,576 487,582 486,587 481,598 480,603 478,610 473,613 464,615M308,603 306,600 306,597 303,594 301,588 296,584 292,582 289,580 287,577M403,597 399,596M399,596 396,597 392,599M421,610 417,606 413,604 405,597M405,597 403,597M392,599 391,598M391,598 387,601 385,605 384,608 383,612 381,616 380,620 380,623 378,626 374,632M309,604 309,603M309,603 308,603M313,618 312,614 311,611 309,606 310,604M310,604 309,604M424,611 423,610M423,610 421,610M437,615 430,610M430,610 424,611M464,615 459,614M459,614 454,617 451,618M446,617 439,614M439,614 437,615M451,618 449,617M449,617 446,617M312,658 309,653 310,647 309,640 314,634 317,629 315,620 314,617M314,617 313,618M374,632 372,632M372,632 368,636 364,637 361,644 358,647 349,650 348,653 345,657M326,657 322,656 319,654M319,654 312,658M345,657 339,656 337,655M337,655 332,656M332,656 331,656M331,656 326,657M616,481 616,480M616,480 614,481M632,486 628,485 622,482 619,480M619,480 616,481M614,481 613,481M613,481 611,482M611,482 609,481M609,481 606,483M606,483 605,482M664,488 656,486M656,486 651,487 649,488M638,488 634,486M634,486 632,486M647,487 644,487M644,487 638,488M669,489 666,487M666,487 664,488M649,488 647,487M647,487 647,487M671,490 669,489M669,489 669,489M627,248 622,247M622,247 615,249M634,248 632,247M632,247 627,248M638,248 636,247M636,247 634,248M641,248 638,248M615,249 613,248M613,248 610,250 607,250 600,254 596,256 591,259 588,262 588,268 588,271 587,278 584,280 581,280 569,285 563,290 553,294 547,303 545,309 531,323 529,327 527,329 524,330 522,331M469,326 466,324M490,331 487,330 481,325M481,325 475,326M472,326 470,326M470,326 469,326M475,326 474,326M474,326 472,326M503,329 500,328 499,327M499,327 493,330M515,334 512,333 504,329M504,329 503,329M493,330 493,330M493,330 490,331M522,331 522,331M522,331 517,332 515,334M940,92 949,86 958,84 962,81 966,79 972,76 976,72 979,70 981,68M936,91 940,92M934,92 936,91M930,92 934,92M924,95 929,92 930,92M902,95 904,96M902,95 902,95M901,95 902,95M879,111 881,109 886,108 892,105 894,97 901,95M923,95 924,95M915,100 920,96 923,95M905,95 910,98 915,100M904,96 905,95M825,100 827,101M817,106 820,104 825,100M828,101 830,104M827,101 828,101M831,103 836,106 837,109 837,110M830,104 831,103M865,106 868,109 874,110M861,106 864,106 865,106M859,106 861,106M850,111 853,111 859,106M795,106 810,106M811,106 812,106M810,106 811,106M813,106 815,107M812,106 813,106M817,106 817,106M816,107 817,106M815,107 816,107M815,107 815,107M876,110 879,111M874,110 876,110M847,110 850,111M840,111 843,110 847,110M839,110 840,111M837,110 839,110M700,656 699,656M707,657 701,656M701,656 700,656M725,656 707,657M357,269 355,265 355,155 424,155 420,150 421,140 425,134 424,130 422,127 423,117 422,108 424,104 426,100 424,95 424,90 424,85 423,82M356,269 357,269M364,284 361,281 359,277 358,273 356,269M397,315 393,311 390,306 386,305 382,302 380,298 375,295 373,292 370,287 367,284 366,284M366,284 364,284M403,318 401,316 399,315M399,315 397,315M57,294 56,294M56,294 51,295 47,297 45,299 36,304M60,295 58,294M58,294 57,294M84,311 81,308 69,300 67,296 63,294M63,294 62,295M62,295 61,295M61,295 60,295M60,295 60,295M60,295 60,295M22,301 20,301M20,301 16,301 10,305M25,304 22,301M22,301 22,301M36,304 31,303M31,303 30,304M30,304 28,303M28,303 25,304M10,305 9,305M92,309 92,309M92,309 91,310M112,309 94,309M94,309 92,309M147,310 121,309M121,309 112,309M173,310 164,310M164,310 147,310M199,310 181,310M181,310 173,310M234,310 208,310M208,310 199,310M255,325 251,324 246,322 242,318 239,315 237,312 235,310M235,310 234,310M91,310 89,310M89,310 88,311M88,311 85,310M85,310 84,311M403,318 335,332M261,324 260,324M260,324 255,325M269,326 263,324M263,324 261,324M280,327 277,326M277,326 269,326M301,327 300,326M300,326 298,326M298,326 298,326M298,326 296,327M289,328 287,326M287,326 281,326 280,327M296,327 295,327M295,327 293,327M293,327 293,327M293,327 292,327M307,331 302,327M302,327 301,327M292,327 291,327M291,327 289,328M335,332 329,329M329,329 328,329M328,329 327,329M327,329 326,329M326,329 325,329M325,329 319,331 315,332M313,331 309,330M309,330 307,331M315,332 313,331M313,331 313,331M443,315 437,312M437,312 435,313M435,313 432,313M432,313 403,318M451,314 447,313M447,313 443,315M456,316 452,314M452,314 451,314M458,317 456,315M456,315 456,316M462,321 459,317 459,316M459,316 458,317M466,324 463,322 462,320M462,320 462,321M641,260 641,248M674,266 670,261 665,260M665,260 664,261M661,263 658,261 656,260M656,260 641,260M664,261 663,261M663,261 661,263M695,276 691,275 689,272 685,268 679,267 675,266 675,266M675,266 674,266M720,285 718,282 705,276 702,276M702,276 695,276M728,346 727,340 726,330 727,327 729,324 729,320 729,316 727,313 729,309 728,306 727,302 723,293 726,290 728,284M728,284 725,286M725,286 721,285M721,285 720,285M728,346 728,346M724,359 726,356 724,352 729,348 728,346M723,359 724,359M719,368 718,365 718,361 723,359M722,384 721,380 723,377 724,371 723,368 722,368M722,368 719,368M724,392 723,385 722,384M722,384 722,384M729,404 729,400 730,395 727,391 727,390M727,390 724,392M727,404 729,404M715,423 720,418 724,413 725,407 727,404M714,423 715,423M708,445 712,437 711,428 711,425 714,423M710,451 708,446 708,445M708,445 708,445M709,450 710,451M671,490 676,487 709,450M185,-49 185,-52 184,-56 181,-57 178,-62 177,-66 177,-70 177,-71M306,-42 306,-46 309,-54M309,-54 299,-54 272,-51 271,-46 270,-41 272,-35 270,-32 269,-31M184,-49 185,-49M190,-37 186,-41 185,-44 184,-49M354,43 351,38 350,34 349,31 351,25 351,20 351,12 353,5 354,-2 353,-5 352,-8 351,-12 349,-16 348,-24 351,-31 351,-35 351,-39 348,-42M348,-42 306,-42M196,-27 194,-31 191,-35 191,-37M191,-37 190,-37M269,-31 266,-32M266,-32 267,-27 265,-21 266,-17 247,-17M201,-21 199,-24 197,-27 197,-28M197,-28 196,-27M202,-18 201,-22M201,-22 201,-21M240,-19 238,-19M238,-19 237,-17M247,-17 245,-19M245,-19 240,-19M207,-14 205,-17 203,-19M203,-19 202,-18M233,-17 227,-17M227,-17 224,-16 221,-13M237,-17 237,-17M237,-17 233,-17M221,-13 217,-15 216,-16M216,-16 213,-14M213,-14 211,-15M211,-15 207,-14M358,47 356,45 355,43M355,43 354,43M364,95 364,89 363,86 362,81 367,78 366,75 366,71 367,64 363,56 361,49 359,47M359,47 358,47M423,82 420,85 418,87M413,86 405,85M405,85 397,88 389,90M418,87 414,86M414,86 413,86M381,89 374,87M374,87 372,90 367,92 364,95M389,90 384,88M384,88 381,89M287,577 288,716M466,324 463,323M463,323 460,325M457,325 456,324M456,324 450,326 446,330 443,333 441,333M460,325 459,324M459,324 458,325M458,325 458,325M458,325 457,325M441,333 438,330 436,330M436,330 434,332M404,338 401,334 398,331M398,331 389,332 338,342 321,343 322,474 287,476 287,577M434,332 432,332M432,332 428,334 423,338M423,338 422,338M422,338 414,346 410,348M410,348 408,344 408,341 404,338M404,338 404,338M693,622 692,617 693,612 694,604 695,600 694,565 690,555 690,547 687,544 683,534 679,529 679,518 670,491 671,490M690,624 675,614M675,614 671,615 665,621 662,628 660,632 654,639 654,651 654,655M693,622 690,624M657,653 659,658 659,662 666,670 679,674 694,674M654,655 657,653M695,655 699,656M694,674 693,666 695,655M736,191 683,208 675,212 655,217 644,221 638,224 634,225 635,229 636,233 638,236 640,241 639,244 641,247 641,248M653,-10 589,-1 591,3 591,6 590,9 585,15 580,20 572,25 576,29 577,32 579,36M580,36 580,39 583,44 581,49 581,55 579,59 580,64 581,69 582,73 581,76M579,36 580,36M581,76 581,76M581,76 578,80 578,83 575,89 575,94 574,98 571,102 573,107 575,113 577,116M428,87 428,83 423,82M432,88 429,87M429,87 428,87M440,102 436,100 433,99 437,96 436,92 433,88M433,88 432,88M470,108 468,104 467,100 467,97 469,93 468,93M468,93 464,95 457,95M457,95 456,95M456,95 452,97 447,98 443,101M443,101 442,101M442,101 440,102M550,131 543,127 541,121 540,118 533,114 533,111 532,106M532,106 527,107M527,107 527,107M527,107 526,110 524,116 521,119 520,120M474,113 470,108M470,108 470,108M485,114 479,111 477,111M477,111 474,113M491,117 486,113M486,113 485,114M577,116 579,118M577,116 577,116M579,117 583,120M579,118 579,117M499,118 497,117M497,117 491,117M515,121 508,119 506,118M506,118 502,119M502,119 501,118M501,118 499,118M520,120 518,119M518,119 515,121M584,120 587,123 591,128 594,134M583,120 584,120M620,126 620,170 619,171M615,128 618,126 620,126M613,127 615,128M609,136 608,132 610,129 613,127M559,134 554,130M554,130 550,131M602,133 606,135 608,136M597,134 602,133M564,135 560,133M560,133 559,134M597,134 597,134M595,134 597,134M595,134 595,134M594,134 595,134M567,136 566,135M566,135 564,135M579,152 576,147 577,144 574,139 571,136 569,136M569,136 567,136M609,136 609,136M608,136 609,136M594,169 590,161 587,159 586,155 582,150 580,150M580,150 579,152M615,164 612,163M612,163 608,166 604,168 599,171M619,171 616,171 614,168 616,165 615,164M615,164 615,164M599,171 597,169M597,169 594,169M795,106 785,106M785,106 783,110 782,115 776,124 775,127 779,144 781,161 781,167 784,172 785,173M790,173 793,174 799,180 812,195 814,199 825,213 826,221 827,221M785,173 790,173M751,211 749,208 746,205 741,198 739,196 738,192 736,191M798,289 795,287 791,284 788,279 784,276 781,271 777,270 776,267 776,262 773,259 771,256 771,253 774,251 776,248 777,242 779,240 781,237 781,227 781,222 781,218 780,215 780,211 777,208 775,204 774,204M774,204 773,204M773,204 773,204M773,204 769,206 765,206 764,207M764,207 760,207M760,207 756,209M756,209 753,207M753,207 751,211M827,221 823,231 825,240 824,261 820,264M827,221 827,221M820,264 819,264M819,264 815,265 814,266M814,266 811,265M811,265 806,269 805,272 804,277 801,279 803,282 806,285 806,288 806,293 807,296 807,299 805,301M805,301 801,300 798,297 800,294 801,290 799,289M799,289 798,289M728,30 732,34 735,35M726,31 728,30M738,34 742,36 745,39M737,34 738,34M736,34 737,34M735,35 736,34M754,37 758,40 760,42M751,38 754,37M748,38 751,38M745,39 748,38", "labels": [["South Africa", 376, 801], ["Namibia", 183, 461], ["Botswana", 417, 490], ["Zimbabwe", 614, 363], ["Mozambique", 871, 296], ["Zambia", 512, 197], ["Angola", 207, 134], ["Malawi", 753, 166], ["Lesotho", 566, 762], ["Eswatini", 678, 647]]}, "india": {"h": 1089, "land": "M-203,-128 1085,-128 1085,854 1085,858 1085,872 1083,877 1084,883 1084,890 1085,894 1083,897 1079,902 1078,906 1077,909 1074,914 1072,919 1070,923 1071,928 1068,930 1068,933 1068,939 1066,941 1064,944 1061,947 1060,950 1059,953 1061,956 1056,957 1058,961 1056,965 1056,969 1057,974 1057,980 1058,985 1062,990 1059,992 1059,995 1063,996 1067,996 1069,994 1074,992 1077,993 1080,994 1081,998 1082,1003 1083,1016 1085,1086 1083,1083 1080,1080 1078,1078 1074,1076 1074,1073 1076,1067 1074,1066 1070,1065 1071,1061 1068,1059 1067,1062 1064,1061 1063,1057 1061,1054 1061,1050 1056,1047 1053,1048 1051,1044 1053,1040 1050,1039 1048,1036 1044,1036 1042,1030 1041,1027 1038,1026 1035,1026 1031,1027 1033,1030 1030,1033 1027,1030 1024,1019 1025,1015 1025,1011 1026,1008 1028,1004 1030,1002 1028,998 1029,995 1032,984 1034,981 1036,978 1037,974 1037,971 1039,966 1042,958 1041,961 1035,969 1034,964 1035,956 1034,953 1034,950 1033,944 1035,943 1037,940 1039,937 1041,935 1041,931 1043,925 1041,922 1041,919 1043,916 1042,912 1045,911 1045,906 1042,908 1040,911 1037,908 1040,904 1036,904 1039,903 1041,900 1038,897 1041,893 1037,893 1036,890 1040,889 1037,885 1041,883 1038,880 1040,876 1038,873 1038,869 1037,864 1037,859 1034,856 1033,853 1031,849 1028,844 1027,841 1026,835 1025,830 1023,833 1023,840 1023,845 1022,842 1020,839 1021,834 1019,830 1021,826 1018,822 1017,819 1017,814 1014,810 1013,806 1017,807 1016,804 1013,805 1010,799 1011,796 1011,788 1008,783 1010,781 1009,778 1008,774 1008,771 1008,766 1003,759 1004,756 1005,750 1004,746 1006,741 997,742 994,736 991,733 991,729 990,724 989,721 987,718 983,715 980,711 980,715 978,717 980,722 979,727 978,730 977,733 973,737 972,740 964,743 961,742 958,739 957,733 957,737 961,745 959,747 953,749 949,746 951,749 948,752 945,753 942,755 940,752 940,756 939,760 933,767 929,770 926,770 925,766 927,763 928,759 928,755 927,759 925,763 925,760 923,763 922,768 920,766 920,760 920,757 923,756 920,755 918,757 918,761 917,765 914,768 910,767 910,762 913,759 911,756 914,753 910,754 911,759 908,761 906,765 903,763 905,761 907,758 908,754 905,759 902,762 903,758 905,753 905,748 905,743 905,747 903,751 899,750 899,753 896,757 893,760 890,761 889,754 889,750 890,746 890,741 893,739 894,735 895,732 894,728 897,726 897,723 898,720 899,717 900,713 901,707 901,704 900,698 898,693 897,689 897,684 896,681 892,680 895,678 893,676 890,671 890,666 886,663 891,663 887,660 883,658 883,653 885,650 882,647 883,642 884,639 882,643 880,648 880,652 880,656 875,655 871,653 869,649 864,641 866,638 869,641 872,643 874,645 879,643 881,640 881,637 877,635 872,631 875,628 872,629 873,626 869,627 870,622 873,620 868,621 865,620 862,619 860,614 857,616 853,615 856,624 852,617 852,623 849,619 847,615 850,611 847,612 847,609 849,605 851,602 849,604 850,598 848,601 848,606 844,613 840,610 843,607 842,600 838,596 835,592 838,597 839,601 838,608 836,602 832,598 831,595 826,592 823,583 823,579 822,583 825,590 821,584 818,579 815,575 815,570 812,565 813,561 815,558 812,556 813,552 810,553 812,549 809,541 807,537 807,534 810,529 806,534 805,530 803,525 798,519 795,517 796,512 794,515 790,518 786,518 788,521 788,524 784,526 780,520 781,523 778,523 775,520 773,518 770,510 767,506 767,501 768,498 766,496 766,492 770,490 766,490 767,486 764,487 765,492 757,492 759,494 765,497 767,501 765,505 761,505 763,511 761,515 762,519 763,522 761,527 762,524 766,528 767,532 765,536 763,538 761,542 760,538 760,534 760,538 758,542 756,545 755,550 753,552 749,551 750,547 748,550 747,546 749,543 753,540 748,545 747,540 745,543 742,537 742,533 746,527 743,530 740,535 741,541 741,546 742,549 739,551 734,550 735,554 732,556 730,552 731,544 732,541 731,537 733,533 732,536 731,541 731,545 730,542 729,538 729,535 728,541 730,546 728,550 726,555 725,548 722,552 721,556 718,552 715,548 715,545 714,540 714,544 714,547 710,547 712,550 713,555 715,559 708,557 707,553 707,558 705,561 701,556 702,547 702,542 701,547 700,541 701,538 699,541 698,545 697,550 697,553 699,556 698,559 696,561 696,557 695,554 696,551 695,547 695,552 694,557 691,559 691,556 689,559 688,553 688,557 688,560 686,559 685,553 683,549 685,542 685,539 681,537 677,534 676,530 677,536 682,538 684,542 679,544 677,550 672,555 668,557 660,559 656,561 651,561 646,564 641,569 640,572 639,575 639,578 643,588 640,589 644,590 644,594 641,595 636,600 635,604 637,602 636,605 634,607 631,609 627,611 626,614 623,617 619,615 615,612 618,616 621,618 613,623 603,626 593,629 596,627 596,622 592,621 587,625 584,627 581,632 580,635 583,635 585,632 590,629 588,632 596,629 588,633 582,636 572,645 569,649 567,652 565,656 561,661 557,666 554,669 551,670 554,669 547,676 535,684 529,688 525,693 520,699 517,699 516,702 511,706 505,710 499,712 491,717 488,720 485,724 483,727 485,730 486,726 487,731 486,736 485,740 481,742 477,744 470,747 467,749 463,748 460,747 455,748 451,747 449,750 446,759 441,765 438,765 437,759 437,764 434,770 434,766 429,763 426,765 420,767 416,771 414,777 411,782 410,785 409,792 410,805 413,809 413,814 413,818 411,821 408,823 411,822 412,829 415,837 414,841 417,850 415,844 412,840 411,844 410,841 411,848 416,849 419,853 418,857 417,860 415,873 413,881 410,887 407,891 402,899 400,908 398,914 400,920 396,924 399,922 402,929 401,936 402,959 399,958 394,958 399,959 392,959 388,958 383,960 381,963 381,967 380,970 376,976 372,980 371,983 370,987 372,990 375,993 381,993 384,992 388,998 383,995 378,994 373,994 368,995 364,997 361,998 353,1000 347,1004 345,1007 344,1012 344,1015 343,1021 341,1025 332,1030 325,1033 320,1035 316,1033 305,1025 293,1009 290,1006 293,1004 290,1005 287,999 286,995 286,998 283,992 282,986 281,975 279,970 281,973 283,979 283,975 284,979 283,985 287,986 285,984 285,980 284,976 283,972 281,970 279,965 279,969 277,965 279,962 273,951 269,942 268,940 266,931 262,923 260,918 254,909 250,904 248,902 251,903 248,901 245,899 242,893 240,889 237,884 232,873 235,869 231,870 229,863 227,852 226,849 226,843 224,836 220,829 219,824 218,821 215,812 217,814 216,811 213,810 212,805 209,804 207,801 211,800 207,801 205,798 203,795 200,792 202,790 200,783 196,781 200,781 196,779 199,777 195,777 194,774 198,772 194,773 193,770 191,767 190,764 186,760 185,754 182,747 180,742 182,738 179,734 179,729 179,725 179,722 177,717 176,714 175,711 176,708 174,705 174,701 170,691 171,687 168,682 167,679 171,681 168,678 166,673 166,670 170,673 168,669 165,665 164,662 167,660 168,662 169,659 166,657 169,655 171,653 168,650 166,654 163,657 163,653 163,650 164,644 169,643 170,646 169,643 166,642 163,641 161,636 165,634 161,633 159,627 158,623 158,619 160,614 161,610 162,605 164,602 166,598 166,595 166,592 167,589 166,586 164,584 162,580 163,577 159,579 160,575 157,578 161,574 158,572 155,569 160,564 155,566 162,560 166,558 173,554 167,556 163,557 156,556 153,556 155,550 157,548 161,545 157,546 154,548 154,540 157,537 161,539 163,536 167,537 163,535 155,534 151,536 148,533 145,535 141,535 144,534 146,536 146,542 143,544 139,545 137,547 141,548 141,551 138,548 135,552 140,553 143,556 146,558 143,565 139,570 139,574 135,576 128,580 121,583 117,585 113,587 106,590 102,591 96,592 93,591 86,588 83,586 79,584 70,576 63,567 61,564 55,559 50,554 47,552 41,546 34,537 32,534 33,529 36,527 36,530 40,529 40,533 44,534 50,532 51,528 55,532 58,530 59,527 61,529 64,527 67,525 73,525 79,516 81,512 83,509 86,506 84,503 81,506 81,510 78,510 76,508 73,510 62,513 58,517 54,517 45,514 41,514 35,510 29,507 22,502 20,500 19,496 17,493 14,492 16,489 14,485 18,483 22,480 25,478 28,476 24,477 20,479 15,482 12,485 6,486 9,484 7,479 5,475 5,480 2,481 3,478 2,474 2,477 -2,478 -4,477 -10,477 -12,478 -12,474 -13,477 -16,475 -17,472 -16,469 -22,469 -24,461 -22,458 -25,457 -26,454 -27,451 -28,446 -25,443 -28,443 -31,441 -35,440 -46,440 -45,436 -44,431 -43,427 -49,420 -49,417 -51,414 -53,411 -56,411 -61,412 -65,416 -61,415 -56,413 -53,416 -50,418 -56,416 -59,416 -62,417 -73,418 -80,421 -86,419 -92,420 -95,422 -104,422 -110,422 -113,424 -112,427 -115,427 -116,424 -121,425 -123,423 -127,423 -132,421 -133,418 -136,418 -133,420 -137,421 -144,419 -150,420 -153,423 -153,427 -156,426 -159,426 -165,424 -169,426 -177,424 -186,424 -189,426 -192,428 -195,430 -193,427 -197,426 -201,427 -200,430 -203,430 -203,-128ZM959,1174 956,1170 951,1167 940,1156 936,1153 933,1150 931,1147 927,1139 925,1136 924,1132 924,1126 922,1121 930,1118 933,1119 936,1119 941,1120 945,1122 947,1126 952,1130 959,1131 963,1133 967,1133 971,1133 977,1130 982,1131 986,1132 989,1134 1000,1131 1006,1137 1014,1144 1016,1147 1017,1152 1017,1155 1020,1156 1023,1157 1026,1159 1026,1167 1023,1168 1027,1171 1033,1172 1036,1174 959,1174ZM773,527 775,529 774,532 774,538 772,542 769,545 769,541 767,544 767,540 769,534 769,531 768,525 765,523 766,517 769,519 771,523 773,527ZM862,1039 863,1042 859,1042 858,1037 862,1039ZM1031,1041 1030,1044 1027,1045 1026,1041 1026,1037 1026,1031 1029,1034 1032,1035 1031,1038 1031,1041ZM865,1036 863,1032 865,1030 866,1036 865,1036ZM1026,940 1027,944 1025,940 1023,938 1020,938 1022,935 1025,939 1026,940ZM1026,907 1027,910 1027,917 1024,918 1024,915 1025,911 1026,907ZM1035,907 1036,913 1035,916 1033,914 1030,911 1031,908 1035,907ZM1037,901 1034,903 1033,900 1032,896 1035,900 1037,901ZM1019,887 1017,890 1016,887 1020,885 1019,887ZM1033,880 1032,884 1029,889 1028,884 1027,879 1028,876 1031,878 1031,881 1033,880ZM904,752 903,757 901,760 898,761 895,766 894,761 898,758 902,752 904,752ZM1003,745 1002,752 999,749 998,745 1001,742 1004,743 1003,745ZM880,638 879,642 875,643 872,639 869,636 872,633 875,636 880,638ZM811,554 813,559 813,562 809,564 809,560 808,556 810,553 811,554ZM1019,910 1017,905 1019,909 1019,910ZM879,1071 878,1077 876,1080 874,1077 873,1074 871,1072 869,1068 872,1065 875,1063 878,1069 879,1071ZM833,942 834,946 832,948 831,951 828,950 826,946 826,942 831,938 833,942ZM849,855 849,863 845,863 846,866 843,868 846,870 847,875 847,878 847,882 845,885 842,885 845,888 843,891 842,895 839,897 839,900 839,904 839,910 837,912 838,917 835,914 834,910 833,906 833,902 835,895 837,892 840,893 840,890 838,887 838,879 840,877 839,872 841,867 843,860 843,857 842,853 844,849 846,846 849,845 849,849 848,854 849,855ZM470,1069 471,1072 469,1080 467,1083 463,1091 452,1099 448,1100 445,1102 437,1103 434,1105 431,1107 427,1108 423,1108 419,1107 414,1105 410,1101 408,1097 407,1094 406,1090 402,1078 402,1071 400,1066 399,1051 397,1034 397,1030 399,1026 399,1029 398,1034 398,1037 401,1037 401,1033 400,1029 403,1019 405,1016 405,1012 404,1007 408,1002 410,997 411,993 409,990 413,987 409,983 415,985 417,988 421,986 428,988 423,985 419,985 417,983 413,981 410,981 405,980 404,977 411,975 414,977 418,982 422,983 418,980 415,977 411,976 415,975 421,982 432,991 434,995 437,998 438,1001 438,1004 442,1007 445,1010 447,1014 448,1017 448,1020 451,1021 454,1025 456,1033 458,1038 461,1040 462,1043 465,1047 462,1046 465,1050 467,1052 467,1056 470,1058 471,1061 470,1069Z", "borders": "M714,540 714,544 713,548 713,552 716,558M6,477 5,480 4,484M332,21 335,24M339,21 339,27 339,30 343,39 344,44 346,48 349,57 352,59 362,61 364,63 370,68 372,70 372,74 370,76 364,80 363,83 366,91 365,101 367,105 370,108M335,24 339,21M959,282 965,282 966,286 969,289 969,293 966,294 961,302 962,306 968,303 973,303 982,308 986,306 990,308 994,312M801,326 804,328 808,328 809,331 813,329 818,327 822,325 824,328 827,326 833,326 837,324 839,321 835,318 837,315 840,313 844,311 855,307 854,304 857,300 858,297 863,294 869,294 872,293 877,293 881,291 886,286 890,284 893,281 891,278 895,274 899,273 902,269 905,271 907,273 915,276 922,278 928,280 932,279 933,274 940,273 941,268 945,269 948,268 954,267 955,271 958,272 962,272 960,275 956,276 956,284 959,282M801,326 801,323 794,320 789,317 786,318 783,321 779,321 770,318 765,318 762,317M278,8 275,2 270,-0 268,-5 270,-8 270,-13 271,-18 270,-19M298,15 294,12 291,10 290,6 289,4M289,4 286,6 284,7M284,7 283,7M283,7 281,8M281,8 280,8M280,8 278,8M708,346 704,349 703,353 706,355 707,361 713,362 715,365 719,366 723,364 727,366 730,366 732,369 740,370 749,368 752,365 755,364 759,363 766,367 770,367 780,367 786,366 790,367 793,364 797,366 803,366 808,364 811,363 815,364 816,361 814,356 815,349 814,341 804,341 800,338 799,335 801,331 799,327 801,326M698,316 703,318 706,320M695,319 698,316M694,319 695,319M683,322 691,321 694,319M706,320 707,325 705,333 703,338 704,343 708,346M682,322 683,322M682,326 682,322M833,572 835,570 834,564 833,555 834,549 833,546M825,564 827,568 829,568M823,566 825,564M822,566 823,566M823,579 819,575 820,570 822,566 822,566M830,568 833,572M829,568 830,568M234,-52 240,-55 243,-59 239,-63 235,-66 233,-70 236,-75 233,-78 234,-85 231,-87 230,-97 232,-101 232,-105 229,-107M230,-51 228,-55 228,-55M228,-55 224,-52M224,-52 223,-53M223,-53 220,-52 218,-49M234,-52 230,-51M218,-49 216,-49M216,-49 220,-46 222,-43M221,-58 221,-58M221,-58 221,-58M226,-59 221,-58M234,-52 230,-56 226,-59M414,220 418,221 425,225M413,221 414,220M426,224 431,227 433,230 440,233 441,235M425,225 426,224M3,-119 1,-115 2,-108 3,-104 6,-99 11,-95 12,-92 11,-87 8,-83 4,-81 2,-75 -6,-65 -7,-60 -6,-55 -7,-50M125,-29 122,-30 120,-36 117,-40 116,-45 117,-51 118,-55 118,-60 119,-63 119,-66 120,-73 122,-78 120,-82 119,-83M52,-67 47,-61 48,-54 48,-50 45,-47 42,-47M180,-62 176,-59M190,-52 193,-55 195,-60 194,-61M214,-60 214,-60M214,-60 213,-59M218,-59 215,-60M215,-60 214,-60M176,-59 176,-60M176,-60 172,-56 166,-53 162,-52 158,-43 152,-42M213,-59 212,-59M212,-59 210,-57 198,-53 196,-52M221,-58 219,-59M219,-59 218,-59M42,-47 38,-49 33,-56 30,-57M30,-57 31,-54M31,-54 28,-56M28,-56 28,-53M25,-54 23,-54M23,-54 21,-51 18,-49 14,-49 12,-47M28,-53 25,-54M25,-54 25,-54M194,-51 192,-53M192,-53 190,-52M196,-52 195,-52M195,-52 194,-51M1,-39 -3,-43 -7,-46 -7,-50M12,-47 10,-47M10,-47 9,-43M9,-43 7,-43M7,-43 1,-39M152,-42 149,-43M149,-43 144,-41 130,-29 125,-29M-57,-56 -61,-58M-50,-58 -53,-56M-53,-56 -54,-57M-54,-57 -57,-56M-25,-50 -28,-53 -31,-57 -34,-59 -35,-59M-35,-59 -43,-58 -44,-57M-44,-57 -49,-58M-49,-58 -50,-58M-15,-52 -17,-54M-17,-54 -21,-52 -25,-50M-11,-52 -12,-53M-12,-53 -15,-52M-7,-50 -9,-52M-9,-52 -11,-52M461,226 467,229M458,230 461,226M454,228 458,230M451,238 453,234 453,230 454,228M469,228 471,229M467,229 469,228M472,229 474,230M471,229 472,229M476,229 477,233 480,236 479,240 480,241M474,230 476,229M441,235 444,242M451,238 451,238M447,243 450,240 451,238M482,240 485,241 487,243M480,241 482,240M446,242 447,243M444,242 446,242M487,243 493,246 496,249M487,243 487,243M497,249 503,256M496,249 497,249M505,255 507,256M503,256 505,255M507,256 511,259M507,256 507,256M514,257 517,260 517,263M511,259 514,257M520,263 522,266 523,270 526,275 530,276M517,263 520,263M541,270 542,271M535,273 538,272 541,270M542,271 544,272M542,271 542,271M545,272 547,274M544,272 545,272M534,273 535,273M530,276 532,273 534,273M547,274 547,277 550,281 549,284 555,288 558,292 559,292M547,274 547,274M559,292 563,294 565,297 570,299M559,292 559,292M578,296 582,298 580,301 579,303 579,308 581,309M574,300 576,297 578,296M572,299 574,300M570,299 572,299M600,307 601,312 606,315 607,319 609,321 609,325M597,311 600,307M582,309 585,310M581,309 582,309M591,309 592,310M589,310 591,309M594,309 597,311M592,310 594,309M587,309 589,310M585,310 587,309M615,314 616,317 620,321 622,323M613,320 613,317 615,314M633,316 635,319 636,320M631,317 633,316M629,316 631,317M625,324 627,322 629,317 629,316M639,320 642,322M636,320 639,320M612,325 613,320M644,322 648,326 650,327M642,322 644,322M622,322 625,324M622,323 622,322M672,324 677,325M668,328 672,324M679,324 682,326M677,325 679,324M611,324 612,325M609,325 611,324M656,326 657,328M654,327 656,326M662,326 664,328M657,328 662,326M652,327 654,327M650,327 652,327M666,327 668,328M664,328 666,327M416,269 414,265 420,258 419,254 423,250 425,247 429,244 431,242 433,240 436,237 437,234M993,325 995,320 993,317 994,313 994,312M992,324 993,325M987,355 986,351 979,342 978,336 983,331 985,329 991,324 992,324M972,345 975,346 978,349 984,355M971,346 972,345M969,345 971,346M966,347 969,345M963,347 966,347M935,365 939,362 942,359 945,357 950,351 954,349 963,347M986,355 987,355M984,355 986,355M933,365 935,365M924,372 929,370 932,366 933,365M923,371 924,372M900,445 902,441 904,438 906,431 901,427 903,418 907,415 909,413 914,407 915,399 920,394 918,390 917,387 917,384 917,381 919,376 923,371M899,445 900,445M885,477 888,471 891,459 894,455 896,450 899,446 899,445M859,468 863,473 864,473M856,508 860,503 860,497 861,491 862,483 860,475 858,471 859,468M870,471 875,474M866,472 870,471M866,472 866,472M864,473 866,472M877,473 881,474 885,477M875,474 877,473M853,506 856,508M851,516 853,512 852,508 853,506M851,515 851,516M852,536 853,531 851,526 851,523 850,519 851,515M852,536 852,536M852,538 852,536M849,537 852,538M846,545 847,541 848,538 849,537M837,539 842,543 843,546M836,541 837,539M836,541 836,541M833,546 836,541M845,544 846,545M843,546 845,544M1056,613 1061,615M1047,627 1050,625 1051,618 1052,615 1056,613M1019,624 1020,626M1017,631 1017,627 1019,624M1044,624 1047,627M1035,629 1038,627 1042,626 1044,624M1021,625 1024,628 1025,630M1020,626 1021,625M1034,628 1035,629M1030,629 1034,628M1029,629 1030,629M1025,630 1029,629M1017,631 1017,631M1010,643 1009,639 1012,636 1017,631M1009,643 1010,643M1008,669 1008,659 1005,656 1008,652 1011,649 1011,646 1009,643M1008,669 1008,669M1006,669 1008,669M1005,669 1006,669M1000,672 1005,669M995,669 998,672M1001,680 998,677 995,669M999,672 1000,672M998,672 999,672M1007,687 1006,684 1004,681 1003,677M1003,677 1001,680M1035,730 1032,724 1027,722 1020,714 1018,710 1017,707 1009,700 1006,695 1007,691 1007,687 1007,687M1007,687 1007,687M1034,730 1035,730M1040,750 1038,746 1036,741 1034,737 1032,734 1035,732 1034,730M1043,756 1046,753 1048,747 1046,745 1045,743M1045,743 1044,747 1040,750M1041,756 1043,756M1037,758 1039,756 1041,756M1036,758 1037,758M1035,784 1035,770 1036,766 1037,761 1036,758M1033,782 1035,784M1030,786 1030,783 1033,782M1027,785 1030,786M1024,788 1027,785M1023,787 1024,788M1040,821 1037,819 1033,812 1031,809 1027,805 1025,802 1024,798 1024,793 1023,789 1023,787M1067,895 1064,884 1065,880 1060,877 1058,872 1056,868 1054,864 1054,859 1057,857 1057,854 1057,850 1056,845 1056,840 1054,835 1051,832 1049,829 1047,826 1043,823 1041,821M1041,821 1040,821M1053,936 1058,931 1059,928 1063,921 1065,917 1066,913 1071,909 1072,906 1070,903 1068,899 1069,895 1069,895M1051,936 1053,936M1049,941 1050,937 1051,936M1048,941 1049,941M1042,957 1044,951 1042,947 1044,943 1048,941M1002,300 1004,302M997,309 998,306 1001,300 1002,300M1006,301 1008,306 1010,307M1004,302 1006,301M1012,306 1015,309 1017,312 1021,315 1021,320 1023,324 1024,327 1024,331 1026,334 1027,338 1028,339M1010,307 1012,306M997,309 997,309M994,312 997,309M1031,332 1034,334M1028,339 1031,332M1035,333 1037,336M1034,334 1035,333M1039,335 1040,344 1040,352 1040,355 1041,359 1042,362 1042,366 1042,369 1043,373 1041,376 1041,382 1039,385 1039,387M1037,336 1039,335M1040,387 1041,390 1038,393M1039,387 1040,387M1038,393 1038,391M1038,391 1036,397 1037,397M1037,397 1040,401 1038,404M1037,397 1037,397M1038,404 1035,402M1035,402 1029,412 1027,413M1027,413 1022,411M1022,411 1020,415 1021,419 1018,423 1015,426 1013,426M1013,426 1011,424M1011,424 1009,430 1007,437 1009,439 1008,440M1008,440 1006,440M1006,440 1001,443 1001,449 1001,455M1004,455 1006,457 1007,461 1007,466 1001,473 1004,475 1004,477M1001,455 1004,455M1046,466 1039,473 1039,479 1044,480 1046,486 1044,488 1044,491M1037,468 1041,467 1046,466M1032,466 1037,468M1028,467 1032,466M1023,467 1028,467M1004,477 1009,473 1013,470 1023,467M1046,490 1047,494 1046,496M1044,491 1046,490M1047,496 1046,500 1051,502M1046,496 1047,496M1051,502 1054,504M1051,502 1051,502M1058,506 1062,503M1055,504 1057,505M1054,504 1055,504M1057,505 1058,506M1057,505 1057,505M1065,510 1063,516 1063,522 1063,527 1060,530 1056,538 1058,541 1062,541M833,546 832,540 831,524 830,519 829,517 828,513 826,511 825,502 826,498 824,492 822,486 822,482 820,484 819,481 816,484 811,481 812,490 807,493 805,498 807,505 804,508 801,509 797,508 795,501 793,498 792,506 789,496 787,491 784,486 784,482 787,480 787,475 789,472 792,467 797,468 800,467 801,463 804,466 805,462 807,464 810,461 811,458 816,457 817,452 821,442 821,438 826,440 830,439 824,431 819,429 815,427 804,428 801,429 796,429 788,426 774,429 770,428 758,428 750,426 743,423 740,423 739,420 740,416 740,410 738,403 740,399 737,395 736,391 734,388 732,390 731,393 730,398 726,397 720,394 716,391 714,385 713,382 710,380 709,383 711,385 708,386 705,386 700,386 700,382 698,379 694,376 691,373 689,379 694,379 695,383 689,386 685,390 683,393 680,400 682,405 686,404 692,409 694,413 696,415 701,417 703,415 706,417 707,421 711,423 709,425 706,427 699,427 694,427 692,432 689,439 686,437 682,437 681,442 679,447 681,451 692,457 694,459 699,460 703,460 701,465 702,470 702,474 698,477 697,479 696,485 702,491 701,497 704,500 711,501 707,505 706,509 708,513 710,516 710,523 712,528 713,534 714,538 714,540M-73,-97 -66,-95 -63,-92 -60,-91 -57,-88 -54,-87 -49,-86 -46,-83 -50,-76 -50,-69 -51,-64 -49,-61 -51,-58 -50,-58M221,-40 222,-43M219,-42 221,-40M211,-38 217,-42 219,-42M208,-38 211,-38M205,-34 207,-38 208,-38M191,-38 198,-37 202,-35 205,-34M187,-37 191,-38M185,-37 187,-37M182,-37 185,-37M181,-37 182,-37M179,-37 181,-37M176,-37 179,-37M169,-35 176,-37M168,-36 169,-35M162,-35 168,-36M159,-35 162,-35M150,-32 155,-35 159,-35M149,-32 150,-32M127,-16 128,-20 131,-21 135,-24 138,-26 141,-28 143,-31 149,-32M123,-19 127,-16M103,60 104,56 109,52 111,47 118,44 119,39 122,36 120,29 122,25 122,22 121,18 118,16 118,11 116,6 113,2 110,1 107,-1 109,-5 112,-7 115,-9 118,-13 120,-16 122,-19 123,-19M102,60 103,60M100,83 104,81 105,76 105,72 106,69 102,66 100,63 102,60M67,81 79,85 85,85M70,94 66,93 64,87 63,84 67,81M98,82 100,83M95,85 98,82M90,85 95,85M85,85 90,85M71,116 78,111 75,105 73,102 74,98 71,94M71,94 70,94M70,115 71,116M68,118 70,115M67,118 68,118M62,120 67,118M60,119 62,120M57,120 60,119M56,120 57,120M55,120 56,120M54,120 55,120M33,178 37,175 41,168 44,166 42,158 43,152 42,147 43,142 46,141 48,137 47,134 50,129 50,124 52,120 54,120M5,171 9,173M-3,178 2,176 4,171 5,171M18,171 23,173 27,179M16,173 18,171M11,173 17,175M9,173 11,173M17,175 18,173M18,173 16,173M32,178 33,178M27,179 32,178M-4,178 -3,178M-11,183 -5,179 -4,178M-14,182 -11,183M-12,188 -14,185 -14,182M-9,190 -9,187M-9,187 -12,188M-10,190 -9,190M-22,195 -13,193 -10,190M-34,191 -31,194M-100,261 -61,249 -58,247 -56,244 -60,240 -57,233 -57,226 -59,221 -55,206 -49,204 -45,200 -44,196 -39,192 -34,191M-29,194 -26,195M-31,194 -29,194M-24,195 -22,195M-26,195 -24,195M247,150 249,153 247,158M247,158 246,158M246,158 243,159 243,160M241,160 239,160M239,160 238,161M243,160 242,160M242,160 241,160M238,161 237,161M237,161 235,162M235,162 234,162M234,162 233,163M233,163 231,163M231,163 230,166 229,166M229,166 227,166M227,166 222,171 220,175 222,179 224,185 221,191 221,196 222,199M224,199 223,203 218,206 217,208M222,199 224,199M217,208 215,207M215,207 212,211 210,215 206,219 205,222 201,226 201,226M201,226 200,226M200,226 200,227M200,227 200,227M200,227 200,231 202,234 195,241 188,242 182,246 177,261 167,280 148,291 144,295 142,303 141,307 135,311 132,315 131,322 121,325 118,326M96,332 92,330 90,326 86,320 83,319M83,319 79,320 71,327 68,337 65,340 63,343 53,351 51,357 50,366 51,369 56,371 60,374 62,374M118,326 115,325M115,325 109,326 99,331 96,332M70,374 73,376 73,382 73,388 70,393 70,397 72,401 75,404 76,407 80,409M62,374 70,374M88,407 90,419 93,424 97,428 99,436 104,446 101,447 100,450 101,454 104,455 102,458M80,409 84,409 88,407M93,463 89,462 86,458 85,455M85,455 82,456 78,458 72,460 70,464 60,465M102,458 100,458M100,458 96,460 93,463M28,462 27,459 25,459M25,459 25,472M33,462 31,459M31,459 28,462M40,462 36,460M36,460 33,462M60,465 57,464 53,461 43,461M43,461 40,462M12,473 12,472M12,472 10,474M25,472 15,472M15,472 12,473M10,474 9,473M9,473 9,475M9,475 8,475M8,475 6,477M370,108 373,110 376,112 377,112M371,150 365,145 364,142 363,138M363,138 360,140 354,141 354,147 355,152 355,155M380,143 377,145 376,148 375,149M375,149 374,149M374,149 371,150M363,168 362,173 364,177M365,177 367,179 363,183 365,186 364,191 366,192M364,177 365,177M367,192 368,192M366,192 367,192M386,201 387,203M388,202 391,205 392,206M387,203 388,202M398,204 402,205 404,208M392,206 398,204M377,112 387,112 387,117 386,122 392,132 394,134 391,138 388,142 384,140 381,143 380,143M355,155 361,162 364,164 363,168M368,192 376,185 381,190 381,194 383,197 386,201M404,208 407,209 409,212 410,212M412,212 415,214 413,216M410,212 412,212M413,216 413,216M413,216 414,219 413,221M231,-42 228,-43 226,-44M226,-44 222,-43M254,-30 251,-36 244,-40 241,-42M241,-42 235,-41 233,-38M233,-38 231,-42M231,-42 231,-42M270,-19 266,-27 262,-30 257,-32M257,-32 254,-30M307,37 298,15M307,37 332,21M332,21 331,21M331,21 327,23M327,23 323,22M304,18 299,15M299,15 298,15M298,15 298,15M311,20 306,17M306,17 304,18M319,22 314,20M314,20 311,20M323,22 322,22M322,22 319,22M719,328 719,331 716,335M739,311 731,315 727,319 723,325 719,328M757,310 755,307 753,306M753,306 751,308M751,308 748,307M748,307 744,308M744,308 743,308M743,308 742,309M742,309 741,309M741,309 739,311M760,309 759,309M759,309 757,310M762,317 766,313 763,311 761,309M761,309 760,309M226,130 225,135 226,138 226,144 228,145M221,134 224,133 226,130M214,131 216,133M218,132 221,134M216,133 218,132M232,145 234,146M228,145 232,145M238,145 242,147 247,150M234,146 238,145M711,340 712,346 708,346M715,335 716,335M711,340 711,339M711,339 712,336 715,335M682,326 683,329 682,334 679,340 678,344 678,350 677,354 681,359 683,364 684,368 681,377 678,382 674,379 670,379 667,380 664,382 660,380 656,381 652,382 649,381 646,379 645,374 640,378 635,380 627,376 622,374 617,374 611,372 604,375 600,372 600,366 597,364 591,367 588,368 583,368 582,364 577,364 574,360 570,358 564,357 565,354 563,347 552,344 550,342 546,339 543,342 537,342 537,345 528,341 522,341 521,344 518,346 516,343 513,342 509,342 504,340 500,340 499,334 497,332 490,333 486,331 475,324 471,326 466,324 462,321 457,318 454,314 451,315 448,311 446,306 441,305 437,303 433,300 430,298 426,295 423,299 421,296 417,294 412,291 408,288 408,285 410,283 411,277 415,276 416,270 416,269M437,234 441,235M249,60 246,58 245,57M245,57 238,57 226,55 217,51 213,51 207,54 202,55 201,60 198,65 196,69 201,70 203,74 200,78 201,82 205,82 211,82 212,87 205,90 202,93 203,97 208,101 207,110 203,112 203,116 207,119 209,122 214,124 215,129 214,131M307,37 306,40 302,45 297,45 296,49 293,52 289,53 286,51 280,55 276,56 273,55 270,57 264,62 258,62 249,60", "labels": [["India", 366, 534], ["Nepal", 539, 309], ["Bhutan", 759, 339], ["Bangladesh", 746, 464], ["Sri Lanka", 431, 1051], ["China", 695, 99]]}};

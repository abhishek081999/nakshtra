/* The 27 nakshatras in sky order, then Abhijit. "slug" must match the file name in notes/.
   core = the "Core Energy in One Line" sequence from each note. */
globalThis.LORDS = ["Ketu","Venus","Sun","Moon","Mars","Rahu","Jupiter","Saturn","Mercury"];
globalThis.SIGNS = [
  ["Aries","मेष"],["Taurus","वृषभ"],["Gemini","मिथुन"],["Cancer","कर्क"],["Leo","सिंह"],["Virgo","कन्या"],
  ["Libra","तुला"],["Scorpio","वृश्चिक"],["Sagittarius","धनु"],["Capricorn","मकर"],["Aquarius","कुम्भ"],["Pisces","मीन"]
];
globalThis.NAK = [
  ["ashwini","Ashwini","अश्विनी","Ashwini Kumaras","Horse's head","Speed|Initiation|Healing"],
  ["bharani","Bharani","भरणी","Yama","Yoni (womb)","Hold|Desire|Struggle|Transform|Liberate"],
  ["krittika","Krittika","कृत्तिका","Agni and Kartikeya","Axe, razor or knife","Burn|Purify|Transform"],
  ["rohini","Rohini","रोहिणी","Brahma","Ox-cart","Grow|Nurture|Create|Release"],
  ["mrigashira","Mrigashira","मृगशिरा","Soma (Moon)","Deer's head","Seek|Wander|Get cut|Turn inward"],
  ["ardra","Ardra","आर्द्रा","Rudra","Teardrop, diamond","Storm|Tears|Dissolution|Amrit"],
  ["punarvasu","Punarvasu","पुनर्वसु","Aditi","Bow and quiver","Darkness|Return|Restart|Light"],
  ["pushya","Pushya","पुष्य","Brihaspati","Cow's udder","Nourish|Sustain|Stabilise|Spiritualise"],
  ["ashlesha","Ashlesha","आश्लेषा","The Nagas","Coiled serpent","Coiled|Disturbed|Strikes|Heals"],
  ["magha","Magha","मघा","The Pitris","Sickle or throne","Inherit|Rule|Serve|Renounce"],
  ["purva-phalguni","Purva Phalguni","पूर्वा फाल्गुनी","Bhaga","Front legs of a bed","Rest|Enjoy|Create|Release"],
  ["uttara-phalguni","Uttara Phalguni","उत्तरा फाल्गुनी","Aryaman","Complete bed","Promise|Duty|Rest"],
  ["hasta","Hasta","हस्त","Savita","Hand","Thought|Hand|Creation"],
  ["chitra","Chitra","चित्रा","Tvashta","Diamond","Imagine|Form|Finish|Shine"],
  ["swati","Swati","स्वाति","Vayu","Branches in the wind","Wander|Get rejected|Refine in solitude|Balance|Become the pearl"],
  ["vishakha","Vishakha","विशाखा","Indra and Agni","Bow and arrow","Desire|Struggle|Break|Purify|Fruit"],
  ["anuradha","Anuradha","अनुराधा","Mitra","Staff, lotus","Struggle|Guidance|Balance|Authority"],
  ["jyeshtha","Jyeshtha","ज्येष्ठा","Indra","Earring (kundal)","Responsibility|Power|Fall|Rise higher"],
  ["mula","Mula","मूल","Nirriti","Tied bunch of roots","Uproot|Face the darkness|Clear the karma|Rebuild from the ground"],
  ["purva-ashadha","Purva Ashadha","पूर्वाषाढ़ा","Apah (Varuni)","Fan","Resolve|Unstoppable flow|Suppress|Burst|Purify|Rebirth"],
  ["uttara-ashadha","Uttara Ashadha","उत्तराषाढ़ा","Vishvadevas","Elephant tusk","Resolve|Discipline|Duty|Slow climb|Unstoppable, lasting victory"],
  ["shravana","Shravana","श्रवण","Vishnu","Ear, three footprints","Hear|Absorb|Understand|Serve|Heal"],
  ["dhanishtha","Dhanishtha","धनिष्ठा","Ashta Vasus","Drum","Rhythm|Magnetism|Wealth|Duty|Loneliness|Legacy"],
  ["shatabhisha","Shatabhisha","शतभिषा","Varuna","Empty circle, 100 holes","Illusion|Truth exposed|Break|Self-heal|Rise"],
  ["purva-bhadrapada","Purva Bhadrapada","पूर्वा भाद्रपदा","Aja Ekapada","Two-faced man, front of the bier","Illusion|Fire|Fall|Crush the ego|Stand on one foot|Dance"],
  ["uttara-bhadrapada","Uttara Bhadrapada","उत्तरा भाद्रपदा","Ahir Budhnya","Back legs of the bier","Depth|Holding|Silence|Delayed rise|Release"],
  ["revati","Revati","रेवती","Pushan","Fish","Guide|Carry|Complete|Let go|Cross over"]
].map(([slug,name,hi,deity,symbol,core],i)=>({slug,name,hi,deity,symbol,core:core.split("|"),i,lord:LORDS[i%9],tone:LORDS[i%9]}));
// Abhijit lies inside Capricorn across two of the 27, so it stays out of the equal division.
globalThis.ABHIJIT = {slug:"abhijit",name:"Abhijit",hi:"अभिजित",deity:"Vishnu",symbol:"One bright star",i:27,tone:"Abhijit",
  core:["Challenge","Instant decision","Fight","Complete victory"],from:16600,to:16853.334,
  facts:[["Position","6°40'00\" to 10°53'20\" Capricorn"],["Deity","Vishnu"],["Star","One, very bright"],["Muhurta","11:48 am to 12:36 pm"],["Lies between","Uttara Ashadha and Shravana"]]};
// Balancing planet and tree of each nakshatra, in sky order, from the two guide notes.
[["Saturn","Kuchila or Peepal"],["Jupiter","Amla"],["Moon","Gular"],["Ketu","Jamun"],["Saturn","Khair"],["Venus","Shisham"],["Saturn","Bamboo"],
 ["Moon (also Sun)","Peepal"],["Jupiter","Nag Kesar"],["Venus","Banyan"],["Saturn","Palash"],["Mercury","Pakar"],["Jupiter","Reetha"],["Ketu","Bel"],
 ["Jupiter","Arjun"],["Ketu","Ashoka"],["Sun","Bakul (Maulsari)"],["Moon","Bel"],["Jupiter","Sal"],["Venus (also Saturn)","Ashoka"],["Saturn","Jackfruit"],
 ["Moon","Tulsi"],["Jupiter","Shami"],["Sun","Kadamba"],["Moon","Mango"],["Jupiter and Saturn","Neem"],["Mars","Mahua"]].forEach(([b,t],i)=>Object.assign(NAK[i],{balance:b,tree:t}));
// Fragrance of each nakshatra, in sky order, from notes/fragrances.md.
["Camphor, fresh medicinal plants","Soil and sunlight","Fire and ghee","Sweet nectar flowers","Green grass","Wet soil after rain","Tulsi","Ghee and food grains","Musk",
 "Old wood and dhoop","Rose attar","Sandalwood","Soap or reetha","Bel patra","Breeze after rain","Champa, strong flowers","Saffron","Dhoop and metal",
 "Bitter roots, neem","Sea breeze","Dry wood","Tulsi","Drum wood","Medicinal plants","Smoke","Neem","Ghee and flowers"].forEach((f,i)=>NAK[i].scent=f);
ABHIJIT.balance="Sun and Jupiter";
// Notes that cover every nakshatra. Add another by copying an entry and putting its file in notes/.
globalThis.GUIDES = [
  {slug:"balancing-planets",name:"Balancing planets",hi:"संतुलन ग्रह",i:28,tone:"Balance",guide:true,text:"Which planet steadies each nakshatra, with which quality, and at what age.",
   core:["Energy tips over","The planet calls","You realise","Lifestyle changes","Energy settles"],facts:[["Covers","All 27 nakshatras and Abhijit"],["Look from","The nakshatra itself"],["Acts through","Kendra, trikona, aspect or dasha"]]},
  {slug:"nakshatra-trees",name:"Nakshatra trees",hi:"नक्षत्र वृक्ष",i:29,tone:"Trees",guide:true,text:"The tree of each nakshatra, its body part and disease, and how to plant or cut it.",
   core:["Choose the tree","Plant in silence","Care for 40 days","Roots hold","Results ripen"],facts:[["Covers","Trees of nakshatras, planets and signs"],["Plant in","Shukla Paksha"],["Care for","40 days"]]},
  {slug:"navtara",name:"Navtara",hi:"नवतारा",i:30,tone:"Navtara",guide:true,text:"The nine taras from your birth star: which planets help you, and which three bring trouble.",
   core:["Birth star","Count nine","Three rounds","Find 3, 5 and 7","Decide with care"],facts:[["Count from","The Moon's nakshatra"],["Difficult taras","3rd, 5th and 7th"],["Best used for","Transit and mundane"],["Shows","The nature of an event, not the event"]]},
  {slug:"fragrances",name:"Fragrances",hi:"नक्षत्र सुगंध",i:31,tone:"Scent",guide:true,text:"The scent of each nakshatra, what it heals, and how to choose pure dhoop and ghee.",
   core:["Find your prominent star","Choose its scent","Check it is pure","Keep it near","Watch the change"],facts:[["Covers","All 27 nakshatras"],["Prefer","Real dhoop over agarbatti"],["Start with","The janma nakshatra"]]}
];
globalThis.ALL = [...NAK.slice(0,21),ABHIJIT,...NAK.slice(21)];

/* Line drawings of each symbol, 64x64, stroked in currentColor. */
globalThis.ICONS = [
 `<path d="M46 56V40c0-14-6-25-17-29l-2-6-4 7c-5 3-8 8-10 13L6 36c-1 4 2 7 6 6l9-4c3 0 5 0 7-1-1 7-7 10-7 19"/><path d="M34 14c9 6 19 17 19 34M23 21v1"/>`,
 `<path d="M7 10h50L32 57Z"/><path d="M32 17c7 7 7 16 0 24-7-8-7-17 0-24Z"/>`,
 `<path d="M16 58 41 9l5 2-25 49Z"/><path d="M38 15c-9-1-17 3-22 9 1 6 3 11 7 14 2-2 3-3 5-3.500M43.500 16c6 3 10 9 11 17-7 4-14 3-21 0"/>`,
 `<circle cx="24" cy="43" r="13"/><path d="M24 30v26M11 43h26M15 34l18 18M33 34 15 52M5 27h41v7M8 27c0-22 34-22 34 0M46 30l13-9M57 17l4 9"/>`,
 `<path d="M23 31c-1 9 3 21 9 28 6-7 10-19 9-28-4-6-14-6-18 0Z"/><path d="M23 31C14 31 8 27 5 20c8-1 16 3 21 8M41 31c9 0 15-4 18-11-8-1-16 3-21 8M28 38v1M36 38v1M30 53h4"/><path d="M32 5v.1M23 15v.1M41 15v.1" stroke-width="5"/>`,
 `<path d="M32 5c9 15 19 24 19 35a19 19 0 0 1-38 0C13 29 23 20 32 5Z"/><path d="M21 41a11 11 0 0 0 10 11"/>`,
 `<path d="M12 26h20l-3 32H15ZM13 35h18"/><path d="M17 26V8M22 26V4M27 26V8M14 12l3-4 3 4M19 8l3-4 3 4M24 12l3-4 3 4"/><path d="M42 4c18 14 18 42 0 56M42 4v56"/>`,
 `<path d="M5 12h54M9 12c0 18 8 26 23 26s23-8 23-26"/><path d="M15 32v11a3 3 0 0 0 6 0v-7M26 38v11a3 3 0 0 0 6 0V38M37 38v9a3 3 0 0 0 6 0V36M48 30v9"/><path d="M29 57v2M18 52v2M40 55v2"/>`,
 `<path d="M22 40c-9 1-15 5-15 9 0 5 11 9 25 9s25-4 25-9-9-9-21-9"/><path d="M18 50c3 2 8 3 14 3 11 0 18-3 18-8 0-6-10-8-15-13-4-5 2-8 2-14M28 19c-1 7-8 9-7 17 1 6 8 9 14 10"/><path d="M32 4c8 0 12 6 10 11-1 4-5 5-10 5s-9-1-10-5C20 10 24 4 32 4ZM28 11v1M36 11v1"/>`,
 `<path d="M17 36V15c0-5 8-4 15-11 7 7 15 6 15 11v21M9 36h46v9H9ZM14 45v14M50 45v14M9 36V25M55 36V25M5 25h8M51 25h8"/><circle cx="32" cy="20" r="5"/>`,
 `<path d="M11 8v50M53 8v50M8 8h6M50 8h6M8 58h6M50 58h6M11 26h42M11 40h42"/><path d="m11 40 14-14M22 40l14-14M33 40l14-14M44 40l9-9M11 26l14 14M25 26l14 14M39 26l14 14"/>`,
 `<path d="M20 20h39L44 41H5ZM5 36v21M44 36v21M59 15v22M20 15v5"/><path d="m13 41 15-21M21 41l15-21M29 41l15-21M37 41l15-21M15 27h39M10 34h39"/>`,
 `<path d="M19 35V17a4 4 0 0 1 8 0v13V9a4 4 0 0 1 8 0v21-18a4 4 0 0 1 8 0v20-11a4 4 0 0 1 8 0v20c0 12-7 19-17 19-8 0-13-4-17-11L9 37c-2-5 4-8 7-4l3 5"/><circle cx="34" cy="43" r="5"/>`,
 `<path d="M17 11h30l13 15-28 32L4 26ZM4 26h56M17 11l6 15 9 32 9-32 6-15M32 11l-9 15M32 11l9 15"/>`,
 `<path d="M8 59C16 40 27 27 54 9"/><path d="M22 37c-4-10 0-18 9-23 3 9 0 17-9 23ZM29 30c10-3 18 0 23 8-9 4-17 1-23-8ZM16 45c9-2 16 1 20 9-8 2-15-1-20-9Z"/><path d="M4 12h12c6 0 5-8 0-7M4 20h9"/>`,
 `<path d="M22 4c30 10 30 46 0 56"/><path d="M22 4 8 32l14 28M8 32h52M51 24l9 8-9 8"/>`,
 `<path d="M32 9c10 10 10 24 0 35-10-11-10-25 0-35Z"/><path d="M23 23c-5-4-10-5-14-5 0 14 8 24 23 26 15-2 23-12 23-26-4 0-9 1-14 5"/><path d="M10 31c-3 0-5 1-7 3 6 8 16 12 29 10 13 2 23-2 29-10-2-2-4-3-7-3M32 44v16"/>`,
 `<path d="M32 15V9c0-7 10-7 10 0"/><circle cx="32" cy="20" r="5"/><path d="M12 43c0-11 9-18 20-18s20 7 20 18ZM18 37h28"/><path d="M17 43v7M27 43v9M37 43v9M47 43v7"/><circle cx="17" cy="53" r="3"/><circle cx="27" cy="55" r="3"/><circle cx="37" cy="55" r="3"/><circle cx="47" cy="53" r="3"/>`,
 `<path d="M23 5v15M29 3v17M35 3v17M41 5v15M19 20h26v9H19ZM19 24.500h26"/><path d="M22 29c0 12-13 12-15 28M28 29c0 13-8 16-8 31M32 29v32M36 29c0 13 8 16 8 31M42 29c0 12 13 12 15 28M14 41l-7 1M50 41l7 1"/>`,
 `<path d="M32 58 5 26a42 42 0 0 1 54 0Z"/><path d="M32 58 14 20M32 58l-9-42M32 58V15M32 58l9-42M32 58l18-38M20 43c7-6 17-6 24 0"/>`,
 `<path d="M12 6c-5 30 12 51 46 52C40 48 31 32 31 6Z"/><path d="M11 15h21M12 23h21"/>`,
 `<path d="M17 28C14 14 22 4 34 4s20 9 17 22c-2 11-12 13-14 23-1 7-6 11-12 10s-8-7-6-11"/><path d="M26 27c-1-9 3-14 9-14s9 5 8 11c-1 7-9 7-10 15-1 4-4 5-7 3"/>`,
 `<ellipse cx="13" cy="32" rx="7" ry="15"/><path d="M13 17c12-7 26-7 38 0M13 47c12 7 26 7 38 0M51 17c4 0 7 7 7 15s-3 15-7 15-7-7-7-15 3-15 7-15Z"/><path d="m19 24 7 27 8-39 8 39 4-28"/>`,
 `<circle cx="32" cy="32" r="27" stroke-dasharray="0 5.655"/><circle cx="32" cy="32" r="21" stroke-dasharray="0 5.500"/><circle cx="32" cy="32" r="14"/>`,
 `<path d="M32 7c-10-1-17 5-16 14l-6 9 5 2v6c0 4 3 5 8 4v8l-9 8h36l-9-8v-8c5 1 8 0 8-4v-6l5-2-6-9c1-9-6-15-16-14Z"/><path d="M22 23h3M39 23h3M32 7v35"/>`,
 `<path d="M5 14h54M5 34h54M15 14v20M26 14v20M37 14v20M48 14v20"/><path d="M50 34v25M58 34v25" stroke-width="4.500"/><path d="M5 34v25M13 34v25" stroke-dasharray="1 6"/>`,
 `<path d="M5 32c10-18 31-19 43-3l12-12v30L48 35C36 51 15 50 5 32Z"/><path d="M15 29v1M24 21c4 7 4 15 0 22M33 28c2 3 2 6 0 9M40 29c1 2 1 4 0 6"/>`,
 `<path d="M32 3c2 19 8 27 27 29-19 2-25 10-27 29-2-19-8-27-27-29C24 30 30 22 32 3Z"/><path d="M32 23c1 6 3 8 9 9-6 1-8 3-9 9-1-6-3-8-9-9 6-1 8-3 9-9ZM12 12l4 4M52 12l-4 4M12 52l4-4M52 52l-4-4"/>`,
 `<path d="M32 6v50M18 58h28M10 16c8-3 14 3 22 0s14-3 22 0M12 16 4 38M12 16l8 22M52 16l-8 22M52 16l8 22"/><path d="M3 38h18c0 6-4 9-9 9s-9-3-9-9ZM43 38h18c0 6-4 9-9 9s-9-3-9-9Z"/><circle cx="32" cy="6" r="2.500"/>`,
 `<path d="M32 60V30M32 46l-10-9M32 40l9-8M20 60h24"/><path d="M20 42c-8 0-14-5-14-12 0-5 3-9 8-11C15 10 22 4 32 4s17 6 18 15c5 2 8 6 8 11 0 7-6 12-14 12"/><path d="M22 20c1-4 4-7 9-8"/>`,
 `<path d="M32.0 8.0L40.2 54.6L16.6 13.6L52.8 44.0L8.4 27.8L55.6 27.8L11.2 44.0L47.4 13.6L23.8 54.6Z" stroke-width="1.400"/><path d="M32.0 8.0h.1M47.4 13.6h.1M55.6 27.8h.1M52.8 44.0h.1M40.2 54.6h.1M23.8 54.6h.1M11.2 44.0h.1M8.4 27.8h.1M16.6 13.6h.1" stroke-width="8"/>`,
 `<path d="M25 25h14v5c9 3 14 9 14 16 0 9-9 13-21 13s-21-4-21-13c0-7 5-13 14-16ZM22 19h20v6H22Z"/><path d="M12 47c7-4 13 4 20 0s13-4 20 0"/><path d="M32 14c-5-4 5-6 0-11M23 14c-4-3 3-5 0-8M41 14c-4-3 3-5 0-8"/>`
];
globalThis.LIB = [...ALL,...GUIDES];

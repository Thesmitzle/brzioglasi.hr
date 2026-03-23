import React, { useState, useMemo, useEffect, useRef } from "react";

const RUKOPIS_FONTOVI = [
  { font:"'Caveat', cursive",       size:15, weight:700, spacing:0    },
  { font:"'Caveat', cursive",       size:17, weight:600, spacing:0.3  },
  { font:"'Patrick Hand', cursive", size:14, weight:400, spacing:0.2  },
  { font:"'Patrick Hand', cursive", size:15, weight:400, spacing:0    },
  { font:"'Kalam', cursive",        size:14, weight:700, spacing:0    },
  { font:"'Kalam', cursive",        size:16, weight:400, spacing:0.1  },
  { font:"'Indie Flower', cursive", size:15, weight:400, spacing:0.5  },
  { font:"'Indie Flower', cursive", size:14, weight:400, spacing:0.3  },
];
const rukopisStil = (id) => RUKOPIS_FONTOVI[Math.abs(id * 7 + id) % RUKOPIS_FONTOVI.length];


// ══════════════════════════════════════════════════════════════════
//  KONSTANTE
// ══════════════════════════════════════════════════════════════════
const KATEGORIJE = [
  { id:"sve",          label:"Sve kategorije",  emoji:"📋", pin:"#555555" },
  { id:"hitno",        label:"Hitno danas",     emoji:"🔥", pin:"#D32F2F" },
  { id:"prodajem",     label:"Prodajem",        emoji:"📦", pin:"#E65100" },
  { id:"poklanjam",    label:"Poklanjam",       emoji:"🎁", pin:"#00796B" },
  { id:"vozila",       label:"Vozila",          emoji:"🚗", pin:"#1565C0" },
  { id:"nudim",        label:"Nudim uslugu",    emoji:"🛠️", pin:"#2E7D32" },
  { id:"trazim",       label:"Tražim uslugu",   emoji:"🙋", pin:"#6A1B9A" },
  { id:"iznajmljujem", label:"Iznajmljivanje",  emoji:"🏠", pin:"#00695C" },
  { id:"posao",        label:"Posao",           emoji:"💼", pin:"#283593" },
  { id:"odjeca",       label:"Odjeća i obuća",  emoji:"👗", pin:"#AD1457" },
  { id:"namjestaj",    label:"Namještaj",       emoji:"🪑", pin:"#4E342E" },
  { id:"elektronika",  label:"Elektronika",     emoji:"📱", pin:"#00838F" },
  { id:"vrt",          label:"Vrt i alati",     emoji:"🌱", pin:"#558B2F" },
  { id:"zivotinje",    label:"Životinje",       emoji:"🐾", pin:"#F57F17" },
  { id:"knjige",       label:"Knjige i hobiji", emoji:"📚", pin:"#BF360C" },
  { id:"majstor",      label:"Tražim majstora", emoji:"🔧", pin:"#37474F" },
];

const TIPOVI_CIJENE = [
  { id:"fiksna",    label:"Fiksna cijena" },
  { id:"dogovor",   label:"Po dogovoru"   },
  { id:"besplatno", label:"Besplatno"     },
  { id:"sat",       label:"€ / sat"       },
  { id:"mj",        label:"€ / mj."       },
  { id:"noc",       label:"€ / noć"       },
];

// Post-it boje — autentične, s toplim tonovima kao pravi papir
const BOJE = [
  { bg:"#FADA3A", tape:"#D4B000", corner:"#B89800", tint:"rgba(255,220,0,0.12)",   shadow:"2px 3px 0 rgba(0,0,0,0.06), 4px 8px 18px rgba(180,130,0,0.3), 0 20px 40px rgba(0,0,0,0.12)"    },
  { bg:"#FF6B6B", tape:"#D94040", corner:"#B82020", tint:"rgba(200,40,40,0.1)",    shadow:"2px 3px 0 rgba(0,0,0,0.06), 4px 8px 18px rgba(180,40,40,0.3), 0 20px 40px rgba(0,0,0,0.12)"    },
  { bg:"#69DB7C", tape:"#38A348", corner:"#268A34", tint:"rgba(30,140,60,0.1)",    shadow:"2px 3px 0 rgba(0,0,0,0.06), 4px 8px 18px rgba(30,140,60,0.3), 0 20px 40px rgba(0,0,0,0.12)"     },
  { bg:"#4DABF7", tape:"#1878CC", corner:"#0A5EA8", tint:"rgba(10,80,180,0.1)",    shadow:"2px 3px 0 rgba(0,0,0,0.06), 4px 8px 18px rgba(10,80,180,0.28), 0 20px 40px rgba(0,0,0,0.12)"   },
  { bg:"#FFA94D", tape:"#D97000", corner:"#B85A00", tint:"rgba(180,80,0,0.1)",     shadow:"2px 3px 0 rgba(0,0,0,0.06), 4px 8px 18px rgba(180,80,0,0.3), 0 20px 40px rgba(0,0,0,0.12)"     },
  { bg:"#F783AC", tape:"#C4366A", corner:"#A81E52", tint:"rgba(160,30,80,0.1)",    shadow:"2px 3px 0 rgba(0,0,0,0.06), 4px 8px 18px rgba(160,30,80,0.28), 0 20px 40px rgba(0,0,0,0.12)"   },
  { bg:"#DA77F2", tape:"#9B30C8", corner:"#7E18A8", tint:"rgba(120,20,180,0.1)",   shadow:"2px 3px 0 rgba(0,0,0,0.06), 4px 8px 18px rgba(120,20,180,0.28), 0 20px 40px rgba(0,0,0,0.12)"  },
  { bg:"#38D9A9", tape:"#0A9C70", corner:"#007A56", tint:"rgba(0,120,80,0.1)",     shadow:"2px 3px 0 rgba(0,0,0,0.06), 4px 8px 18px rgba(0,120,80,0.28), 0 20px 40px rgba(0,0,0,0.12)"    },
];

// ══════════════════════════════════════════════════════════════════
//  MOCK PODACI
// ══════════════════════════════════════════════════════════════════
let nextId = 40;
const MOCK = [
  { id:1,  hitno:true,  uTraci:true,  naslov:"VW Golf 6, 1.6 TDI, 2011.",              opis:"180.000 km, redovno servisan. Servisna knjiga, 2 kljuca. Nove gume.",          telefon:"092 456 7890", email:"marko@email.com",     lokacija:"Sibenik",  kategorija:"vozila",       cijena:"5500",  tipCijene:"fiksna",    boja:3, rot: 2.1, datum:"danas",   pregledi:89,  slike:["https://picsum.photos/seed/car1/400/300"]      },
  { id:2,  hitno:true,  uTraci:true,  naslov:"Zimska jakna North Face, vel. XL",        opis:"Kupljena prosle zime, nosila svega 3 puta. Crna, odlicno stanje.",              telefon:"091 789 0123", email:"",                    lokacija:"Knin",     kategorija:"odjeca",       cijena:"40",    tipCijene:"fiksna",    boja:6, rot:-2.2, datum:"danas",   pregledi:61,  slike:["https://picsum.photos/seed/jacket1/400/300"]   },
  { id:3,  hitno:true,  uTraci:true,  naslov:"Stan 55m2, Knin centar — prodaja",        opis:"2 sobe, 1. kat, renoviran 2021. Centralno grijanje. Parkirno mjesto.",          telefon:"098 111 2222", email:"nekretnine@email.com",lokacija:"Knin",     kategorija:"iznajmljujem", cijena:"65000", tipCijene:"fiksna",    boja:0, rot:-1.4, datum:"danas",   pregledi:134, slike:["https://picsum.photos/seed/flat1/400/300"]     },
  { id:4,  hitno:true,  uTraci:true,  naslov:"MacBook Pro 14 M2, 2023.",                opis:"Idealno stanje, koristio samo 4 mj. Dolazi s punjacem i torbom.",               telefon:"095 333 4444", email:"",                    lokacija:"Split",    kategorija:"elektronika",  cijena:"1350",  tipCijene:"fiksna",    boja:3, rot: 1.8, datum:"jucer",   pregledi:211, slike:["https://picsum.photos/seed/mac1/400/300"]      },
  { id:5,  hitno:true,  uTraci:false, naslov:"Traktor IMT 539, 1988.",                  opis:"Potpuno ispravan, nedavno servisiran. Idealan za mali posjed ili vinograd.",    telefon:"099 555 6666", email:"",                    lokacija:"Drnis",    kategorija:"vozila",       cijena:"4200",  tipCijene:"fiksna",    boja:1, rot:-3.1, datum:"jucer",   pregledi:78,  slike:["https://picsum.photos/seed/tractor/400/300"]   },
  { id:6,  hitno:true,  uTraci:true,  naslov:"Bracni krevet 160x200 + madrac",          opis:"IKEA Malm, tamnosmedji. Madrac u odlicnom stanju. Razlog: preseljenje.",        telefon:"097 777 8888", email:"",                    lokacija:"Knin",     kategorija:"namjestaj",    cijena:"350",   tipCijene:"fiksna",    boja:4, rot: 2.4, datum:"2 dana",  pregledi:44,  slike:["https://picsum.photos/seed/bed1/400/300"]      },
  { id:7,  hitno:true,  uTraci:false, naslov:"Hitno trazim vozaca C kategorije",        opis:"Firma trazi vozaca za regionalne relacije. Stalna zaposlitev. Odmah poceti.",   telefon:"091 999 0000", email:"posao@firma.hr",      lokacija:"Sibenik",  kategorija:"posao",        cijena:"",      tipCijene:"dogovor",   boja:2, rot:-1.8, datum:"danas",   pregledi:166, slike:[]                                              },
  { id:8,  hitno:false, uTraci:true,  naslov:"Trek bicikl FX3, 21 brzina",              opis:"Gradski bicikl, malo vozen. Alu okvir, hidraulicne kocnice. Moze zamjena.",     telefon:"098 123 4567", email:"",                    lokacija:"Knin",     kategorija:"prodajem",     cijena:"150",   tipCijene:"fiksna",    boja:0, rot:-2.8, datum:"danas",   pregledi:47,  slike:["https://picsum.photos/seed/bike1/400/300"]     },
  { id:9,  hitno:false, uTraci:true,  naslov:"Instrukcije matematike i fizike",         opis:"Profesor s 10 god. iskustva. OS i SS. Online ili na adresi u Kninu.",           telefon:"091 234 5678", email:"prof@email.com",      lokacija:"Knin",     kategorija:"nudim",        cijena:"15",    tipCijene:"sat",       boja:1, rot: 1.2, datum:"danas",   pregledi:79,  slike:[]                                              },
  { id:10, hitno:false, uTraci:true,  naslov:"Trazim majstora — keramicar",             opis:"Kupaonica 8m2, materijal osiguran. Slobodan termin ovaj tjedan.",               telefon:"095 345 6789", email:"",                    lokacija:"Drnis",    kategorija:"majstor",      cijena:"",      tipCijene:"dogovor",   boja:2, rot:-3.1, datum:"jucer",   pregledi:92,  slike:[]                                              },
  { id:11, hitno:false, uTraci:true,  naslov:"Sofa trosjed s lezajem, siva",            opis:"Kupljena 2022., rijetko koristena. Tamnosiva tkanina. Dimenzije 210x95.",        telefon:"099 567 8901", email:"",                    lokacija:"Knin",     kategorija:"namjestaj",    cijena:"400",   tipCijene:"fiksna",    boja:4, rot:-1.1, datum:"2 dana",  pregledi:34,  slike:["https://picsum.photos/seed/sofa1/400/300"]     },
  { id:12, hitno:false, uTraci:true,  naslov:"Trazim posao — konobar",                  opis:"5 god. iskustva. Engleski i talijanski. Dostupan odmah. Imam preporuke.",        telefon:"098 678 9012", email:"",                    lokacija:"Vodice",   kategorija:"posao",        cijena:"",      tipCijene:"dogovor",   boja:5, rot: 0.9, datum:"2 dana",  pregledi:8,   slike:[]                                              },
  { id:13, hitno:false, uTraci:true,  naslov:"iPhone 14, 128GB, crni",                  opis:"Kupljen u listopadu 2023. Baterija 94%. Bez ogrebotina, originalna kutija.",    telefon:"095 890 1234", email:"",                    lokacija:"Skradin",  kategorija:"elektronika",  cijena:"580",   tipCijene:"fiksna",    boja:7, rot: 1.7, datum:"3 dana",  pregledi:127, slike:["https://picsum.photos/seed/iphone1/400/300"]   },
  { id:14, hitno:false, uTraci:false, naslov:"Poklanjam sadnice rajcice i paprike",     opis:"Previše sadnica. Volovski rog i babura. Dođite u Knin po dogovoru.",            telefon:"092 901 2345", email:"",                    lokacija:"Knin",     kategorija:"poklanjam",    cijena:"",      tipCijene:"besplatno", boja:0, rot:-2.9, datum:"4 dana",  pregledi:17,  slike:["https://picsum.photos/seed/tomato/400/300"]    },
  { id:15, hitno:false, uTraci:true,  naslov:"Iznajmljujem garsonijeru — centar",       opis:"35m2, renovirana, namjestena. Centralno grijanje, internet. Slobodna odmah.",   telefon:"099 012 3456", email:"najam@email.com",     lokacija:"Knin",     kategorija:"iznajmljujem", cijena:"300",   tipCijene:"mj",        boja:1, rot: 1.4, datum:"tjedan",  pregledi:55,  slike:["https://picsum.photos/seed/apt1/400/300"]      },
  { id:16, hitno:false, uTraci:false, naslov:"Ciscenje i uredenje vrta",                opis:"Iskusni vrtlar. Kosnja, obrezivanje, sadnja. Cijene po dogovoru. Okolica Knina.",telefon:"091 111 2233", email:"",                   lokacija:"Knin",     kategorija:"nudim",        cijena:"",      tipCijene:"dogovor",   boja:2, rot:-1.5, datum:"2 dana",  pregledi:23,  slike:[]                                              },
  { id:17, hitno:false, uTraci:true,  naslov:"Samsung TV 55 inča, 4K QLED",             opis:"Samsung 2022. god. Odlicno stanje, kutija sacuvana. Razlog: kupili veci.",      telefon:"098 444 5555", email:"",                    lokacija:"Sibenik",  kategorija:"elektronika",  cijena:"550",   tipCijene:"fiksna",    boja:5, rot: 2.8, datum:"3 dana",  pregledi:88,  slike:["https://picsum.photos/seed/tv1/400/300"]       },
  { id:18, hitno:false, uTraci:false, naslov:"Ordinacija trazi medicinsku sestru",      opis:"Privatna ordinacija u Kninu prima medicinsku sestru. Puno radno vrijeme.",      telefon:"022 123 456",  email:"dr@ordinacija.hr",    lokacija:"Knin",     kategorija:"posao",        cijena:"",      tipCijene:"dogovor",   boja:3, rot:-2.1, datum:"jucer",   pregledi:192, slike:[]                                              },
  { id:19, hitno:false, uTraci:true,  naslov:"Skuter Piaggio Liberty 125cc, 2019.",     opis:"8.500 km. Servisiran, registriran do 03/2026. Jedno vlasnistvo, odlicno stanje.",telefon:"091 666 7777", email:"",                   lokacija:"Drnis",    kategorija:"vozila",       cijena:"1200",  tipCijene:"fiksna",    boja:6, rot: 1.1, datum:"4 dana",  pregledi:63,  slike:["https://picsum.photos/seed/scooter/400/300"]   },
  { id:20, hitno:false, uTraci:false, naslov:"Engleski tecaj za djecu 7–12 god.",       opis:"Iskusna profesorica. Mala grupa max 5 polaznika. Pocinjemo u rujnu.",            telefon:"095 888 9999", email:"engleski@email.com",  lokacija:"Knin",     kategorija:"nudim",        cijena:"8",     tipCijene:"sat",       boja:7, rot:-1.7, datum:"tjedan",  pregledi:41,  slike:[]                                              },
  { id:21, hitno:false, uTraci:true,  naslov:"Kauč ugaona garnitura, siva",             opis:"Moderan ugaoni kauč, 290x200. Tkanina, dobro stanje. Moguc transport.",         telefon:"099 000 1111", email:"",                    lokacija:"Sinj",     kategorija:"namjestaj",    cijena:"650",   tipCijene:"fiksna",    boja:0, rot: 3.3, datum:"5 dana",  pregledi:29,  slike:["https://picsum.photos/seed/couch1/400/300"]    },
  { id:22, hitno:false, uTraci:false, naslov:"Posudba prikolice — vikend ili tjedan",   opis:"Prikolica nosivost 750kg. Tjedan 80 EUR. Javljajte se.",                         telefon:"092 222 3333", email:"",                    lokacija:"Knin",     kategorija:"nudim",        cijena:"80",    tipCijene:"fiksna",    boja:1, rot:-0.8, datum:"5 dana",  pregledi:15,  slike:[]                                              },
  { id:23, hitno:false, uTraci:true,  naslov:"Labrador stene, 3 mjeseca",               opis:"Cistokrvni labrador, zuta boja. Cijepljen, cipiran. Roditelji poznati.",          telefon:"091 444 5555", email:"psi@email.com",       lokacija:"Drnis",    kategorija:"zivotinje",    cijena:"250",   tipCijene:"fiksna",    boja:2, rot: 1.9, datum:"6 dana",  pregledi:308, slike:["https://picsum.photos/seed/dog1/400/300"]      },
  { id:24, hitno:false, uTraci:false, naslov:"Trazim cistacicu 2x tjedno",              opis:"Stan 70m2, Knin. Placa 10 EUR/h. Trazimo pouzdanu osobu s preporukama.",         telefon:"098 666 7777", email:"",                    lokacija:"Knin",     kategorija:"trazim",       cijena:"10",    tipCijene:"sat",       boja:3, rot:-2.5, datum:"6 dana",  pregledi:22,  slike:[]                                              },
  { id:25, hitno:false, uTraci:true,  naslov:"Kuhinjski set — talijanska kuhinja",      opis:"Moderan kuhinjski namjestaj s ugradenim el. stedanjakom i haubom. 300x250.",    telefon:"095 888 0000", email:"",                    lokacija:"Sibenik",  kategorija:"namjestaj",    cijena:"1800",  tipCijene:"fiksna",    boja:4, rot: 0.7, datum:"tjedan",  pregledi:74,  slike:["https://picsum.photos/seed/kitchen/400/300"]   },
  { id:26, hitno:false, uTraci:false, naslov:"Planinarska oprema — komplet",             opis:"Planinarke vel.43, ruksak 65L, stapovi. Sve Salomon, malo korišteno.",           telefon:"091 000 1234", email:"",                    lokacija:"Knin",     kategorija:"prodajem",     cijena:"220",   tipCijene:"fiksna",    boja:5, rot:-1.2, datum:"8 dana",  pregledi:36,  slike:["https://picsum.photos/seed/hiking/400/300"]    },
  { id:27, hitno:false, uTraci:true,  naslov:"Nissan Micra 1.2, 2015. god.",             opis:"62.000 km. Servisna knjiga, novi kocioni diskovi. Jedno vlasnistvo.",            telefon:"092 345 6789", email:"",                    lokacija:"Knin",     kategorija:"vozila",       cijena:"5800",  tipCijene:"fiksna",    boja:6, rot: 2.2, datum:"8 dana",  pregledi:91,  slike:["https://picsum.photos/seed/car2/400/300"]      },
  { id:28, hitno:false, uTraci:false, naslov:"Poklanjam knjige — 50+ komada",           opis:"Razna literatura: romani, strucne, enciklopedije. Slobodno dodite pogledati.",   telefon:"099 876 5432", email:"",                    lokacija:"Knin",     kategorija:"knjige",       cijena:"",      tipCijene:"besplatno", boja:7, rot:-3.3, datum:"9 dana",  pregledi:11,  slike:[]                                              },
  { id:29, hitno:false, uTraci:true,  naslov:"Studio apartman Sibenik — sezonski najam",opis:"28m2, renoviran 2023. 200m od mora. Dostupan od lipnja do rujna.",               telefon:"091 543 2109", email:"sobe@email.com",      lokacija:"Sibenik",  kategorija:"iznajmljujem", cijena:"55",    tipCijene:"noc",       boja:0, rot: 1.6, datum:"10 dana", pregledi:245, slike:["https://picsum.photos/seed/studio/400/300"]    },
  { id:30, hitno:false, uTraci:false, naslov:"Popravak mobitela i tableta",              opis:"Brza i kvalitetna servis. Zamjena ekrana, baterija, punjaca. Jamstvo 6 mj.",     telefon:"095 111 2222", email:"servis@email.com",    lokacija:"Knin",     kategorija:"nudim",        cijena:"",      tipCijene:"dogovor",   boja:1, rot:-1.9, datum:"10 dana", pregledi:58,  slike:[]                                              },
];

// ══════════════════════════════════════════════════════════════════
//  HELPERS
// ══════════════════════════════════════════════════════════════════
function generirajToken() {
  const znakovi = "ABCDEFGHJKMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789";
  return Array.from({length: 12}, () => znakovi[Math.floor(Math.random() * znakovi.length)]).join("");
}

function maskiraj(tel) {
  const t = tel.replace(/\s/g, "");
  return t.length < 6 ? tel : t.slice(0,3) + " *** " + t.slice(-3);
}
function valTel(t) {
  return /^(\+385|00385|0)[0-9]{8,9}$/.test(t.replace(/[\s\-]/g, ""));
}
function katInfo(id) {
  return KATEGORIJE.find(k => k.id === id) || KATEGORIJE[2];
}
function formatCijena(cijena, tip) {
  if (tip === "besplatno") return "🎁 Besplatno";
  if (tip === "dogovor" || !cijena) return "Po dogovoru";
  const n = Number(cijena).toLocaleString("hr-HR");
  if (tip === "sat") return `${n} €/sat`;
  if (tip === "mj")  return `${n} €/mj.`;
  if (tip === "noc") return `${n} €/noć`;
  return `${n} €`;
}
function dijeli(platforma, oglas) {
  const pageUrl = window.location.href;
  const tekst   = `${oglas.naslov} — ${oglas.lokacija} | Brzi Oglasi`;
  const url     = encodeURIComponent(pageUrl);
  const txt     = encodeURIComponent(tekst);

  if (platforma === "facebook") {
    window.open(`https://www.facebook.com/sharer/sharer.php?u=${url}&quote=${txt}`, "_blank", "width=600,height=400");
  } else if (platforma === "whatsapp") {
    window.open(`https://wa.me/?text=${encodeURIComponent(tekst + "\n" + pageUrl)}`, "_blank");
  } else if (platforma === "viber") {
    window.open(`viber://forward?text=${encodeURIComponent(tekst + " " + pageUrl)}`);
  } else if (platforma === "copy") {
    navigator.clipboard.writeText(pageUrl).then(() => {
      const el = document.getElementById("copy-toast");
      if (el) { el.style.opacity = "1"; setTimeout(() => { el.style.opacity = "0"; }, 2000); }
    });
  }
}

// ══════════════════════════════════════════════════════════════════
//  SHARE MENU KOMPONENTA
// ══════════════════════════════════════════════════════════════════
function ShareGumb({ oglas, stopProp = false }) {
  const [open, setOpen] = useState(false);

  const opcije = [
    { id:"facebook", label:"Facebook",    emoji:"📘", boja:"#1877F2" },
    { id:"whatsapp", label:"WhatsApp",    emoji:"💬", boja:"#25D366" },
    { id:"viber",    label:"Viber",       emoji:"📳", boja:"#7360F2" },
    { id:"copy",     label:"Kopiraj link",emoji:"🔗", boja:"#555"    },
  ];

  const klik = (e, platforma) => {
    if (stopProp) e.stopPropagation();
    dijeli(platforma, oglas);
    setOpen(false);
  };

  return (
    <div style={{ position:"relative" }}>
      {/* Toast za kopirani link */}
      <div id="copy-toast" style={{
        position:"fixed", bottom:24, left:"50%", transform:"translateX(-50%)",
        background:"#1a1a1a", color:"#fff", padding:"10px 20px",
        borderRadius:8, fontSize:13, fontFamily:"'Lora', serif",
        opacity:0, transition:"opacity 0.25s", zIndex:9999,
        pointerEvents:"none", whiteSpace:"nowrap",
      }}>
        ✅ Link kopiran u međuspremnik!
      </div>

      <button
        onClick={e => { if (stopProp) e.stopPropagation(); setOpen(!open); }}
        style={{
          width:"100%", padding:"7px 0", borderRadius:6,
          border:"1px solid rgba(0,0,0,0.15)",
          background: open ? "rgba(0,0,0,0.06)" : "rgba(255,255,255,0.5)",
          cursor:"pointer", fontSize:13, fontWeight:600,
          color:"rgba(0,0,0,0.55)", fontFamily:"'Lora', serif",
          display:"flex", alignItems:"center", justifyContent:"center", gap:6,
          transition:"background 0.15s",
        }}
        onMouseEnter={e => { if (!open) e.currentTarget.style.background = "rgba(0,0,0,0.04)"; }}
        onMouseLeave={e => { if (!open) e.currentTarget.style.background = "rgba(255,255,255,0.5)"; }}
      >
        <span style={{ fontSize:14 }}>↗</span> Podijeli
      </button>

      {open && (
        <div style={{
          position:"absolute", bottom:"calc(100% + 8px)", left:"50%",
          transform:"translateX(-50%)",
          background:"#fff", borderRadius:10,
          border:"1px solid #e0e0e0",
          boxShadow:"0 8px 28px rgba(0,0,0,0.14)",
          padding:"6px", zIndex:100,
          display:"flex", flexDirection:"column", gap:2,
          minWidth:160,
        }}>
          {/* Trokutić */}
          <div style={{
            position:"absolute", bottom:-7, left:"50%",
            transform:"translateX(-50%)",
            width:0, height:0,
            borderLeft:"7px solid transparent",
            borderRight:"7px solid transparent",
            borderTop:"7px solid #e0e0e0",
          }}/>
          <div style={{
            position:"absolute", bottom:-6, left:"50%",
            transform:"translateX(-50%)",
            width:0, height:0,
            borderLeft:"6px solid transparent",
            borderRight:"6px solid transparent",
            borderTop:"6px solid #fff",
          }}/>

          {opcije.map(op => (
            <button
              key={op.id}
              onClick={e => klik(e, op.id)}
              style={{
                display:"flex", alignItems:"center", gap:10,
                padding:"9px 14px", borderRadius:7,
                border:"none", background:"transparent",
                cursor:"pointer", textAlign:"left",
                fontFamily:"'Lora', serif", fontSize:13,
                color:"#333", transition:"background 0.12s",
              }}
              onMouseEnter={e => e.currentTarget.style.background = "#f5f5f5"}
              onMouseLeave={e => e.currentTarget.style.background = "transparent"}
            >
              <span style={{ fontSize:16, width:20, textAlign:"center" }}>{op.emoji}</span>
              <span style={{ fontWeight:600, color: op.boja }}>{op.label}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

// ══════════════════════════════════════════════════════════════════
//  PIN
// ══════════════════════════════════════════════════════════════════
function Pin({ boja }) {
  // Realistični thumbtack — ravna glava s metalnim iglom
  const svijetla = boja + "dd";
  const tamna    = boja + "99";
  return (
    <div style={{ position:"absolute", top:-22, left:"50%", transform:"translateX(-50%)", zIndex:5, pointerEvents:"none", filter:"drop-shadow(0 3px 5px rgba(0,0,0,0.45))" }}>
      <svg width="22" height="38" viewBox="0 0 22 38" fill="none" xmlns="http://www.w3.org/2000/svg">
        {/* Sjena iglice */}
        <ellipse cx="11" cy="37" rx="3" ry="1.2" fill="rgba(0,0,0,0.25)"/>
        {/* Iglica — tanka metalna šipka */}
        <line x1="11" y1="18" x2="11" y2="36" stroke="#8a8a8a" strokeWidth="1.5" strokeLinecap="round"/>
        <line x1="11" y1="18" x2="11" y2="36" stroke="rgba(255,255,255,0.35)" strokeWidth="0.5" strokeLinecap="round"/>
        {/* Tijelo thumbtacka — ovalni disk */}
        <ellipse cx="11" cy="11" rx="9" ry="9" fill={boja}/>
        {/* Gornji sjaj — daje 3D efekt */}
        <ellipse cx="8.5" cy="7.5" rx="4.5" ry="3.5" fill="rgba(255,255,255,0.35)"/>
        <ellipse cx="7.5" cy="6.5" rx="2" ry="1.5" fill="rgba(255,255,255,0.5)"/>
        {/* Rub diska — tamniji za dubinu */}
        <ellipse cx="11" cy="11" rx="9" ry="9" stroke={tamna} strokeWidth="1.2" fill="none"/>
        {/* Unutarnji prsten — daje metalički osjećaj */}
        <ellipse cx="11" cy="11" rx="5" ry="5" fill={tamna} opacity="0.3"/>
        <ellipse cx="11" cy="11" rx="3" ry="3" fill={tamna} opacity="0.35"/>
        {/* Centralni odsjaj */}
        <circle cx="9" cy="8.5" r="1.5" fill="rgba(255,255,255,0.6)"/>
      </svg>
    </div>
  );
}

// ══════════════════════════════════════════════════════════════════
//  KARTICA — realistični Post-it
// ══════════════════════════════════════════════════════════════════
function Kartica({ oglas, onClick, isMobile }) {
  const b      = BOJE[oglas.boja % BOJE.length];
  const kat    = katInfo(oglas.kategorija);
  const pinBoja = oglas.hitno ? "#D32F2F" : kat.pin;
  const [hover, setHover] = useState(false);
  const rot    = isMobile ? 0 : oglas.rot;
  const active = hover && !isMobile;

  const cornerSize = 22;

  return (
    // Vanjski wrapper — drži pin i animaciju, overflow visible za pin
    <div
      style={{
        position: "relative",
        transform: active
          ? "rotate(0deg) translateY(-10px) scale(1.04)"
          : `rotate(${rot}deg)`,
        transition: "all 0.28s cubic-bezier(.25,.8,.25,1)",
        zIndex: active ? 20 : 1,
        height: 200,
        height: 175,
      }}
    >

      {/* Post-it kartica */}
      <div
        onClick={() => onClick(oglas)}
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
        style={{
          position: "relative",
          // Papirna boja s blagim toplim premazom
          background: `radial-gradient(ellipse at 30% 20%, rgba(255,255,255,0.18) 0%, transparent 70%), ${b.bg}`,
          // Papirna tekstura — horizontalne linije kao na blok papiru
          backgroundImage: `
            radial-gradient(ellipse at 30% 20%, rgba(255,255,255,0.18) 0%, transparent 70%),
            repeating-linear-gradient(
              transparent, transparent 27px,
              rgba(0,0,0,0.055) 27px, rgba(0,0,0,0.055) 28px
            )`,
          backgroundPositionY: "0px, 40px",
          borderRadius: "2px",
          clipPath: `polygon(0 0, 100% 0, 100% calc(100% - ${cornerSize}px), calc(100% - ${cornerSize}px) 100%, 0 100%)`,
          padding: "22px 12px 12px",
          cursor: "pointer",
          // Sjena: kratka direktna + curl sjena na dnu + obojena ambijentalna
          boxShadow: active
            ? `1px 1px 0 rgba(0,0,0,0.04), 3px 3px 8px rgba(0,0,0,0.12), 0 14px 28px rgba(0,0,0,0.18), 0 28px 50px rgba(0,0,0,0.1)`
            : `2px 4px 3px rgba(0,0,0,0.07), 4px 10px 18px rgba(0,0,0,0.13), 6px 18px 28px rgba(0,0,0,0.08), 0 1px 0 rgba(255,255,255,0.55) inset`,
          transition: "all 0.28s cubic-bezier(.25,.8,.25,1)",
          userSelect: "none",
          height: "calc(100% - 20px)",
          overflow: "hidden",
        }}
      >
        {/* Ljepljivi rub — sjajni, tamni, s tankom linijom razdvajanja */}
        <div style={{
          position: "absolute", top: 0, left: 0, right: 0, height: 29,
          background: `linear-gradient(180deg,
            ${b.tape} 0%,
            ${b.tape} 55%,
            rgba(0,0,0,0.15) 55%,
            rgba(0,0,0,0.15) 58%,
            ${b.bg} 58%,
            ${b.bg} 100%)`,
          borderRadius: "2px 2px 0 0",
          pointerEvents: "none",
          // Sjaj na ljepljivom dijelu — malo glossy
          backgroundBlendMode: "normal",
        }}/>
        {/* Horizontalni sjaj na ljepljivom dijelu */}
        <div style={{
          position: "absolute", top: 2, left: 6, right: 6, height: 10,
          background: "linear-gradient(180deg, rgba(255,255,255,0.22) 0%, transparent 100%)",
          borderRadius: "1px",
          pointerEvents: "none",
        }}/>

        {/* Curl sjena — papir se odljepljuje od ploče */}
        <div style={{
          position: "absolute", bottom: -5, left: "5%", right: "10%",
          height: 12,
          background: "radial-gradient(ellipse at 45% 0%, rgba(0,0,0,0.22) 0%, transparent 65%)",
          pointerEvents: "none", zIndex: -1,
          filter: "blur(4px)",
          transform: "skewX(-2deg)",
        }}/>

        {/* Dog-ear — savijeni ugao */}
        <div style={{
          position: "absolute", bottom: 0, right: 0,
          width: 0, height: 0, borderStyle: "solid",
          borderWidth: `${cornerSize}px ${cornerSize}px 0 0`,
          borderColor: `transparent ${b.corner} transparent transparent`,
          transform: "rotate(180deg)", pointerEvents: "none", zIndex: 3,
        }}/>
        <div style={{
          position: "absolute", bottom: 1, right: 1,
          width: 0, height: 0, borderStyle: "solid",
          borderWidth: `${cornerSize-3}px ${cornerSize-3}px 0 0`,
          borderColor: `transparent rgba(0,0,0,0.2) transparent transparent`,
          transform: "rotate(180deg)", pointerEvents: "none", zIndex: 2,
        }}/>
        <div style={{
          position: "absolute", bottom: 2, right: 2,
          width: 0, height: 0, borderStyle: "solid",
          borderWidth: `${cornerSize-9}px ${cornerSize-9}px 0 0`,
          borderColor: `transparent rgba(255,255,255,0.22) transparent transparent`,
          transform: "rotate(180deg)", pointerEvents: "none", zIndex: 4,
        }}/>

      {/* Hitno badge */}
      {oglas.hitno && (
        <div style={{
          position: "absolute", top: 8, right: 8,
          background: "#e53935", color: "#fff",
          fontSize: 10, fontWeight: 800, padding: "3px 8px",
          borderRadius: 20, fontFamily: "'Lora', serif",
          letterSpacing: 0.5, animation: "pulse 1.8s ease-in-out infinite",
          zIndex: 4,
        }}>
          🔥 HITNO
        </div>
      )}

      {/* Poštanska marka — samo ako postoji slika */}
      {oglas.slike && oglas.slike[0] && (
        <div style={{ float:"right", marginLeft:6, marginBottom:4, width:50, height:50, border:"2px solid rgba(0,0,0,0.22)", borderRadius:3, overflow:"hidden", boxShadow:"2px 2px 6px rgba(0,0,0,0.2)", position:"relative", outline:"2px dotted rgba(0,0,0,0.14)", outlineOffset:"3px" }}>
          <img src={oglas.slike[0]} alt="" style={{ width:"100%", height:"100%", objectFit:"cover", display:"block" }}/>
          {oglas.slike.length > 1 && (
            <div style={{ position:"absolute", bottom:0, right:0, background:"rgba(0,0,0,0.6)", color:"#fff", fontSize:9, fontWeight:800, padding:"1px 4px" }}>+{oglas.slike.length - 1}</div>
          )}
        </div>
      )}

      {/* Naslov */}
      <h3 style={{ margin:"0 0 8px", fontSize: isMobile ? rukopisStil(oglas.id).size+2 : rukopisStil(oglas.id).size+4, fontWeight:rukopisStil(oglas.id).weight, color:"#1a3a6b", lineHeight:1.25, fontFamily:rukopisStil(oglas.id).font, letterSpacing:rukopisStil(oglas.id).spacing, paddingRight:4 }}>
        {oglas.naslov}
      </h3>

      {/* Cijena */}
      <div style={{
        display: "inline-flex", alignItems: "center",
        background: "rgba(26,58,107,0.1)",
        borderRadius: 5, padding: "4px 10px",
        marginBottom: 12,
        fontFamily: "'Caveat', cursive",
        fontWeight: 700, fontSize: 16, color: "#1a3a6b",
      }}>
        💰 {formatCijena(oglas.cijena, oglas.tipCijene)}
      </div>

      {/* Footer */}
      <div style={{ position:"absolute", bottom:8, left:12, right:12, borderTop: "1px solid rgba(0,0,0,0.1)", paddingTop: 6, display:"flex", justifyContent:"space-between", alignItems:"center" }}>
        <span style={{ fontSize: 11, color: "rgba(0,0,0,0.45)", fontFamily: "'Lora', serif" }}>
          📍 {oglas.lokacija}
        </span>
        <span style={{ fontSize: 10, color: "rgba(0,0,0,0.3)", fontFamily: "'Lora', serif", display:"flex", alignItems:"center", gap:5 }}>
          {oglas.pregledi > 0 && <span>👁 {oglas.pregledi}</span>}
          <span style={{ color: oglas.istice && (new Date(oglas.istice)-Date.now()<5*24*60*60*1000)?"#e53935":"rgba(0,0,0,0.3)" }}>
            {oglas.istice ? `${Math.max(0,Math.ceil((new Date(oglas.istice)-Date.now())/(24*60*60*1000)))}d` : oglas.datum}
          </span>
        </span>
      </div>

      {/* PRODANO overlay */}
      {oglas.prodano && (
        <div style={{
          position: "absolute", inset: 0,
          background: "rgba(255,255,255,0.75)",
          borderRadius: 2,
          display: "flex", alignItems: "center", justifyContent: "center",
          zIndex: 4,
        }}>
          <div style={{
            background: "#2e7d32", color: "#fff",
            fontSize: 18, fontWeight: 800,
            padding: "10px 22px", borderRadius: 8,
            fontFamily: "'Playfair Display', serif",
            letterSpacing: 1, transform: "rotate(-8deg)",
            boxShadow: "0 4px 14px rgba(46,125,50,0.4)",
            border: "3px solid #1b5e20",
          }}>
            ✅ PRODANO
          </div>
        </div>
      )}

        {/* Hover hint */}
        {active && !oglas.prodano && (
          <div style={{
            position: "absolute", bottom: 10, right: 28,
            fontSize: 11, color: "rgba(0,0,0,0.35)",
            fontFamily: "'Lora', serif", fontStyle: "italic",
          }}>
            klikni za detalje →
          </div>
        )}
      </div>
    </div>
  );
}

// ══════════════════════════════════════════════════════════════════
//  MODAL — POŠALJI UPIT
// ══════════════════════════════════════════════════════════════════
function PostaljiUpitModal({ oglas, onZatvori }) {
  const [forma, setForma] = useState({ ime:"", kontakt:"", poruka:"" });
  const [greske, setGreske] = useState({});
  const [pokusao, setPokusao] = useState(false);
  const [poslano, setPoslano] = useState(false);

  const set = (k) => (e) => {
    const novo = { ...forma, [k]: e.target.value };
    setForma(novo);
    if (pokusao) validiraj(novo);
  };

  const validiraj = (f = forma) => {
    const g = {};
    if (!f.ime.trim())     g.ime     = "Upišite vaše ime.";
    if (!f.kontakt.trim()) g.kontakt = "Upišite broj mobitela ili email.";
    if (!f.poruka.trim() || f.poruka.trim().length < 5) g.poruka = "Upišite poruku (najmanje 5 znakova).";
    setGreske(g);
    return Object.keys(g).length === 0;
  };

  const posalji = () => {
    setPokusao(true);
    if (!validiraj()) return;

    const predmet = encodeURIComponent(`Upit za oglas: ${oglas.naslov}`);
    const tijelo  = encodeURIComponent(
      `Pozdrav,\n\nZainteresiran/a sam za vaš oglas "${oglas.naslov}" (${oglas.lokacija}).\n\nPoruka:\n${forma.poruka}\n\nMoj kontakt: ${forma.ime}, ${forma.kontakt}\n\n--- Poslano putem Brzi Oglasi ---`
    );

    if (oglas.email) {
      // Direktno oglašivaču
      window.location.href = `mailto:${oglas.email}?subject=${predmet}&body=${tijelo}`;
    } else {
      // Fallback — WhatsApp ako postoji HR broj
      const tel = oglas.telefon.replace(/\s/g,"");
      const tekst = encodeURIComponent(
        `Pozdrav, zovem se ${forma.ime}.\n\nZainteresiran/a sam za vaš oglas *${oglas.naslov}* (${oglas.lokacija}).\n\n${forma.poruka}\n\nMoj kontakt: ${forma.kontakt}`
      );
      const jeHrMobitel = /^(091|092|095|098|099|097)/.test(tel);
      if (jeHrMobitel) {
        const hrBez = tel.startsWith("0") ? "385" + tel.slice(1) : tel;
        window.open(`https://wa.me/${hrBez}?text=${tekst}`, "_blank");
      } else {
        window.location.href = `mailto:info@brzioglasi.hr?subject=${predmet}&body=${tijelo}`;
      }
    }
    setPoslano(true);
  };

  const inp = (err) => ({ width:"100%", padding:"13px 16px", fontSize:16, border:`2px solid ${err?"#c0392b":"#d4c090"}`, borderRadius:8, background:"#fafafa", color:"#1a1a1a", outline:"none", fontFamily:"'Lora', serif", boxSizing:"border-box" });
  const Lbl = ({t,req}) => <label style={{ display:"block", fontSize:12, fontWeight:700, color:"#7a5c2a", marginBottom:7, fontFamily:"'Lora', serif", textTransform:"uppercase", letterSpacing:0.5 }}>{t} {req&&<span style={{color:"#c0392b"}}>*</span>}</label>;
  const Gre = ({t}) => t ? <div style={{ fontSize:13, color:"#c0392b", marginTop:5, fontFamily:"'Lora', serif" }}>⚠ {t}</div> : null;

  return (
    <div style={{ position:"fixed", inset:0, background:"rgba(44,31,14,0.65)", backdropFilter:"blur(4px)", zIndex:1000, display:"flex", alignItems:"flex-end", justifyContent:"center" }} onClick={onZatvori}>
      <div onClick={e=>e.stopPropagation()} style={{ background:"#ffffff", borderRadius:"16px 16px 0 0", padding:"24px 22px 36px", width:"100%", maxWidth:540, maxHeight:"90vh", overflowY:"auto", boxShadow:"0 -12px 50px rgba(0,0,0,0.3)", position:"relative" }}>
        <div style={{ width:44, height:5, background:"#d4c090", borderRadius:3, margin:"0 auto 20px" }}/>

        {poslano ? (
          <div style={{ textAlign:"center", padding:"20px 0 10px" }}>
            <div style={{ fontSize:56, marginBottom:16 }}>✉️</div>
            <h2 style={{ fontSize:24, color:"#2c1f0e", fontFamily:"'Playfair Display', serif", marginBottom:12 }}>Upit je spreman!</h2>
            <p style={{ fontSize:16, color:"#5a4530", fontFamily:"'Lora', serif", lineHeight:1.7, marginBottom:16 }}>
              Vaša poruka je pripremljena. Otvara se WhatsApp ili email klijent — pošaljite je oglašivaču.
            </p>
            <p style={{ fontSize:14, color:"#9a8060", fontFamily:"'Lora', serif", fontStyle:"italic", marginBottom:24 }}>
              Ne radi? Koristite gumb "Prikaži broj" i nazovite oglašivača direktno.
            </p>
            <button onClick={onZatvori} style={{ background:"#d4a843", color:"#fff", border:"none", borderRadius:8, padding:"12px 32px", fontSize:16, fontWeight:700, cursor:"pointer", fontFamily:"'Lora', serif" }}>Zatvori</button>
          </div>
        ) : (
          <>
            <div style={{ marginBottom:20 }}>
              <h2 style={{ fontSize:22, color:"#2c1f0e", fontFamily:"'Playfair Display', serif", margin:"0 0 4px" }}>✉️ Pošalji upit oglašivaču</h2>
              <p style={{ fontSize:14, color:"#9a7a3a", fontFamily:"'Lora', serif" }}>Za oglas: <strong>{oglas.naslov}</strong> — {oglas.lokacija}</p>
            </div>

            <div style={{ background:"#fff8ee", border:"1px solid #e8d5a0", borderRadius:8, padding:"10px 14px", marginBottom:20, fontSize:13, color:"#8a6a2a", fontFamily:"'Lora', serif", fontStyle:"italic" }}>
              {oglas.email ? `✉️ Upit ide direktno oglašivaču na ${oglas.email}` : "💬 Upit se šalje putem WhatsApp-a ili emaila."}
            </div>

            <div style={{ marginBottom:16 }}><Lbl t="Vaše ime" req/><input value={forma.ime} onChange={set("ime")} placeholder="Npr. Ana, Marko..." style={inp(greske.ime)}/><Gre t={greske.ime}/></div>
            <div style={{ marginBottom:16 }}>
              <Lbl t="Vaš kontakt (mobitel ili email)" req/>
              <input value={forma.kontakt} onChange={set("kontakt")} placeholder="Npr. 091 234 5678 ili ana@gmail.com" style={inp(greske.kontakt)}/>
              <Gre t={greske.kontakt}/>
              <div style={{ fontSize:12, color:"#9a8060", marginTop:5, fontFamily:"'Lora', serif", fontStyle:"italic" }}>Ovaj podatak vidjet će samo oglašivač kada vam odgovori.</div>
            </div>
            <div style={{ marginBottom:24 }}>
              <Lbl t="Vaša poruka" req/>
              <textarea value={forma.poruka} onChange={set("poruka")} rows={4}
                placeholder={`Npr. Pozdrav, zainteresiran/a sam za ${oglas.naslov}. Je li još dostupno?`}
                style={{ ...inp(greske.poruka), resize:"vertical" }}/>
              <Gre t={greske.poruka}/>
            </div>

            <div style={{ display:"flex", gap:12 }}>
              <button onClick={onZatvori} style={{ flex:1, padding:"13px", borderRadius:10, border:"2px solid #d4c090", background:"transparent", cursor:"pointer", fontSize:15, fontWeight:600, color:"#7a5c2a", fontFamily:"'Lora', serif" }}>Odustani</button>
              <button onClick={posalji} style={{ flex:2, padding:"13px", borderRadius:10, border:"none", background:"#5a8a6a", color:"#fff", cursor:"pointer", fontSize:16, fontWeight:700, fontFamily:"'Playfair Display', serif", boxShadow:"0 4px 14px rgba(90,138,106,0.35)", display:"flex", alignItems:"center", justifyContent:"center", gap:8 }}>
                <span>✉️</span> Pošalji upit
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}


// ══════════════════════════════════════════════════════════════════
//  KARTICA HITNO — istaknuta verzija za hitno sekciju
// ══════════════════════════════════════════════════════════════════
function KarticaHitno({ oglas, onClick, isMobile }) {
  const b    = BOJE[oglas.boja % BOJE.length];
  const r    = rukopisStil(oglas.id);
  const [hover, setHover] = useState(false);

  return (
    <div
      onClick={() => onClick(oglas)}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        cursor: "pointer",
        borderRadius: 16,
        background: "#fff",
        border: hover ? "2px solid #e53935" : "2px solid rgba(229,57,53,0.12)",
        boxShadow: hover
          ? "0 16px 40px rgba(229,57,53,0.2), 0 4px 12px rgba(0,0,0,0.1)"
          : "0 2px 8px rgba(0,0,0,0.06), 0 8px 24px rgba(0,0,0,0.08)",
        transition: "all 0.25s cubic-bezier(.25,.8,.25,1)",
        transform: hover ? "translateY(-6px) scale(1.02)" : "translateY(0)",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        position: "relative",
      }}
    >
      {/* Premium accent traka u boji listića */}
      <div style={{ height: 5, background: `linear-gradient(90deg, #e53935 0%, ${b.bg} 60%, ${b.tape} 100%)`, flexShrink: 0 }}/>

      <div style={{ padding: "14px 18px 52px", flex: 1, display: "flex", flexDirection: "column", gap: 10 }}>
        {/* HITNO badge */}
        <div style={{ position:"absolute", top:14, right:14, background:"#e53935", color:"#fff", fontSize:10, fontWeight:800, padding:"3px 10px", borderRadius:20, fontFamily:"'Lora', serif", letterSpacing:0.5, animation:"pulse 1.8s ease-in-out infinite", boxShadow:"0 2px 8px rgba(229,57,53,0.45)" }}>
          🔥 HITNO
        </div>

        {/* Naslovna slika */}
        {oglas.slike?.[0] && (
          <div style={{ width:"100%", height:110, borderRadius:10, overflow:"hidden", boxShadow:"0 2px 10px rgba(0,0,0,0.12)" }}>
            <img src={oglas.slike[0]} alt="" style={{ width:"100%", height:"100%", objectFit:"cover" }}/>
          </div>
        )}

        {/* Naslov */}
        <h3 style={{ margin:0, fontSize:r.size+4, fontWeight:r.weight, color:"#1a2744", lineHeight:1.25, fontFamily:r.font, letterSpacing:r.spacing, paddingRight:50 }}>
          {oglas.naslov}
        </h3>

        {/* Opis */}
        <p style={{ margin:0, fontSize:13, color:"#666", lineHeight:1.55, fontFamily:"'Lora', serif", display:"-webkit-box", WebkitLineClamp:2, WebkitBoxOrient:"vertical", overflow:"hidden" }}>
          {oglas.opis}
        </p>

        {/* Goruća cijena */}
        <div className="burning-price">
          <span className="flame-icon">🔥</span>
          <span className="flame-text" style={{ fontFamily:r.font, fontSize:r.size+5, letterSpacing:r.spacing }}>
            {formatCijena(oglas.cijena, oglas.tipCijene)}
          </span>
        </div>
      </div>

      {/* Footer */}
      <div style={{ position:"absolute", bottom:0, left:0, right:0, padding:"10px 18px", borderTop:"1px solid #f0f0f0", display:"flex", justifyContent:"space-between", alignItems:"center", background:"#fafafa" }}>
        <span style={{ fontSize:12, color:"#888", fontFamily:"'Lora', serif" }}>📍 {oglas.lokacija}</span>
        <span style={{ fontSize:11, color:"#bbb", fontFamily:"'Lora', serif", display:"flex", gap:6 }}>
          {oglas.pregledi > 0 && <span>👁 {oglas.pregledi}</span>}
          <span>{oglas.datum}</span>
        </span>
      </div>
    </div>
  );
}

// ══════════════════════════════════════════════════════════════════
//  DETALJI OGLASA
// ══════════════════════════════════════════════════════════════════
function DetaljiOglasa({ oglas, onNazad, onProdano }) {
  const b   = BOJE[oglas.boja % BOJE.length];
  const kat = katInfo(oglas.kategorija);
  const pinBoja = oglas.hitno ? "#D32F2F" : kat.pin;
  const [prikaziBroj, setPrikaziBroj] = useState(false);
  const [showUpit, setShowUpit] = useState(false);

  const cornerSize = 32; // veći kut na detalju

  return (
    <div style={{ maxWidth:680, margin:"0 auto", padding:"20px 16px 60px" }}>
      <button onClick={onNazad} style={{ display:"inline-flex", alignItems:"center", gap:8, background:"transparent", border:"none", cursor:"pointer", color:"#5a4a8a", fontSize:16, fontFamily:"'Lora', serif", fontWeight:600, marginBottom:24, padding:"8px 0" }}>
        ← Natrag na oglase
      </button>

      {/* Wrapper za pin — overflow visible */}
      <div style={{ position:"relative", paddingTop:22 }}>

        {/* Post-it kartica */}
        <div style={{
          position:"relative",
          background: b.bg,
          backgroundImage:`repeating-linear-gradient(transparent, transparent 24px, rgba(0,0,0,0.04) 24px, rgba(0,0,0,0.04) 25px)`,
          backgroundPositionY:"42px",
          borderRadius:"2px 2px 2px 2px",
          clipPath:`polygon(0 0, 100% 0, 100% calc(100% - ${cornerSize}px), calc(100% - ${cornerSize}px) 100%, 0 100%)`,
          padding:"28px 32px 36px",
          boxShadow: b.shadow + ", -1px -1px 0 rgba(255,255,255,0.2) inset",
        }}>
          {/* Ljepljiva traka na vrhu */}
          <div style={{ position:"absolute", top:0, left:0, right:0, height:34, background:`linear-gradient(180deg, ${b.tape} 0%, ${b.tape} 55%, rgba(0,0,0,0.12) 55%, rgba(0,0,0,0.12) 58%, ${b.bg} 58%, ${b.bg} 100%)`, borderRadius:"2px 2px 0 0", pointerEvents:"none" }}/>
          <div style={{ position:"absolute", top:3, left:8, right:8, height:12, background:"linear-gradient(180deg, rgba(255,255,255,0.22) 0%, transparent 100%)", borderRadius:"1px", pointerEvents:"none" }}/>
          {/* Savijeni ugao */}
          <div style={{ position:"absolute", bottom:0, right:0, width:0, height:0, borderStyle:"solid", borderWidth:`${cornerSize}px ${cornerSize}px 0 0`, borderColor:`transparent ${b.corner} transparent transparent`, transform:"rotate(180deg)", pointerEvents:"none", zIndex:3 }}/>
          <div style={{ position:"absolute", bottom:1, right:1, width:0, height:0, borderStyle:"solid", borderWidth:`${cornerSize-3}px ${cornerSize-3}px 0 0`, borderColor:`transparent rgba(0,0,0,0.18) transparent transparent`, transform:"rotate(180deg)", pointerEvents:"none", zIndex:2 }}/>

        <div style={{ display:"flex", alignItems:"flex-start", gap:12, marginBottom:16, flexWrap:"wrap" }}>
          <div style={{ display:"inline-flex", alignItems:"center", gap:6, background: pinBoja+"18", border:`1px solid ${pinBoja}44`, borderRadius:20, padding:"4px 14px" }}>
            <span>{kat.emoji}</span>
            <span style={{ fontSize:14, fontWeight:700, color: pinBoja, fontFamily:"'Lora', serif" }}>{kat.label}</span>
          </div>
          {oglas.hitno && (
            <div style={{ background:"#e53935", color:"#fff", fontSize:13, fontWeight:800, padding:"4px 12px", borderRadius:20, fontFamily:"'Lora', serif", boxShadow:"0 2px 8px rgba(229,57,53,0.45)" }}>
              🔥 HITNO
            </div>
          )}
        </div>

        <h1 style={{ margin:"0 0 18px", fontSize:28, fontWeight:700, color:"#2c1f0e", fontFamily:"'Playfair Display', serif", lineHeight:1.3 }}>
          {oglas.naslov}
        </h1>

        <div style={{ display:"inline-flex", alignItems:"center", background:"rgba(26,58,107,0.08)", border:"2px solid rgba(26,58,107,0.25)", borderRadius:10, padding:"10px 20px", marginBottom: oglas.slike?.length ? 16 : 22, fontFamily:"'Caveat', cursive", fontWeight:700, fontSize:26, color:"#1a3a6b" }}>
          💰 {formatCijena(oglas.cijena, oglas.tipCijene)}
        </div>

        {/* Galerija slika */}
        {oglas.slike?.length > 0 && (
          <div style={{ marginBottom:22, display:"flex", gap:10, flexWrap:"wrap" }}>
            {oglas.slike.map((src, i) => (
              <div key={i} style={{
                position:"relative",
                width: i===0 ? "100%" : "calc(50% - 5px)",
                borderRadius: 8,
                overflow:"hidden",
                boxShadow:"0 3px 10px rgba(0,0,0,0.15)",
                border: i===0 ? `3px solid ${pinBoja}66` : "2px solid rgba(0,0,0,0.1)",
              }}>
                {i===0 && <span style={{ position:"absolute", top:8, left:8, background:pinBoja, color:"#fff", fontSize:10, fontWeight:800, padding:"2px 8px", borderRadius:4, zIndex:1 }}>Naslovna</span>}
                <img src={src} alt={`Slika ${i+1}`} style={{ width:"100%", height: i===0 ? 220 : 130, objectFit:"cover", display:"block" }}/>
              </div>
            ))}
          </div>
        )}

        <p style={{ margin:"0 0 28px", fontSize:17, color:"#4a3520", lineHeight:1.85, fontFamily:"'Lora', serif" }}>
          {oglas.opis}
        </p>

        <div style={{ borderTop:"1px solid rgba(0,0,0,0.1)", paddingTop:20 }}>
          <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom: oglas.email ? 10 : 20, fontSize:17, color:"#5a4530", fontFamily:"'Lora', serif" }}>
            <span>📍</span><span><strong>Lokacija:</strong> {oglas.lokacija}</span>
          </div>
          {oglas.email && (
            <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:20, fontSize:15, color:"#5a4530", fontFamily:"'Lora', serif" }}>
              <span>✉️</span><a href={`mailto:${oglas.email}`} style={{ color:"#1565C0", textDecoration:"none", fontWeight:600 }}>{oglas.email}</a>
            </div>
          )}

          {/* Telefon */}
          <div style={{ background:"#fff8ee", border:"2px solid #d4a843", borderRadius:10, padding:"20px" }}>
            <div style={{ fontSize:15, color:"#7a5c2a", marginBottom:12, fontFamily:"'Lora', serif", fontWeight:600 }}>
              📞 Kontakt broj oglašivača:
            </div>
            <div style={{ display:"flex", alignItems:"center", gap:12, flexWrap:"wrap" }}>
              <span style={{ fontSize:22, fontWeight:700, color:"#2c1f0e", fontFamily:"'Playfair Display', serif", letterSpacing:1, minWidth:160 }}>
                {prikaziBroj ? oglas.telefon : maskiraj(oglas.telefon)}
              </span>
              <button onClick={() => setPrikaziBroj(!prikaziBroj)} style={{ background: prikaziBroj ? "#888" : "#d4a843", color:"#fff", border:"none", borderRadius:8, padding:"12px 22px", fontSize:16, fontWeight:700, cursor:"pointer", fontFamily:"'Lora', serif", minHeight:48 }}>
                {prikaziBroj ? "Sakrij" : "📞 Prikaži broj"}
              </button>
              {prikaziBroj && (
                <a href={`tel:${oglas.telefon.replace(/\s/g,"")}`} style={{ background:"#2e7d32", color:"#fff", borderRadius:8, padding:"12px 22px", fontSize:16, fontWeight:700, textDecoration:"none", fontFamily:"'Lora', serif", minHeight:48, display:"inline-flex", alignItems:"center" }}>
                  📲 Nazovi odmah
                </a>
              )}
            </div>
          </div>

          <div style={{ marginTop:16, display:"flex", alignItems:"center", justifyContent:"space-between", flexWrap:"wrap", gap:8 }}>
            <div style={{ fontSize:13, color:"#9a8060", fontFamily:"'Lora', serif", fontStyle:"italic", display:"flex", gap:14 }}>
              <span>Objavljeno: {oglas.datum}</span>
              {oglas.pregledi > 0 && <span>👁 {oglas.pregledi} pregleda</span>}
            </div>
            {!oglas.prodano && (
              <button
                onClick={() => onProdano && onProdano(oglas)}
                style={{ padding:"6px 14px", borderRadius:20, border:"1px solid #2e7d32", background:"transparent", cursor:"pointer", fontSize:12, fontWeight:700, color:"#2e7d32", fontFamily:"'Lora', serif", display:"flex", alignItems:"center", gap:5 }}
              >
                ✅ Označi kao prodano
              </button>
            )}
          </div>

          {/* Prodano gumb + upit */}
          {oglas.prodano ? (
            <div style={{ marginTop:16, background:"#e8f5e9", border:"2px solid #2e7d32", borderRadius:10, padding:"16px", textAlign:"center" }}>
              <div style={{ fontSize:22, marginBottom:4 }}>✅</div>
              <div style={{ fontSize:16, fontWeight:700, color:"#1b5e20", fontFamily:"'Playfair Display', serif" }}>Ovaj oglas je označen kao prodano</div>
            </div>
          ) : (
            <button
              onClick={() => setShowUpit(true)}
              style={{ marginTop:16, width:"100%", padding:"15px", borderRadius:10, border:"2px solid #5a8a6a", background:"#f0fff4", cursor:"pointer", fontSize:16, fontWeight:700, color:"#2e7d50", fontFamily:"'Playfair Display', serif", display:"flex", alignItems:"center", justifyContent:"center", gap:8, boxShadow:"0 2px 8px rgba(90,138,106,0.15)" }}
              onMouseEnter={e => e.currentTarget.style.background="#d4edda"}
              onMouseLeave={e => e.currentTarget.style.background="#f0fff4"}
            >
              <span style={{ fontSize:20 }}>✉️</span> Pošalji upit oglašivaču
            </button>
          )}

          {/* Share menu — detalji */}
          <div style={{ marginTop:10 }}>
            <ShareGumb oglas={oglas} stopProp={false}/>
          </div>
        </div>
      </div>
      </div>
      {showUpit && <PostaljiUpitModal oglas={oglas} onZatvori={() => setShowUpit(false)}/>}
    </div>
  );
}

// ══════════════════════════════════════════════════════════════════
//  KAKO OBJAVITI
// ══════════════════════════════════════════════════════════════════
function KakoObjaviti({ onNazad }) {
  const koraci = [
    { br:"1", emoji:"👆", naslov:'Kliknite gumb "Objavi oglas"',   opis:"Gumb je na vrhu stranice, narančaste boje. Nema registracije ni lozinke." },
    { br:"2", emoji:"✍️", naslov:"Ispunite kratki obrazac",         opis:"Upišite naslov, opis, vaš grad, telefon i cijenu. Sve na jednoj stranici." },
    { br:"3", emoji:"📌", naslov:'Kliknite "Zalijepi oglas"',       opis:"Oglas se odmah pojavljuje na ploči i stoji dok ga ne obrišete ili prodate." },
    { br:"4", emoji:"📞", naslov:"Zainteresirani vas kontaktiraju", opis:"Kad prodate, jednostavno obrišite oglas. Nema repostanja, nema rokova." },
  ];
  return (
    <div style={{ maxWidth:700, margin:"0 auto", padding:"20px 16px 60px" }}>
      <button onClick={onNazad} style={{ display:"inline-flex", alignItems:"center", gap:8, background:"transparent", border:"none", cursor:"pointer", color:"#5a4a8a", fontSize:17, fontFamily:"'Lora', serif", fontWeight:600, marginBottom:28, padding:"8px 0" }}>
        ← Natrag na oglase
      </button>
      <div style={{ background:"#fff", border:"1px solid #e0e0e0", borderRadius:8, padding:"36px 28px", boxShadow:"0 8px 40px rgba(0,0,0,0.25)" }}>
        <h1 style={{ margin:"0 0 8px", fontSize:30, fontWeight:700, color:"#2c1f0e", fontFamily:"'Playfair Display', serif" }}>📌 Kako objaviti oglas?</h1>
        <p style={{ margin:"0 0 28px", fontSize:17, color:"#7a5c2a", fontFamily:"'Lora', serif" }}>Bez registracije, bez lozinke. Oglas stoji dok ne prodaš.</p>
        {koraci.map((k,i) => (
          <div key={i} style={{ display:"flex", gap:18, marginBottom:20, background:"#fff", border:"1px solid #e8d5a0", borderRadius:10, padding:"18px 20px", boxShadow:"2px 3px 8px rgba(0,0,0,0.06)" }}>
            <div style={{ flexShrink:0, width:50, height:50, borderRadius:"50%", background:"#d4a843", display:"flex", alignItems:"center", justifyContent:"center", fontSize:22, fontWeight:900, color:"#fff", fontFamily:"'Playfair Display', serif" }}>{k.br}</div>
            <div>
              <div style={{ fontSize:20, marginBottom:4 }}>{k.emoji}</div>
              <h3 style={{ margin:"0 0 5px", fontSize:19, fontWeight:700, color:"#2c1f0e", fontFamily:"'Playfair Display', serif" }}>{k.naslov}</h3>
              <p style={{ margin:0, fontSize:16, color:"#5a4530", lineHeight:1.65, fontFamily:"'Lora', serif" }}>{k.opis}</p>
            </div>
          </div>
        ))}
        <div style={{ background:"#fff8ee", border:"2px solid #d4a843", borderRadius:10, padding:"18px 20px" }}>
          <p style={{ margin:0, fontSize:16, color:"#7a5c2a", fontFamily:"'Lora', serif", lineHeight:1.7 }}>
            💡 <strong>Savjet:</strong> Što bolji opis, više poziva! Navedite stanje, veličinu, boju i može li se cijena dogovoriti.
          </p>
        </div>
      </div>
    </div>
  );
}


// ══════════════════════════════════════════════════════════════════
//  MODAL — NOVI OGLAS
// ══════════════════════════════════════════════════════════════════
function NoviOglasModal({ onZatvori, onDodaj }) {
  const [forma, setForma] = useState({ naslov:"", opis:"", telefon:"", lokacija:"", email:"", kategorija:"prodajem", cijena:"", tipCijene:"fiksna", hitno:false, uTraci:false, doProdaje:false });
  const [slike, setSlike] = useState([]); // max 3 base64 slika
  const [greske, setGreske] = useState({});
  const [pokusao, setPokusao] = useState(false);
  const [captcha] = useState(() => {
    const a = Math.floor(Math.random()*9)+1;
    const b = Math.floor(Math.random()*9)+1;
    return { a, b, ans: a+b };
  });
  const [captchaUnos, setCaptchaUnos] = useState("");

  const set = (k) => (e) => {
    const v = e.target.value;
    const novo = { ...forma, [k]:v };
    setForma(novo);
    if (pokusao) validiraj(novo);
  };

  const validiraj = (f = forma) => {
    const g = {};
    if (!f.naslov.trim() || f.naslov.trim().length < 4) g.naslov = "Upišite naslov (najmanje 4 znaka).";
    if (!f.opis.trim()   || f.opis.trim().length < 10)  g.opis   = "Upišite opis (najmanje 10 znakova).";
    if (!f.lokacija.trim())                              g.lokacija = "Upišite grad ili mjesto.";
    if (!f.telefon.trim())                               g.telefon = "Broj mobitela je obavezan.";
    else if (!valTel(f.telefon))                         g.telefon = "Unesite ispravan broj (npr. 091 234 5678).";
    if (f.email && !/^[^@]+@[^@]+\.[^@]+$/.test(f.email)) g.email = "Unesite ispravan email.";
    if (["fiksna","sat","mj","noc"].includes(f.tipCijene) && !f.cijena) g.cijena = "Upišite cijenu ili odaberite 'Po dogovoru'.";
    setGreske(g);
    return Object.keys(g).length === 0;
  };

  const submit = () => {
    // Rate limiting — max 3 oglasa na sat s istog browsera
    const now = Date.now();
    const povijest = JSON.parse(localStorage.getItem("bo_objave") || "[]").filter(t => now - t < 60*60*1000);
    if (povijest.length >= 3) { alert("⚠️ Možete objaviti najviše 3 oglasa na sat. Pokušajte kasnije."); return; }
    setPokusao(true);
    if (!validiraj()) return;
    if (slike.length === 0) { alert("⚠️ Naslovna slika je obavezna — dodaj barem jednu fotografiju oglasa."); return; }
    if (parseInt(captchaUnos) !== captcha.ans) { alert("⚠️ Netočan odgovor na sigurnosno pitanje. Pokušaj ponovo."); return; }
    const istice = forma.doProdaje ? null : new Date(Date.now() + 30*24*60*60*1000);
    const hitnoIstice = forma.hitno ? new Date(Date.now() + 24*60*60*1000) : null;
    const now2 = Date.now();
    const povijest2 = JSON.parse(localStorage.getItem("bo_objave") || "[]").filter(t => now2 - t < 60*60*1000);
    localStorage.setItem("bo_objave", JSON.stringify([...povijest2, now2]));
    onDodaj({ id:nextId++, ...forma, slike, boja:Math.floor(Math.random()*BOJE.length), rot:parseFloat((Math.random()*4-2).toFixed(1)), datum:"upravo", istice, hitnoIstice, pregledi:0 });
    onZatvori();
  };

  const prikaziCijenu = ["fiksna","sat","mj","noc"].includes(forma.tipCijene);

  const handleSlike = (e) => {
    const files = Array.from(e.target.files);
    const preostalo = 3 - slike.length;
    files.slice(0, preostalo).forEach(file => {
      const reader = new FileReader();
      reader.onload = (ev) => setSlike(prev => [...prev, ev.target.result].slice(0, 3));
      reader.readAsDataURL(file);
    });
    e.target.value = "";
  };

  const ukloniSliku = (i) => setSlike(prev => prev.filter((_, idx) => idx !== i));
  const inp = (err) => ({ width:"100%", padding:"13px 16px", fontSize:17, border:`2px solid ${err?"#c0392b":"#d4c090"}`, borderRadius:8, background:"#fafafa", color:"#1a1a1a", outline:"none", fontFamily:"'Lora', serif", boxSizing:"border-box" });
  const Lbl = ({t,req}) => <label style={{ display:"block", fontSize:12, fontWeight:700, color:"#7a5c2a", marginBottom:7, fontFamily:"'Lora', serif", textTransform:"uppercase", letterSpacing:0.5 }}>{t} {req&&<span style={{color:"#c0392b"}}>*</span>}</label>;
  const Gre = ({t}) => t ? <div style={{ fontSize:13, color:"#c0392b", marginTop:5, fontFamily:"'Lora', serif" }}>⚠ {t}</div> : null;

  return (
    <div style={{ position:"fixed", inset:0, background:"rgba(44,31,14,0.65)", backdropFilter:"blur(4px)", zIndex:1000, display:"flex", alignItems:"flex-end", justifyContent:"center" }} onClick={onZatvori}>
      <div onClick={e => e.stopPropagation()} style={{ background:"#FFFEF0", borderRadius:"16px 16px 0 0", padding:"24px 22px 36px", width:"100%", maxWidth:580, maxHeight:"95vh", overflowY:"auto", boxShadow:"0 -12px 50px rgba(0,0,0,0.3)", position:"relative" }}>
        <div style={{ width:44, height:5, background:"#d4c090", borderRadius:3, margin:"0 auto 20px" }}/>
        <div style={{ position:"absolute", top:-16, left:"50%", transform:"translateX(-50%)", filter:"drop-shadow(0 3px 5px rgba(0,0,0,0.4))" }}>
          <svg width="26" height="36" viewBox="0 0 26 36" fill="none"><circle cx="13" cy="12" r="11" fill="#D32F2F"/><circle cx="10" cy="9" r="4" fill="rgba(255,255,255,0.3)"/><line x1="13" y1="22" x2="13" y2="36" stroke="#D32F2F" strokeWidth="3" strokeLinecap="round"/></svg>
        </div>
        <h2 style={{ textAlign:"center", margin:"0 0 4px", fontSize:26, color:"#2c1f0e", fontFamily:"'Playfair Display', serif" }}>Novi oglas</h2>
        <p style={{ textAlign:"center", color:"#9a7a3a", fontSize:15, marginBottom:24, fontFamily:"'Lora', serif" }}>Bez registracije — upiši i odmah objavi</p>

        <div style={{ marginBottom:16 }}><Lbl t="Naslov oglasa" req/><input value={forma.naslov} onChange={set("naslov")} placeholder="Npr. Prodajem bicikl Trek 21-brzinski" maxLength={80} style={inp(greske.naslov)}/><Gre t={greske.naslov}/></div>
        <div style={{ marginBottom:16 }}><Lbl t="Kategorija" req/><select value={forma.kategorija} onChange={set("kategorija")} style={inp(false)}>{KATEGORIJE.filter(k=>k.id!=="sve"&&k.id!=="hitno").map(k=><option key={k.id} value={k.id}>{k.emoji} {k.label}</option>)}</select></div>
        <div style={{ marginBottom:16 }}><Lbl t="Opis" req/><textarea value={forma.opis} onChange={set("opis")} rows={4} maxLength={500} placeholder="Opišite što prodajete/nudite — stanje, veličina, može li se dogovoriti..." style={{...inp(greske.opis),resize:"vertical"}}/><Gre t={greske.opis}/></div>
        <div style={{ marginBottom:16 }}><Lbl t="Vaš grad ili mjesto" req/><input value={forma.lokacija} onChange={set("lokacija")} placeholder="Npr. Knin, Šibenik, Split..." style={inp(greske.lokacija)}/><Gre t={greske.lokacija}/></div>

        {/* Cijena */}
        <div style={{ marginBottom:16 }}>
          <Lbl t="Cijena" req/>
          <div style={{ display:"flex", gap:6, marginBottom:10, flexWrap:"wrap" }}>
            {TIPOVI_CIJENE.map(t => (
              <button key={t.id} onClick={() => setForma(f=>({...f,tipCijene:t.id}))} style={{ padding:"7px 13px", borderRadius:20, cursor:"pointer", fontSize:13.5, fontWeight:600, border: forma.tipCijene===t.id?"2px solid #d4a843":"2px solid #d4c090", background: forma.tipCijene===t.id?"#d4a843":"transparent", color: forma.tipCijene===t.id?"#fff":"#7a5c2a", fontFamily:"'Lora', serif", transition:"all 0.15s" }}>{t.label}</button>
            ))}
          </div>
          {prikaziCijenu && (
            <><div style={{ position:"relative" }}><input type="number" min="0" value={forma.cijena} onChange={set("cijena")} placeholder="Npr. 150" inputMode="numeric" style={{...inp(greske.cijena),paddingRight:42}}/><span style={{ position:"absolute", right:14, top:"50%", transform:"translateY(-50%)", color:"#8b6914", fontWeight:700, fontSize:16 }}>€</span></div><Gre t={greske.cijena}/></>
          )}
        </div>
        {/* ── Istaknute opcije ── */}
        <div style={{ marginBottom:16 }}>
          <label style={{ display:"block", fontSize:12, fontWeight:700, color:"#7a5c2a", marginBottom:10, fontFamily:"'Lora', serif", textTransform:"uppercase", letterSpacing:0.5 }}>Dodaci uz oglas</label>

          {/* HITNO */}
          <div style={{ marginBottom:8, background: forma.hitno?"#fff0f0":"#fafafa", border: forma.hitno?"2px solid #e53935":"2px solid #e0e0e0", borderRadius:10, padding:"12px 14px", cursor:"pointer", display:"flex", alignItems:"center", gap:12 }}
            onClick={() => setForma(f => ({...f, hitno:!f.hitno}))}>
            <div style={{ width:22, height:22, borderRadius:5, border: forma.hitno?"2px solid #e53935":"2px solid #ccc", background: forma.hitno?"#e53935":"#fff", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0, transition:"all 0.15s" }}>
              {forma.hitno && <span style={{ color:"#fff", fontSize:13, fontWeight:900 }}>✓</span>}
            </div>
            <div style={{ flex:1 }}>
              <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between" }}>
                <span style={{ fontSize:14, fontWeight:700, color: forma.hitno?"#c62828":"#444", fontFamily:"'Lora', serif" }}>🔥 Označi kao HITNO</span>
                <span style={{ fontSize:14, fontWeight:800, color:"#e53935", fontFamily:"'Playfair Display', serif" }}>1,50 €<span style={{ fontSize:11, fontWeight:400, color:"#999" }}> /24h</span></span>
              </div>
              <div style={{ fontSize:12, color:"#999", fontFamily:"'Lora', serif", marginTop:2 }}>
                {forma.hitno ? "✅ Oglas se ističe u sekciji 'Hitno danas' sljedećih 24 sata" : "Istaknuti oglas u sekciji 'Hitno danas' — vidljivo 24 sata"}
              </div>
            </div>
          </div>

          {/* LIVE TRAKA */}
          <div style={{ marginBottom:8, background: forma.uTraci?"#eef2ff":"#fafafa", border: forma.uTraci?"2px solid #1a2744":"2px solid #e0e0e0", borderRadius:10, padding:"12px 14px", cursor:"pointer", display:"flex", alignItems:"center", gap:12 }}
            onClick={() => setForma(f => ({...f, uTraci:!f.uTraci}))}>
            <div style={{ width:22, height:22, borderRadius:5, border: forma.uTraci?"2px solid #1a2744":"2px solid #ccc", background: forma.uTraci?"#1a2744":"#fff", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0, transition:"all 0.15s" }}>
              {forma.uTraci && <span style={{ color:"#d4a843", fontSize:13, fontWeight:900 }}>✓</span>}
            </div>
            <div style={{ flex:1 }}>
              <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between" }}>
                <span style={{ fontSize:14, fontWeight:700, color: forma.uTraci?"#1a2744":"#444", fontFamily:"'Lora', serif" }}>📡 Dodaj u Live traku</span>
                <span style={{ fontSize:14, fontWeight:800, color:"#1a2744", fontFamily:"'Playfair Display', serif" }}>3 €<span style={{ fontSize:11, fontWeight:400, color:"#999" }}> /tjedan</span></span>
              </div>
              <div style={{ fontSize:12, color:"#999", fontFamily:"'Lora', serif", marginTop:2 }}>
                {forma.uTraci ? "✅ Oglas se vrti u klizećoj traci svim posjetiteljima" : "Oglas se prikazuje u klizećoj traci svim posjetiteljima"}
              </div>
            </div>
          </div>

          {/* DO PRODAJE */}
          <div style={{ marginBottom:0, background: forma.doProdaje?"#fffbee":"#fafafa", border: forma.doProdaje?"2px solid #d4a843":"2px solid #e0e0e0", borderRadius:10, padding:"12px 14px", cursor:"pointer", display:"flex", alignItems:"center", gap:12 }}
            onClick={() => setForma(f => ({...f, doProdaje:!f.doProdaje}))}>
            <div style={{ width:22, height:22, borderRadius:5, border: forma.doProdaje?"2px solid #d4a843":"2px solid #ccc", background: forma.doProdaje?"#d4a843":"#fff", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0, transition:"all 0.15s" }}>
              {forma.doProdaje && <span style={{ color:"#fff", fontSize:13, fontWeight:900 }}>✓</span>}
            </div>
            <div style={{ flex:1 }}>
              <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between" }}>
                <span style={{ fontSize:14, fontWeight:700, color: forma.doProdaje?"#8a5c00":"#444", fontFamily:"'Lora', serif" }}>📌 Oglas do prodaje</span>
                <span style={{ fontSize:14, fontWeight:800, color:"#d4a843", fontFamily:"'Playfair Display', serif" }}>2,99 €</span>
              </div>
              <div style={{ fontSize:12, color:"#999", fontFamily:"'Lora', serif", marginTop:2 }}>
                {forma.doProdaje ? "✅ Oglas stoji dok ga ne obrišeš — bez repostanja" : "Standardno: oglas ističe nakon 30 dana"}
              </div>
            </div>
          </div>
        </div>


        {/* Telefon */}
        <div style={{ marginBottom:16 }}>
          <Lbl t="Broj mobitela" req/>
          <input value={forma.telefon} onChange={set("telefon")} placeholder="091 234 5678" type="tel" inputMode="tel" style={inp(greske.telefon)}/>
          <Gre t={greske.telefon}/>
          <div style={{ fontSize:13, color:"#9a8060", marginTop:6, fontFamily:"'Lora', serif", fontStyle:"italic" }}>🔒 Broj neće biti odmah vidljiv — kupci klikaju da ga otkriju</div>
        </div>

        {/* Email */}
        <div style={{ marginBottom:16 }}>
          <Lbl t="Email za upite" req={false}/>
          <input value={forma.email} onChange={set("email")} placeholder="vasa@email.com" type="email" style={inp(greske.email)}/>
          <Gre t={greske.email}/>
          <div style={{ fontSize:13, color:"#9a8060", marginTop:6, fontFamily:"'Lora', serif", fontStyle:"italic" }}>✉️ Email će biti vidljiv na oglasu — kupci šalju upite direktno tebi</div>
        </div>

        {/* Upload slika */}
        <div style={{ marginBottom:24 }}>
          <Lbl t={`Naslovna slika`} req={true}/>
          <div style={{ fontSize:12, color:"#9a8060", marginBottom:8, fontFamily:"'Lora', serif", fontStyle:"italic" }}>Prva slika je naslovna — prikazuje se na kartici oglasa</div>
          {/* Preview */}
          {slike.length > 0 && (
            <div style={{ display:"flex", gap:8, marginBottom:10, flexWrap:"wrap" }}>
              {slike.map((src, i) => (
                <div key={i} style={{ position:"relative", width:80, height:80 }}>
                  <img src={src} alt="" style={{ width:80, height:80, objectFit:"cover", borderRadius:8, border: i===0?"3px solid #d4a843":"2px solid #d4c090" }}/>
                  {i===0 && <span style={{ position:"absolute", bottom:2, left:2, background:"#d4a843", color:"#fff", fontSize:9, fontWeight:800, padding:"1px 5px", borderRadius:4 }}>NASLOVNA</span>}
                  <button onClick={() => ukloniSliku(i)} style={{ position:"absolute", top:-6, right:-6, background:"#e53935", border:"none", borderRadius:"50%", width:20, height:20, color:"#fff", fontSize:12, cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center", padding:0 }}>✕</button>
                </div>
              ))}
            </div>
          )}
          {slike.length < 3 && (
            <label style={{ display:"flex", alignItems:"center", gap:10, padding:"12px 16px", border: pokusao&&slike.length===0?"2px dashed #e53935":"2px dashed #d4c090", borderRadius:10, cursor:"pointer", background: pokusao&&slike.length===0?"#fff5f5":"#fffef8", color: pokusao&&slike.length===0?"#c62828":"#7a5c2a", fontFamily:"'Lora', serif", fontSize:14 }}>
              <span style={{ fontSize:20 }}>📷</span>
              <span>{slike.length === 0 ? "Dodaj naslovu sliku (obavezna za vozila i nekretnine)" : `Dodaj još ${3-slike.length} ${3-slike.length===1?"sliku":"slike"}`}</span>
              <input type="file" accept="image/*" multiple onChange={handleSlike} style={{ display:"none" }}/>
            </label>
          )}
        </div>

        {/* Captcha */}
        <div style={{ marginBottom:16, background:"#f5f5f5", border:"2px solid #e0e0e0", borderRadius:10, padding:"14px 16px" }}>
          <div style={{ fontSize:13, color:"#555", fontFamily:"'Lora', serif", marginBottom:8 }}>
            🔒 Sigurnosna provjera — koliko je <strong>{captcha.a} + {captcha.b}</strong>?
          </div>
          <input
            type="number"
            inputMode="numeric"
            value={captchaUnos}
            onChange={e => setCaptchaUnos(e.target.value)}
            placeholder="Upišite odgovor"
            style={{ width:"100%", padding:"10px 14px", fontSize:16, border:"2px solid #d4c090", borderRadius:8, background:"#fff", color:"#1a1a1a", outline:"none", fontFamily:"'Lora', serif", boxSizing:"border-box" }}
          />
        </div>

        <div style={{ display:"flex", gap:12 }}>
          <button onClick={onZatvori} style={{ flex:1, padding:"14px", borderRadius:10, border:"2px solid #d4c090", background:"transparent", cursor:"pointer", fontSize:16, fontWeight:700, color:"#7a5c2a", fontFamily:"'Lora', serif" }}>Odustani</button>
          <button onClick={submit} style={{ flex:2, padding:"14px", borderRadius:10, border:"none", background:"#d4a843", color:"#fff", cursor:"pointer", fontSize:17, fontWeight:700, fontFamily:"'Playfair Display', serif", boxShadow:"0 4px 16px rgba(180,140,0,0.35)" }}>📌 Zalijepi oglas!</button>
        </div>
      </div>
    </div>
  );
}

// ══════════════════════════════════════════════════════════════════
//  POTVRDA OBJAVE
// ══════════════════════════════════════════════════════════════════
function PotvrdaObjave({ onZatvori, token }) {
  const [kopirano, setKopirano] = useState(false);
  const linkBrisanje = `${window.location.origin}?obrisi=${token}`;

  const kopirajLink = () => {
    navigator.clipboard.writeText(linkBrisanje).then(() => {
      setKopirano(true);
      setTimeout(() => setKopirano(false), 3000);
    });
  };

  return (
    <div style={{ position:"fixed", inset:0, background:"rgba(0,0,0,0.55)", backdropFilter:"blur(3px)", zIndex:2000, display:"flex", alignItems:"center", justifyContent:"center", padding:20 }}>
      <div style={{ background:"#fff", border:"1px solid #e0e0e0", borderRadius:14, padding:"32px 28px", maxWidth:460, width:"100%", boxShadow:"0 20px 60px rgba(0,0,0,0.2)" }}>

        <div style={{ textAlign:"center", marginBottom:24 }}>
          <div style={{ fontSize:52, marginBottom:12 }}>🎉</div>
          <h2 style={{ fontSize:24, color:"#1a1a1a", fontFamily:"'Playfair Display', serif", marginBottom:8 }}>
            Oglas je objavljen!
          </h2>
          <p style={{ fontSize:15, color:"#666", fontFamily:"'Lora', serif", lineHeight:1.6 }}>
            Vaš oglas je na ploči i stoji dok ga ne obrišete.
          </p>
        </div>

        {/* Link za brisanje — glavni fokus */}
        <div style={{ background:"#fff8ee", border:"2px solid #d4a843", borderRadius:10, padding:"18px 18px", marginBottom:20 }}>
          <div style={{ fontSize:13, fontWeight:700, color:"#8a5c00", fontFamily:"'Lora', serif", marginBottom:10, display:"flex", alignItems:"center", gap:6 }}>
            🔑 Vaš link za brisanje oglasa
          </div>
          <div style={{ background:"#fff", border:"1px solid #e8d5a0", borderRadius:7, padding:"10px 12px", marginBottom:12, fontFamily:"monospace", fontSize:12, color:"#555", wordBreak:"break-all", lineHeight:1.5 }}>
            {linkBrisanje}
          </div>
          <button
            onClick={kopirajLink}
            style={{
              width:"100%", padding:"11px", borderRadius:8, border:"none",
              background: kopirano ? "#6aaa7a" : "#d4a843",
              color:"#fff", cursor:"pointer", fontSize:15, fontWeight:700,
              fontFamily:"'Lora', serif", transition:"background 0.2s",
              display:"flex", alignItems:"center", justifyContent:"center", gap:8,
            }}
          >
            {kopirano ? "✅ Link kopiran!" : "📋 Kopiraj link za brisanje"}
          </button>
        </div>

        {/* Upozorenje */}
        <div style={{ background:"#fff0f0", border:"1px solid #ffcdd2", borderRadius:8, padding:"12px 14px", marginBottom:20, fontSize:13, color:"#c62828", fontFamily:"'Lora', serif", lineHeight:1.5 }}>
          ⚠️ <strong>Pohranite ovaj link!</strong> Jedini je način za brisanje vašeg oglasa. Prikazuje se samo jednom.
        </div>

        <button
          onClick={onZatvori}
          style={{ width:"100%", padding:"12px", borderRadius:8, border:"2px solid #e0e0e0", background:"transparent", cursor:"pointer", fontSize:15, fontWeight:600, color:"#555", fontFamily:"'Lora', serif" }}
        >
          Razumijem, zatvori
        </button>
      </div>
    </div>
  );
}

// ══════════════════════════════════════════════════════════════════
//  TV BANNER — plaćeni istaknuti oglasi
// ══════════════════════════════════════════════════════════════════

// Primjer plaćenih oglasa — u budućnosti dolaze iz baze
const PLACENI_OGLASI = [
  {
    id: "p1",
    logo: "/logos/lager.png",
    naslov: "Lager d.o.o.",
    opis: "Skladišna i logistička rješenja za cijelu regiju. Pouzdani partner za vaše poslovne potrebe.",
    cta: "Posjetite nas →",
    url: "https://lager.hr",
    boja: "#1a3a7a",
  },
  {
    id: "p2",
    logo: "/logos/primosten-resort.png",
    naslov: "Primošten Resort Real Estate",
    opis: "Ekskluzivne nekretnine na Jadranskoj obali. Pronađite svoj dom uz more — prodaja i najam.",
    cta: "Pogledajte ponudu →",
    url: "https://primostenresort.hr",
    boja: "#8a6520",
  },
  {
    id: "p3",
    logo: "/logos/psk.png",
    naslov: "PSK — Sportska oprema",
    opis: "Sve za sport i rekreaciju. Oprema, dresovi, rekviziti — dostava po cijeloj regiji.",
    cta: "Webshop →",
    url: "https://psk.hr",
    boja: "#1a3a7a",
  },
  {
    id: "p4",
    logo: "/logos/zagora-promet.png",
    naslov: "Zagora Promet",
    opis: "Prijevoz putnika i roba kroz Dalmaciju i širu regiju. Pouzdanost i točnost na prvom mjestu.",
    cta: "Kontaktirajte nas →",
    url: "mailto:info@brzioglasi.hr?subject=Zagora Promet",
    boja: "#1a6e1a",
  },
  {
    id: "p5",
    logo: "/logos/drnis-osiguranje.png",
    naslov: "Drniš Osiguranje",
    opis: "Osigurajte svoju imovinu, vozilo i obitelj. Lokalna agencija s osobnim pristupom svakom klijentu.",
    cta: "Zatražite ponudu →",
    url: "mailto:info@brzioglasi.hr?subject=Drnis Osiguranje",
    boja: "#e65100",
  },
  {
    id: "p6",
    logo: "/logos/jako.png",
    naslov: "JAKO Sport",
    opis: "Profesionalna sportska odjeća i oprema. Dresovi, trenirke, obuća — za klubove i pojedince.",
    cta: "Webshop →",
    url: "https://jako.com",
    boja: "#0277BD",
  },
];

function TvBanner({ onObjavi }) {
  const [aktivan, setAktivan] = useState(0);
  const [hover, setHover] = useState(false);

  useEffect(() => {
    if (hover) return;
    const t = setInterval(() => {
      setAktivan(a => (a + 1) % PLACENI_OGLASI.length);
    }, 4000);
    return () => clearInterval(t);
  }, [hover]);

  const oglas = PLACENI_OGLASI[aktivan];
  const dest = oglas.url || "#";
  const isExternal = oglas.url?.startsWith("http");

  return (
    <div style={{ marginBottom: 28 }}>
      {/* Sponzorirano labela — diskretno */}
      <div style={{ textAlign:"right", marginBottom:6 }}>
        <span style={{ fontSize:10, fontWeight:700, color:"rgba(100,120,180,0.5)", fontFamily:"'Lora', serif", letterSpacing:1.5, textTransform:"uppercase" }}>
          ★ Sponzorirano
        </span>
      </div>

      {/* Glavni banner — logo dominira */}
      <a
        href={dest}
        target={isExternal ? "_blank" : "_self"}
        rel="noopener noreferrer"
        onClick={!isExternal ? (e) => { e.preventDefault(); onObjavi(); } : undefined}
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
        style={{
          display: "block",
          textDecoration: "none",
          borderRadius: 14,
          overflow: "hidden",
          background: "#fff",
          border: `2px solid ${oglas.boja}33`,
          boxShadow: hover
            ? `0 8px 32px rgba(0,0,0,0.14), 0 0 0 3px ${oglas.boja}22`
            : "0 3px 16px rgba(0,0,0,0.08)",
          transition: "all 0.25s ease",
          transform: hover ? "translateY(-2px)" : "translateY(0)",
          overflow: "hidden",
        }}
      >
        {/* Logo od ruba do ruba */}
        <div style={{
          width: "100%", height: 110,
          display: "flex", alignItems: "center", justifyContent: "center",
          overflow: "hidden",
          background: "#fff",
        }}>
          {oglas.logo
            ? <img src={oglas.logo} alt={oglas.naslov} style={{ width:"100%", height:"100%", objectFit:"contain", padding:"16px 24px" }}/>
            : <span style={{ fontSize:28, fontWeight:800, color:oglas.boja, fontFamily:"'Playfair Display',serif" }}>{oglas.naslov}</span>
          }
        </div>

        {/* CTA traka na dnu — puna širina */}
        <div style={{
          width: "100%",
          padding: "11px 0",
          background: oglas.boja,
          color: "#fff",
          textAlign: "center",
          fontSize: 13,
          fontWeight: 700,
          fontFamily: "'Lora', serif",
          letterSpacing: 0.5,
          opacity: hover ? 1 : 0.88,
          transition: "opacity 0.2s",
        }}>
          {oglas.cta}
        </div>
      </a>
    </div>
  );
}

// ══════════════════════════════════════════════════════════════════
//  LED TICKER — scrolling traka
// ══════════════════════════════════════════════════════════════════
function Ticker({ oglasi, onOtvori }) {
  const GRUPA = 6; // koliko oglasa u jednoj rotaciji
  const INTERVAL = 30000; // 30 sekundi

  // Nasumični shuffle — Fisher-Yates
  const shuffle = (arr) => {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  };

  const uTraci = oglasi.filter(o => o.uTraci && !o.prodano);

  const napraviStavke = (offset = 0) => {
    if (uTraci.length === 0) return [
      { tekst: "Objavi oglas i dodaj ga na Live traku — vidljivost za sve posjetitelje", hitno: false, oglas: null },
      { tekst: "Brzi Oglasi — lokalni oglasi cijele regije. Objavi jednom, stoji dok ne prodaš.", hitno: false, oglas: null },
    ];
    // Hitni uvijek dolaze prvi, ostali nasumično
    const hitni   = shuffle(uTraci.filter(o => o.hitno));
    const obicni  = shuffle(uTraci.filter(o => !o.hitno));
    const poredak = [...hitni, ...obicni];
    // Uzmi grupu počevši od offseta (wrap around)
    const grupa = [];
    for (let i = 0; i < Math.min(GRUPA, poredak.length); i++) {
      grupa.push(poredak[(offset + i) % poredak.length]);
    }
    return grupa.map(o => ({
      tekst: `${o.naslov}  ·  ${o.lokacija}  ·  ${
        o.tipCijene === "besplatno" ? "Besplatno" :
        o.tipCijene === "dogovor"  ? "Po dogovoru" :
        o.cijena ? `${Number(o.cijena).toLocaleString("hr-HR")} €` : "Po dogovoru"
      }`,
      hitno: o.hitno,
      oglas: o,
    }));
  };

  const [offset, setOffset] = useState(0);
  const stavke = napraviStavke(offset);

  useEffect(() => {
    if (uTraci.length <= GRUPA) return; // nema potrebe rotirati ako stane sve
    const t = setInterval(() => {
      setOffset(prev => (prev + GRUPA) % Math.max(uTraci.length, 1));
    }, INTERVAL);
    return () => clearInterval(t);
  }, [uTraci.length]);

  // Dupliciraj za beskonačni loop
  const sve = [...stavke, ...stavke];

  return (
    <div className="ticker-wrap" style={{
      background: "#1a2744",
      borderTop: "1px solid #243560",
      borderBottom: "3px solid #d4a843",
      height: 36,
      display: "flex",
      alignItems: "center",
      userSelect: "none",
      width: "100%",
    }}>
      {/* Isti max-width kao header */}
      <div style={{ display:"flex", alignItems:"center", width:"100%", maxWidth:1100, margin:"0 auto", padding:"0 20px", overflow:"hidden", height:"100%", position:"relative" }}>
      {/* Zlatna linija lijevo */}
      <div style={{ flexShrink:0, width:4, height:"100%", background:"#d4a843", marginLeft:-20 }}/>

      {/* Fade lijevo */}
      <div style={{ position:"absolute", left:4, top:0, bottom:0, width:32, background:"linear-gradient(to right, #1a2744, transparent)", zIndex:1, pointerEvents:"none" }}/>

      {/* Scrolling tekst */}
      <div className="ticker-inner">
        {sve.map((s, i) => (
          <span key={i} style={{ display:"inline-flex", alignItems:"center", gap:0 }}>
            <span
              onClick={() => s.oglas && onOtvori && onOtvori(s.oglas)}
              style={{
                fontSize: 12,
                fontFamily: "'Lora', serif",
                color: s.hitno ? "#FFD600" : "rgba(255,255,255,0.75)",
                fontWeight: s.hitno ? 700 : 400,
                padding: "0 6px",
                cursor: s.oglas ? "pointer" : "default",
                textDecoration: s.oglas ? "underline" : "none",
                textDecorationColor: s.hitno ? "rgba(255,214,0,0.4)" : "rgba(255,255,255,0.25)",
                textUnderlineOffset: "2px",
              }}
            >
              {s.hitno ? "🔥 " : ""}{s.tekst}
            </span>
            <span style={{ color:"#d4a843", fontSize:14, padding:"0 10px", opacity:0.6 }}>◆</span>
          </span>
        ))}
      </div>

      {/* Fade desno */}
      <div style={{ position:"absolute", right:4, top:0, bottom:0, width:32, background:"linear-gradient(to left, #1a2744, transparent)", zIndex:1, pointerEvents:"none" }}/>

      {/* Zlatna linija desno */}
      <div style={{ flexShrink:0, width:4, height:"100%", background:"#d4a843", marginRight:-20, position:"absolute", right:0, top:0 }}/>
      </div>
    </div>
  );
}

// ══════════════════════════════════════════════════════════════════
//  MODAL — OZNAČI KAO PRODANO
// ══════════════════════════════════════════════════════════════════
function ProdanoModal({ oglas, onPotvrdi, onZatvori }) {
  const [token, setToken] = useState("");
  const [greska, setGreska] = useState("");

  const provjeri = () => {
    if (!token.trim()) { setGreska("Unesite vaš kod za brisanje."); return; }
    if (token.trim() !== oglas.deleteToken) {
      setGreska("Pogrešan kod. Provjerite link koji ste dobili pri objavi.");
      return;
    }
    onPotvrdi();
  };

  return (
    <div style={{ position:"fixed", inset:0, background:"rgba(0,0,0,0.55)", backdropFilter:"blur(4px)", zIndex:1000, display:"flex", alignItems:"center", justifyContent:"center", padding:20 }} onClick={onZatvori}>
      <div onClick={e=>e.stopPropagation()} style={{ background:"#fff", borderRadius:14, padding:"28px 24px", maxWidth:420, width:"100%", boxShadow:"0 20px 60px rgba(0,0,0,0.2)" }}>
        <h2 style={{ fontSize:22, color:"#1a1a1a", fontFamily:"'Playfair Display', serif", marginBottom:8 }}>✅ Označi kao prodano</h2>
        <p style={{ fontSize:14, color:"#666", fontFamily:"'Lora', serif", lineHeight:1.6, marginBottom:20 }}>
          Za potvrdu unesite zadnjih 6 znakova linka koji ste dobili pri objavi oglasa.
        </p>

        <div style={{ marginBottom:16 }}>
          <label style={{ display:"block", fontSize:12, fontWeight:700, color:"#7a5c2a", marginBottom:7, fontFamily:"'Lora', serif", textTransform:"uppercase", letterSpacing:0.5 }}>
            Vaš kod
          </label>
          <input
            value={token}
            onChange={e => { setToken(e.target.value); setGreska(""); }}
            placeholder="Npr. mP2qR8"
            style={{ width:"100%", padding:"12px 14px", fontSize:16, border:`2px solid ${greska ? "#e53935" : "#e0e0e0"}`, borderRadius:8, background:"#fafafa", color:"#1a1a1a", outline:"none", fontFamily:"'Lora', serif", boxSizing:"border-box", letterSpacing:1 }}
          />
          {greska && <div style={{ fontSize:13, color:"#c62828", marginTop:5, fontFamily:"'Lora', serif" }}>⚠ {greska}</div>}
          <div style={{ fontSize:12, color:"#999", marginTop:5, fontFamily:"'Lora', serif", fontStyle:"italic" }}>
            Link izgleda ovako: brzioglasi.hr?obrisi=<strong>xK7mP2qR</strong> — unesite cijeli kod
          </div>
        </div>

        <div style={{ display:"flex", gap:10 }}>
          <button onClick={onZatvori} style={{ flex:1, padding:"12px", borderRadius:8, border:"2px solid #e0e0e0", background:"transparent", cursor:"pointer", fontSize:15, fontWeight:600, color:"#666", fontFamily:"'Lora', serif" }}>Odustani</button>
          <button onClick={provjeri} style={{ flex:2, padding:"12px", borderRadius:8, border:"none", background:"#2e7d32", color:"#fff", cursor:"pointer", fontSize:15, fontWeight:700, fontFamily:"'Playfair Display', serif" }}>
            ✅ Potvrdi prodaju
          </button>
        </div>
      </div>
    </div>
  );
}

// ══════════════════════════════════════════════════════════════════
//  MOBITEL FILTER DRAWER
// ══════════════════════════════════════════════════════════════════
function MobileFilterDrawer({ aktivnaKat, setAktivnaKat, lokacijaFilter, setLokacijaFilter, onZatvori }) {
  const [tmpKat, setTmpKat] = useState(aktivnaKat);
  const [tmpLok, setTmpLok] = useState(lokacijaFilter);
  const primijeni = () => { setAktivnaKat(tmpKat); setLokacijaFilter(tmpLok); onZatvori(); };
  const resetiraj = () => { setAktivnaKat("sve"); setLokacijaFilter(""); setTmpKat("sve"); setTmpLok(""); onZatvori(); };

  return (
    <div style={{ position:"fixed", inset:0, background:"rgba(0,0,0,0.6)", backdropFilter:"blur(4px)", zIndex:500, display:"flex", alignItems:"flex-end" }} onClick={onZatvori}>
      <div onClick={e=>e.stopPropagation()} style={{ background:"#fff", borderRadius:"18px 18px 0 0", padding:"20px 20px 36px", width:"100%", boxShadow:"0 -8px 40px rgba(0,0,0,0.2)" }}>
        <div style={{ width:44, height:5, background:"#e0e0e0", borderRadius:3, margin:"0 auto 20px" }}/>
        <h2 style={{ fontSize:20, color:"#1a1a1a", fontFamily:"'Playfair Display', serif", marginBottom:20 }}>⚙️ Filtriraj oglase</h2>

        <div style={{ marginBottom:18 }}>
          <label style={{ display:"block", fontSize:12, fontWeight:700, color:"#555", marginBottom:8, textTransform:"uppercase", letterSpacing:0.5, fontFamily:"'Lora', serif" }}>Kategorija</label>
          <div style={{ position:"relative" }}>
            <select value={tmpKat} onChange={e=>setTmpKat(e.target.value)}
              style={{ width:"100%", padding:"13px 40px 13px 16px", fontSize:16, border:"2px solid #e0e0e0", borderRadius:10, background:"#fafafa", color:"#1a1a1a", outline:"none", fontFamily:"'Lora', serif", appearance:"none", WebkitAppearance:"none" }}>
              {KATEGORIJE.map(k=><option key={k.id} value={k.id}>{k.emoji} {k.label}</option>)}
            </select>
            <span style={{ position:"absolute", right:14, top:"50%", transform:"translateY(-50%)", pointerEvents:"none", fontSize:16 }}>▾</span>
          </div>
        </div>

        <div style={{ marginBottom:28 }}>
          <label style={{ display:"block", fontSize:12, fontWeight:700, color:"#555", marginBottom:8, textTransform:"uppercase", letterSpacing:0.5, fontFamily:"'Lora', serif" }}>Grad ili mjesto</label>
          <div style={{ position:"relative" }}>
            <span style={{ position:"absolute", left:13, top:"50%", transform:"translateY(-50%)", fontSize:16, pointerEvents:"none" }}>📍</span>
            <input value={tmpLok} onChange={e=>setTmpLok(e.target.value)} placeholder="Npr. Knin, Šibenik, Split..."
              style={{ width:"100%", padding:"13px 40px 13px 38px", fontSize:16, border:"2px solid #e0e0e0", borderRadius:10, background:"#fafafa", color:"#1a1a1a", outline:"none", fontFamily:"'Lora', serif", boxSizing:"border-box" }}/>
            {tmpLok && <button onClick={()=>setTmpLok("")} style={{ position:"absolute", right:12, top:"50%", transform:"translateY(-50%)", background:"#e0e0e0", border:"none", borderRadius:"50%", width:24, height:24, cursor:"pointer", fontSize:12 }}>✕</button>}
          </div>
        </div>

        <div style={{ display:"flex", gap:10 }}>
          <button onClick={resetiraj} style={{ flex:1, padding:"14px", borderRadius:10, border:"2px solid #e0e0e0", background:"transparent", cursor:"pointer", fontSize:15, fontWeight:600, color:"#666", fontFamily:"'Lora', serif" }}>Poništi</button>
          <button onClick={primijeni} style={{ flex:2, padding:"14px", borderRadius:10, border:"none", background:"#d4a843", color:"#fff", cursor:"pointer", fontSize:16, fontWeight:700, fontFamily:"'Playfair Display', serif", boxShadow:"0 4px 14px rgba(212,168,67,0.4)" }}>
            Primijeni filtere
          </button>
        </div>
      </div>
    </div>
  );
}

// ══════════════════════════════════════════════════════════════════
//  CUSTOM KATEGORIJA DROPDOWN
// ══════════════════════════════════════════════════════════════════
function KatDropdown({ value, onChange, tamna = false }) {
  const [otvoren, setOtvoren] = useState(false);
  const aktKat = KATEGORIJE.find(k => k.id === value) || KATEGORIJE[0];
  const ref = useRef(null);

  useEffect(() => {
    const klik = (e) => { if (ref.current && !ref.current.contains(e.target)) setOtvoren(false); };
    document.addEventListener("mousedown", klik);
    return () => document.removeEventListener("mousedown", klik);
  }, []);

  const odaberi = (id) => { onChange(id); setOtvoren(false); };

  const aktivna = value !== "sve";

  return (
    <div ref={ref} style={{ position:"relative", flexShrink:0, minWidth:160 }}>
      {/* Trigger gumb */}
      <button
        onClick={() => setOtvoren(!otvoren)}
        style={{
          width: "100%",
          padding: "11px 36px 11px 14px",
          borderRadius: 10,
          border: aktivna ? "2px solid #d4a843" : tamna ? "2px solid rgba(212,168,67,0.3)" : "2px solid #e0e0e0",
          background: aktivna ? "rgba(212,168,67,0.22)" : tamna ? "rgba(255,255,255,0.1)" : "#fafafa",
          color: aktivna ? "#d4a843" : tamna ? "rgba(245,240,224,0.8)" : "#555",
          fontSize: 14,
          fontWeight: aktivna ? 700 : 500,
          fontFamily: "'Lora', serif",
          cursor: "pointer",
          textAlign: "left",
          whiteSpace: "nowrap",
          outline: "none",
          display: "flex",
          alignItems: "center",
          gap: 7,
        }}
      >
        <span style={{ fontSize: 15 }}>{aktKat.emoji}</span>
        <span style={{ flex:1 }}>{aktKat.label}</span>
        <span style={{
          position: "absolute", right: 12, top: "50%", transform: `translateY(-50%) rotate(${otvoren ? 180 : 0}deg)`,
          fontSize: 11, opacity: 0.6, transition: "transform 0.2s",
          color: tamna ? "rgba(245,240,224,0.6)" : "#888",
        }}>▾</span>
      </button>

      {/* Dropdown lista */}
      {otvoren && (
        <div style={{
          position: "absolute",
          top: "calc(100% + 6px)",
          right: 0,
          zIndex: 500,
          background: "#1a2744",
          borderRadius: 12,
          border: "1px solid rgba(212,168,67,0.2)",
          boxShadow: "0 12px 40px rgba(0,0,0,0.35)",
          overflow: "hidden",
          minWidth: 210,
          maxHeight: 380,
          overflowY: "auto",
        }}>
          {KATEGORIJE.map((k, i) => (
            <button
              key={k.id}
              onClick={() => odaberi(k.id)}
              style={{
                width: "100%",
                padding: "11px 16px",
                border: "none",
                borderTop: i > 0 ? "1px solid rgba(255,255,255,0.05)" : "none",
                background: k.id === value ? "rgba(212,168,67,0.15)" : "transparent",
                color: k.id === value ? "#d4a843" : k.id === "hitno" ? "#ff6b6b" : "rgba(245,240,224,0.85)",
                fontSize: 14,
                fontWeight: k.id === value ? 700 : 400,
                fontFamily: "'Lora', serif",
                cursor: "pointer",
                textAlign: "left",
                display: "flex",
                alignItems: "center",
                gap: 10,
                transition: "background 0.12s",
              }}
              onMouseEnter={e => { if (k.id !== value) e.currentTarget.style.background = "rgba(255,255,255,0.06)"; }}
              onMouseLeave={e => { if (k.id !== value) e.currentTarget.style.background = "transparent"; }}
            >
              <span style={{ fontSize: 17, width: 24, textAlign: "center" }}>{k.emoji}</span>
              <span>{k.label}</span>
              {k.id === value && <span style={{ marginLeft: "auto", fontSize: 12, opacity: 0.7 }}>✓</span>}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

// ══════════════════════════════════════════════════════════════════
//  COOKIE BANNER
// ══════════════════════════════════════════════════════════════════
function CookieBanner({ onPrivatnost, onUvjeti }) {
  const [skriven, setSkriven] = useState(() => localStorage.getItem("bo_cookies") === "1");

  if (skriven) return null;

  const prihvati = () => { localStorage.setItem("bo_cookies", "1"); setSkriven(true); };

  return (
    <div style={{
      position: "fixed", bottom: 0, left: 0, right: 0,
      background: "#1a2744", borderTop: "3px solid #d4a843",
      padding: "14px 20px", zIndex: 4000,
      display: "flex", alignItems: "center", gap: 16, flexWrap: "wrap",
      boxShadow: "0 -4px 20px rgba(0,0,0,0.3)",
    }}>
      <div style={{ flex:1, minWidth:240 }}>
        <p style={{ margin:0, fontSize:13, color:"rgba(245,240,224,0.8)", fontFamily:"'Lora', serif", lineHeight:1.5 }}>
          🍪 Koristimo kolačiće za poboljšanje iskustva. Nastavkom korištenja pristajete na našu{" "}
          <button onClick={onPrivatnost} style={{ background:"none", border:"none", color:"#d4a843", cursor:"pointer", fontSize:13, fontFamily:"'Lora', serif", textDecoration:"underline", padding:0 }}>Politiku privatnosti</button>
          {" "}i{" "}
          <button onClick={onUvjeti} style={{ background:"none", border:"none", color:"#d4a843", cursor:"pointer", fontSize:13, fontFamily:"'Lora', serif", textDecoration:"underline", padding:0 }}>Uvjete korištenja</button>.
        </p>
      </div>
      <button onClick={prihvati} style={{ padding:"9px 22px", borderRadius:8, border:"none", background:"#d4a843", color:"#fff", fontSize:13, fontWeight:700, cursor:"pointer", fontFamily:"'Lora', serif", whiteSpace:"nowrap", flexShrink:0 }}>
        Prihvaćam
      </button>
    </div>
  );
}

// ══════════════════════════════════════════════════════════════════
//  POLITIKA PRIVATNOSTI
// ══════════════════════════════════════════════════════════════════
function PolitikaPrivatnosti({ onNazad }) {
  return (
    <div style={{ position:"fixed", inset:0, background:"rgba(0,0,0,0.6)", backdropFilter:"blur(4px)", zIndex:3500, display:"flex", alignItems:"center", justifyContent:"center", padding:16 }} onClick={onNazad}>
      <div onClick={e=>e.stopPropagation()} style={{ background:"#fff", borderRadius:14, width:"100%", maxWidth:680, maxHeight:"88vh", overflow:"hidden", display:"flex", flexDirection:"column", boxShadow:"0 24px 80px rgba(0,0,0,0.35)" }}>
        <div style={{ background:"#1a2744", padding:"14px 20px", display:"flex", alignItems:"center", justifyContent:"space-between", flexShrink:0 }}>
          <h2 style={{ color:"#f5f0e0", fontSize:18, fontWeight:700, fontFamily:"'Playfair Display', serif", margin:0 }}>Politika privatnosti</h2>
          <button onClick={onNazad} style={{ background:"rgba(255,255,255,0.1)", border:"none", borderRadius:"50%", width:32, height:32, color:"#f5f0e0", fontSize:16, cursor:"pointer" }}>✕</button>
        </div>
        <div style={{ overflowY:"auto", padding:"24px 28px 32px" }}>
        <p style={{ fontSize:12, color:"#aaa", fontFamily:"'Lora', serif", marginBottom:24 }}>Zadnja izmjena: {new Date().toLocaleDateString("hr-HR")}</p>
        <div style={{ fontSize:26, display:"none" }}>Politika privatnosti</div>
        <p style={{ fontSize:13, color:"#aaa", fontFamily:"'Lora', serif", marginBottom:28 }}>Zadnja izmjena: {new Date().toLocaleDateString("hr-HR")}</p>

        {[
          { naslov:"1. Prikupljanje podataka", tekst:"Brzi Oglasi prikuplja samo podatke koje korisnik dobrovoljno unosi pri objavi oglasa: naslov, opis, lokacija, kategorija, broj mobitela i po izboru email adresa i fotografije. Ne prikupljamo podatke o identitetu korisnika niti tražimo registraciju." },
          { naslov:"2. Korištenje podataka", tekst:"Uneseni podaci koriste se isključivo za prikaz oglasa na platformi. Broj mobitela je skriven do klika i vidljiv samo osobama koje ga aktivno zatraže. Email adresa, ako je unesena, vidljiva je na stranici oglasa." },
          { naslov:"3. Kolačići (cookies)", tekst:"Koristimo tehničke kolačiće neophodne za rad stranice (pohrana postavki, sprječavanje spam objava). Ne koristimo kolačiće za praćenje ili profiliranje korisnika." },
          { naslov:"4. Dijeljenje podataka", tekst:"Vaše podatke ne prodajemo, ne iznajmljujemo niti dijelimo s trećim stranama, osim ako to zahtijeva zakon ili pravosudno tijelo." },
          { naslov:"5. Pohrana i brisanje", tekst:"Oglasi se čuvaju dok ih oglašivač ne obriše ili dok ne istekne rok trajanja. Za brisanje oglasa koristite link za brisanje koji ste dobili pri objavi. Za sva pitanja pišite na info@brzioglasi.hr." },
          { naslov:"6. Vaša prava (GDPR)", tekst:"Imate pravo pristupa, ispravka i brisanja svojih podataka. Budući da ne tražimo registraciju, brisanje oglasa automatski uklanja sve vaše podatke s platforme." },
          { naslov:"7. Kontakt", tekst:"Za pitanja vezana uz privatnost: info@brzioglasi.hr" },
        ].map(({ naslov, tekst }) => (
          <div key={naslov} style={{ marginBottom:22 }}>
            <h3 style={{ fontSize:16, fontWeight:700, color:"#1a2744", fontFamily:"'Playfair Display', serif", marginBottom:8 }}>{naslov}</h3>
            <p style={{ fontSize:14, color:"#555", fontFamily:"'Lora', serif", lineHeight:1.7, margin:0 }}>{tekst}</p>
          </div>
        ))}
        </div>
      </div>
    </div>
  );
}

// ══════════════════════════════════════════════════════════════════
//  UVJETI KORIŠTENJA
// ══════════════════════════════════════════════════════════════════
function UvjetiKoristenja({ onNazad }) {
  return (
    <div style={{ position:"fixed", inset:0, background:"rgba(0,0,0,0.6)", backdropFilter:"blur(4px)", zIndex:3500, display:"flex", alignItems:"center", justifyContent:"center", padding:16 }} onClick={onNazad}>
      <div onClick={e=>e.stopPropagation()} style={{ background:"#fff", borderRadius:14, width:"100%", maxWidth:680, maxHeight:"88vh", overflow:"hidden", display:"flex", flexDirection:"column", boxShadow:"0 24px 80px rgba(0,0,0,0.35)" }}>
        <div style={{ background:"#1a2744", padding:"14px 20px", display:"flex", alignItems:"center", justifyContent:"space-between", flexShrink:0 }}>
          <h2 style={{ color:"#f5f0e0", fontSize:18, fontWeight:700, fontFamily:"'Playfair Display', serif", margin:0 }}>Uvjeti korištenja</h2>
          <button onClick={onNazad} style={{ background:"rgba(255,255,255,0.1)", border:"none", borderRadius:"50%", width:32, height:32, color:"#f5f0e0", fontSize:16, cursor:"pointer" }}>✕</button>
        </div>
        <div style={{ overflowY:"auto", padding:"24px 28px 32px" }}>
        <p style={{ fontSize:12, color:"#aaa", fontFamily:"'Lora', serif", marginBottom:24 }}>Zadnja izmjena: {new Date().toLocaleDateString("hr-HR")}</p>
        <div style={{ fontSize:26, display:"none" }}>Uvjeti korištenja</div>
        <p style={{ fontSize:13, color:"#aaa", fontFamily:"'Lora', serif", marginBottom:28 }}>Zadnja izmjena: {new Date().toLocaleDateString("hr-HR")}</p>

        {[
          { naslov:"1. Prihvaćanje uvjeta", tekst:"Korištenjem platforme Brzi Oglasi prihvaćate ove uvjete korištenja. Ako se ne slažete s uvjetima, molimo vas da ne koristite platformu." },
          { naslov:"2. Korištenje platforme", tekst:"Brzi Oglasi je platforma za objavu oglasa namijenjena fizičkim osobama i poslovnim subjektima. Zabranjena je objava oglasa koji su nezakoniti, uvredljivi, lažni ili koji narušavaju prava trećih osoba." },
          { naslov:"3. Zabranjen sadržaj", tekst:"Zabranjeno je objavljivati oglase koji sadrže: ilegalne proizvode ili usluge, erotski sadržaj, lažne ili obmanjujuće informacije, sadržaj koji krši autorska prava, te osobne podatke trećih osoba bez njihovog pristanka." },
          { naslov:"4. Odgovornost korisnika", tekst:"Korisnik je u potpunosti odgovoran za sadržaj koji objavljuje. Brzi Oglasi ne odgovara za točnost informacija u oglasima niti za transakcije između korisnika." },
          { naslov:"5. Plaćeni dodaci", tekst:"Opcije HITNO (1,50 €/24h), Live traka (3 €/tjedan) i Oglas do prodaje (2,99 €) su dobrovoljni plaćeni dodaci. Uplata se vrši putem Revolut linka navedenog u potvrdi objave. Brzi Oglasi zadržava pravo ukloniti oglas ako uplata nije verificirana." },
          { naslov:"6. Moderacija", tekst:"Brzi Oglasi zadržava pravo ukloniti oglase koji krše ove uvjete bez prethodne obavijesti. Korisnici mogu prijaviti neprimjerene oglase putem info@brzioglasi.hr." },
          { naslov:"7. Dostupnost", tekst:"Nastojimo osigurati neprekidnu dostupnost platforme, ali ne jamčimo 100% uptime. Brzi Oglasi ne odgovara za gubitke nastale zbog privremene nedostupnosti." },
          { naslov:"8. Izmjene uvjeta", tekst:"Zadržavamo pravo izmjene ovih uvjeta. O značajnim izmjenama obavijestit ćemo putem obavijesti na platformi." },
          { naslov:"9. Kontakt", tekst:"Za pitanja: info@brzioglasi.hr" },
        ].map(({ naslov, tekst }) => (
          <div key={naslov} style={{ marginBottom:22 }}>
            <h3 style={{ fontSize:16, fontWeight:700, color:"#1a2744", fontFamily:"'Playfair Display', serif", marginBottom:8 }}>{naslov}</h3>
            <p style={{ fontSize:14, color:"#555", fontFamily:"'Lora', serif", lineHeight:1.7, margin:0 }}>{tekst}</p>
          </div>
        ))}
        </div>
      </div>
    </div>
  );
}

// ══════════════════════════════════════════════════════════════════
//  ADMIN PANEL
// ══════════════════════════════════════════════════════════════════
const ADMIN_LOZINKA = "brzioglasi2024"; // ← promijeni ovo!

function AdminPanel({ oglasi, onObrisi, onZatvori }) {
  const [lozinka, setLozinka] = useState("");
  const [prijavljen, setPrijavljen] = useState(false);
  const [filter, setFilter] = useState("");
  const [potvrda, setPotvrda] = useState(null);

  const prijava = () => {
    if (lozinka === ADMIN_LOZINKA) setPrijavljen(true);
    else alert("Pogrešna lozinka.");
  };

  const filtrirani = oglasi.filter(o =>
    o.naslov.toLowerCase().includes(filter.toLowerCase()) ||
    o.lokacija.toLowerCase().includes(filter.toLowerCase())
  );

  return (
    <div style={{ position:"fixed", inset:0, background:"rgba(0,0,0,0.8)", backdropFilter:"blur(4px)", zIndex:3000, display:"flex", alignItems:"center", justifyContent:"center", padding:16 }}>
      <div style={{ background:"#fff", borderRadius:16, width:"100%", maxWidth:700, maxHeight:"90vh", overflow:"hidden", display:"flex", flexDirection:"column", boxShadow:"0 24px 80px rgba(0,0,0,0.4)" }}>

        {/* Header */}
        <div style={{ background:"#1a2744", padding:"16px 20px", display:"flex", alignItems:"center", justifyContent:"space-between" }}>
          <div>
            <div style={{ color:"#d4a843", fontSize:12, fontWeight:700, fontFamily:"'Lora', serif", letterSpacing:1, textTransform:"uppercase" }}>Admin Panel</div>
            <div style={{ color:"#f5f0e0", fontSize:18, fontWeight:700, fontFamily:"'Playfair Display', serif" }}>Brzi Oglasi — Moderacija</div>
          </div>
          <button onClick={onZatvori} style={{ background:"rgba(255,255,255,0.1)", border:"none", borderRadius:"50%", width:34, height:34, color:"#f5f0e0", fontSize:18, cursor:"pointer" }}>✕</button>
        </div>

        {!prijavljen ? (
          /* Login forma */
          <div style={{ padding:32, display:"flex", flexDirection:"column", gap:16, alignItems:"center" }}>
            <div style={{ fontSize:40 }}>🔐</div>
            <div style={{ fontSize:18, fontWeight:700, color:"#1a1a1a", fontFamily:"'Playfair Display', serif" }}>Admin pristup</div>
            <input
              type="password"
              value={lozinka}
              onChange={e => setLozinka(e.target.value)}
              onKeyDown={e => e.key === "Enter" && prijava()}
              placeholder="Unesite lozinku"
              style={{ width:"100%", maxWidth:320, padding:"12px 16px", fontSize:16, border:"2px solid #e0e0e0", borderRadius:10, outline:"none", fontFamily:"'Lora', serif", textAlign:"center", letterSpacing:2 }}
            />
            <button onClick={prijava} style={{ padding:"12px 32px", borderRadius:10, border:"none", background:"#1a2744", color:"#fff", fontSize:15, fontWeight:700, cursor:"pointer", fontFamily:"'Lora', serif" }}>
              Prijavi se
            </button>
          </div>
        ) : (
          /* Oglasi lista */
          <div style={{ display:"flex", flexDirection:"column", flex:1, overflow:"hidden" }}>
            {/* Traka s filterom */}
            <div style={{ padding:"12px 20px", borderBottom:"1px solid #eee", display:"flex", alignItems:"center", gap:12 }}>
              <input
                value={filter}
                onChange={e => setFilter(e.target.value)}
                placeholder="🔍 Pretraži oglase..."
                style={{ flex:1, padding:"9px 14px", fontSize:14, border:"1px solid #e0e0e0", borderRadius:8, outline:"none", fontFamily:"'Lora', serif" }}
              />
              <div style={{ fontSize:13, color:"#888", fontFamily:"'Lora', serif", whiteSpace:"nowrap" }}>
                {filtrirani.length} oglasa
              </div>
            </div>

            {/* Lista oglasa */}
            <div style={{ overflowY:"auto", flex:1 }}>
              {filtrirani.length === 0 ? (
                <div style={{ padding:40, textAlign:"center", color:"#aaa", fontFamily:"'Lora', serif" }}>Nema oglasa</div>
              ) : filtrirani.map(o => (
                <div key={o.id} style={{ padding:"12px 20px", borderBottom:"1px solid #f0f0f0", display:"flex", alignItems:"flex-start", gap:12, background: potvrda===o.id?"#fff5f5":"#fff" }}>
                  {/* Slika */}
                  {o.slike?.[0]
                    ? <img src={o.slike[0]} alt="" style={{ width:52, height:52, objectFit:"cover", borderRadius:6, flexShrink:0 }}/>
                    : <div style={{ width:52, height:52, background:"#f0f0f0", borderRadius:6, flexShrink:0, display:"flex", alignItems:"center", justifyContent:"center", fontSize:20 }}>📷</div>
                  }
                  {/* Info */}
                  <div style={{ flex:1, minWidth:0 }}>
                    <div style={{ fontSize:14, fontWeight:700, color:"#1a1a1a", fontFamily:"'Playfair Display', serif", marginBottom:2 }}>{o.naslov}</div>
                    <div style={{ fontSize:12, color:"#888", fontFamily:"'Lora', serif" }}>
                      📍 {o.lokacija} · {o.kategorija} · 👁 {o.pregledi||0} pregleda
                      {o.hitno && <span style={{ color:"#e53935", marginLeft:6 }}>🔥 HITNO</span>}
                    </div>
                    <div style={{ fontSize:11, color:"#bbb", fontFamily:"'Lora', serif", marginTop:2 }}>Tel: {o.telefon} {o.email ? `· ${o.email}` : ""}</div>
                  </div>
                  {/* Akcije */}
                  <div style={{ flexShrink:0 }}>
                    {potvrda === o.id ? (
                      <div style={{ display:"flex", gap:6 }}>
                        <button onClick={() => { onObrisi(o.id); setPotvrda(null); }} style={{ padding:"6px 10px", borderRadius:6, border:"none", background:"#e53935", color:"#fff", fontSize:12, fontWeight:700, cursor:"pointer" }}>Obriši</button>
                        <button onClick={() => setPotvrda(null)} style={{ padding:"6px 10px", borderRadius:6, border:"1px solid #ccc", background:"transparent", fontSize:12, cursor:"pointer" }}>Odustani</button>
                      </div>
                    ) : (
                      <button onClick={() => setPotvrda(o.id)} style={{ padding:"6px 12px", borderRadius:6, border:"1px solid #ffcdd2", background:"#fff5f5", color:"#e53935", fontSize:12, fontWeight:600, cursor:"pointer", fontFamily:"'Lora', serif" }}>
                        Obriši
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ══════════════════════════════════════════════════════════════════
//  HERO USP POPUP — prikazuje se jednom pri prvoj posjeti
// ══════════════════════════════════════════════════════════════════
function HeroPopup({ onObjavi, onZatvori }) {
  return (
    <div
      style={{
        position: "fixed", inset: 0,
        background: "rgba(10,18,40,0.75)",
        backdropFilter: "blur(6px)",
        zIndex: 2000,
        display: "flex", alignItems: "center", justifyContent: "center",
        padding: 20,
      }}
      onClick={onZatvori}
    >
      <div
        onClick={e => e.stopPropagation()}
        style={{
          background: "linear-gradient(145deg, #1a2744 0%, #243560 100%)",
          borderRadius: 16,
          padding: "32px 28px 28px",
          maxWidth: 480, width: "100%",
          position: "relative",
          boxShadow: "0 24px 80px rgba(0,0,0,0.5)",
          border: "1px solid rgba(212,168,67,0.2)",
          overflow: "hidden",
        }}
      >
        {/* Dekorativni krug */}
        <div style={{ position:"absolute", right:-40, top:-40, width:180, height:180, borderRadius:"50%", background:"rgba(212,168,67,0.06)", pointerEvents:"none" }}/>

        {/* Zatvori */}
        <button
          onClick={onZatvori}
          style={{
            position: "absolute", top: 14, right: 14,
            background: "rgba(255,255,255,0.1)", border: "none",
            width: 30, height: 30, borderRadius: "50%",
            color: "rgba(245,240,224,0.6)", fontSize: 16,
            cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center",
          }}
        >✕</button>

        {/* Headline */}
        <div style={{ marginBottom: 20 }}>
          <div style={{ fontSize: 11, fontWeight: 700, color: "#d4a843", fontFamily: "'Lora', serif", letterSpacing: 2, textTransform: "uppercase", marginBottom: 10, opacity: 0.8 }}>
            Zašto Brzi Oglasi?
          </div>
          <h2 style={{
            fontSize: 26, fontWeight: 700, color: "#f5f0e0",
            fontFamily: "'Playfair Display', serif",
            lineHeight: 1.25, margin: "0 0 10px",
          }}>
            Objavi jednom.{" "}
            <span style={{ color: "#d4a843" }}>Nađi kupca brzo.</span>
          </h2>
          <p style={{
            fontSize: 14, color: "rgba(245,240,224,0.6)",
            fontFamily: "'Lora', serif", margin: 0, lineHeight: 1.6,
          }}>
            Na ostalim oglasnicima oglas moraš stalno obnavljati ili pada u zaborav.
            Ovdje stoji dok ga ne prodaš.
          </p>
        </div>

        {/* Tri prednosti */}
        <div style={{ display: "flex", flexDirection: "column", gap: 10, marginBottom: 20 }}>
          {[
            { icon: "📍", txt: "Brzo. Lokalno. Besplatno." },
            { icon: "🔒", txt: "Tvoj broj vidljiv samo zainteresiranima" },
            { icon: "📌", txt: "Objavi bez registracije — odmah si na ploči" },
          ].map(({ icon, txt }) => (
            <div key={txt} style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <span style={{ fontSize: 18, flexShrink: 0 }}>{icon}</span>
              <span style={{ fontSize: 13, color: "rgba(245,240,224,0.7)", fontFamily: "'Lora', serif" }}>{txt}</span>
            </div>
          ))}
        </div>

        {/* Social proof */}
        <div style={{
          background: "rgba(255,255,255,0.05)",
          border: "1px solid rgba(212,168,67,0.15)",
          borderRadius: 10, padding: "11px 14px",
          marginBottom: 20,
        }}>
          <p style={{ fontSize: 13, color: "rgba(245,240,224,0.65)", fontFamily: "'Lora', serif", margin: 0, lineHeight: 1.5, fontStyle: "italic" }}>
            ✅ <strong style={{ color: "#d4a843", fontStyle: "normal" }}>Marko iz Knina</strong> prodao bicikl za <strong style={{ color: "#f5f0e0", fontStyle: "normal" }}>pola dana</strong> — bez ijednog repostanja.
          </p>
        </div>

        {/* CTA */}
        <div style={{ display: "flex", gap: 10 }}>
          <button
            onClick={onZatvori}
            style={{
              flex: 1, padding: "12px",
              borderRadius: 8, border: "1px solid rgba(245,240,224,0.15)",
              background: "transparent", color: "rgba(245,240,224,0.5)",
              fontSize: 13, cursor: "pointer", fontFamily: "'Lora', serif",
            }}
          >
            Samo pregledaj
          </button>
          <button
            onClick={() => { onObjavi(); onZatvori(); }}
            style={{
              flex: 2, padding: "12px",
              borderRadius: 8, border: "none",
              background: "#d4a843", color: "#fff",
              fontSize: 14, fontWeight: 700,
              fontFamily: "'Playfair Display', serif",
              cursor: "pointer",
              boxShadow: "0 4px 14px rgba(212,168,67,0.4)",
              letterSpacing: 0.3,
            }}
            onMouseEnter={e => e.currentTarget.style.opacity = "0.9"}
            onMouseLeave={e => e.currentTarget.style.opacity = "1"}
          >
            📌 Objavi oglas →
          </button>
        </div>
      </div>
    </div>
  );
}

// ══════════════════════════════════════════════════════════════════
//  GLAVNA APLIKACIJA
// ══════════════════════════════════════════════════════════════════
export default function App() {
  const [oglasi, setOglasi]                 = useState(MOCK);
  const [aktivnaKat, setAktivnaKat]         = useState("sve");
  const [lokacijaFilter, setLokacijaFilter] = useState("");
  const [pretraga, setPretraga]             = useState("");
  const [stranica, setStranica]             = useState("glavna");
  const [odabrani, setOdabrani]             = useState(null);
  const [showForma, setShowForma]           = useState(false);
  const [showPotvrda, setShowPotvrda]       = useState(false);
  const [deleteToken, setDeleteToken]         = useState("");
  const [showProdano, setShowProdano]         = useState(null);
  const [isMobile, setIsMobile]             = useState(false);
  const [showSearch, setShowSearch]           = useState(false);
  const [showHero, setShowHero]               = useState(true);
  const [showAdmin, setShowAdmin]             = useState(false);
  const [showPrivatnost, setShowPrivatnost]   = useState(false);
  const [showUvjeti, setShowUvjeti]           = useState(false);

  useEffect(() => {
    setIsMobile(window.innerWidth < 640);
    const fn = () => setIsMobile(window.innerWidth < 640);
    window.addEventListener("resize", fn);

    // Provjeri URL za token brisanja
    const params = new URLSearchParams(window.location.search);
    const token  = params.get("obrisi");
    if (token) {
      setOglasi(prev => {
        const postoji = prev.some(o => o.deleteToken === token);
        if (postoji) {
          window.history.replaceState({}, "", "/");
          setTimeout(() => alert("✅ Vaš oglas je uspješno obrisan."), 100);
          return prev.filter(o => o.deleteToken !== token);
        }
        setTimeout(() => alert("⚠️ Oglas nije pronađen ili je već obrisan."), 100);
        return prev;
      });
    }

    return () => window.removeEventListener("resize", fn);
  }, []);

  const filtrirani = useMemo(() => oglasi.filter(o => {
    if (aktivnaKat === "hitno" && !o.hitno) return false;
    if (aktivnaKat !== "sve" && aktivnaKat !== "hitno" && o.kategorija !== aktivnaKat) return false;
    if (lokacijaFilter && !o.lokacija.toLowerCase().includes(lokacijaFilter.toLowerCase())) return false;
    const q = pretraga.toLowerCase().trim();
    if (q && !o.naslov.toLowerCase().includes(q) && !o.opis.toLowerCase().includes(q) && !o.lokacija.toLowerCase().includes(q)) return false;
    return true;
  }), [oglasi, aktivnaKat, lokacijaFilter, pretraga]);

  const hitniOglasi    = oglasi.filter(o => o.hitno && (!o.hitnoIstice || new Date(o.hitnoIstice) > new Date()));

  const otvoriOglas = (oglas) => { setOdabrani({...oglas, pregledi:(oglas.pregledi||0)+1}); setOglasi(prev=>prev.map(o=>o.id===oglas.id?{...o,pregledi:(o.pregledi||0)+1}:o)); setStranica("detalji"); window.scrollTo(0,0); };
  const adminObrisi = (id) => setOglasi(prev => prev.filter(o => o.id !== id));

  const oznakiProdano = (oglas) => {
    setOglasi(prev => prev.map(o => o.id === oglas.id ? {...o, prodano: true} : o));
    setOdabrani(prev => prev ? {...prev, prodano: true} : prev);
    setShowProdano(null);
  };
  const dodajOglas  = (oglas) => { const token = generirajToken(); setOglasi(o => [{...oglas, deleteToken: token},...o]); setDeleteToken(token); setShowPotvrda(true); setStranica("glavna"); };
  const resetSve    = ()      => { setAktivnaKat("sve"); setLokacijaFilter(""); setPretraga(""); setStranica("glavna"); window.scrollTo(0,0); };

  const naslovSekcije = aktivnaKat === "sve" ? "Svi oglasi"
    : aktivnaKat === "hitno" ? "🔥 Hitno danas"
    : `${katInfo(aktivnaKat).emoji} ${katInfo(aktivnaKat).label}`;

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Caveat:wght@600;700&family=Patrick+Hand&family=Kalam:wght@400;700&family=Indie+Flower&display=swap');
        *, *::before, *::after { box-sizing:border-box; margin:0; padding:0; }
        html { scroll-behavior:smooth; }
        body {
          background: #f5f7ff;
          min-height:100vh; -webkit-font-smoothing:antialiased;
        }
        .ploca-bg {
          background-color: #f0f4ff;
          background-image:
            linear-gradient(rgba(100,130,200,0.12) 1px, transparent 1px),
            linear-gradient(90deg, transparent 94px, rgba(220,80,80,0.18) 94px, rgba(220,80,80,0.18) 96px, transparent 96px);
          background-size: 100% 28px, 100% 100%;
          background-position: 0 14px, 0 0;
        }
        ::-webkit-scrollbar { width:6px; }
        ::-webkit-scrollbar-thumb { background:rgba(100,130,200,0.35); border-radius:3px; }
        select { appearance:none; -webkit-appearance:none; cursor:pointer; }
        input[type=number]::-webkit-inner-spin-button { -webkit-appearance:none; }
        @keyframes pulse { 0%,100%{box-shadow:0 2px 8px rgba(229,57,53,0.45);} 50%{box-shadow:0 2px 18px rgba(229,57,53,0.85);} }
        @keyframes flame-flicker { 0%,100%{text-shadow:0 0 4px #ff6600,0 0 10px #ff4400,0 0 18px #ff2200;color:#cc2200;} 25%{text-shadow:0 0 6px #ffaa00,0 0 14px #ff6600,0 0 24px #ff3300;color:#ff4400;} 50%{text-shadow:0 0 3px #ff8800,0 0 8px #ff5500,0 0 14px #ff2200;color:#e83000;} 75%{text-shadow:0 0 8px #ffcc00,0 0 18px #ff7700,0 0 28px #ff3300;color:#ff5500;} }
        @keyframes flame-emoji { 0%,100%{transform:scale(1) rotate(-3deg);} 33%{transform:scale(1.18) rotate(2deg);} 66%{transform:scale(0.94) rotate(-5deg);} }
        .burning-price { display:inline-flex; align-items:center; gap:4px; background:linear-gradient(135deg,rgba(255,100,0,0.12),rgba(255,200,0,0.08)); border:1.5px solid rgba(255,80,0,0.3); border-radius:8px; padding:4px 10px; }
        .burning-price .flame-icon { font-size:15px; display:inline-block; animation:flame-emoji 0.85s ease-in-out infinite; }
        .burning-price .flame-text { font-weight:700; animation:flame-flicker 0.9s ease-in-out infinite; }
        @keyframes ticker-scroll { 0%{transform:translateX(0);} 100%{transform:translateX(-50%);} }
        .ticker-inner { display:flex; align-items:center; animation:ticker-scroll 20s linear infinite; white-space:nowrap; will-change:transform; }
        .ticker-wrap:hover .ticker-inner { animation-duration: 60s; }
        input::placeholder { color: rgba(245,240,224,0.45) !important; }
        select option { background: #1a2744; color: #f5f0e0; }
        header input, header select { color-scheme: dark; }
        @keyframes zalijepiti { from{opacity:0;transform:translateY(18px) scale(0.93);} to{opacity:1;transform:translateY(0) scale(1);} }
        .k-ani { animation: zalijepiti 0.38s cubic-bezier(.25,.8,.25,1) both; }
        .grid > div { break-inside: unset; }
        .grid { display:grid; grid-template-columns:repeat(auto-fill,minmax(155px,1fr)); gap:16px; }
        @media(max-width:560px) { .grid { columns:1; } }
      `}</style>

      {/* ══ HEADER ══ */}
      <header style={{ background:"#1a2744", borderBottom:"4px solid #d4a843", boxShadow:"0 4px 20px rgba(0,0,0,0.4)", position:"sticky", top:0, zIndex:100 }}>
        <div style={{ maxWidth:1100, margin:"0 auto", padding:"0 20px" }}>

          {/* ── LOGO + GUMBI (isti za sve veličine) ── */}
          <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", padding:"12px 0 10px", gap:12 }}>
            <div style={{ cursor:"pointer", flexShrink:0 }} onClick={resetSve}>
              <div style={{ display:"flex", alignItems:"baseline", gap:5 }}>
                <span style={{ fontSize: isMobile?18:24, lineHeight:1, marginRight:2 }}>📌</span>
                <h1 style={{ fontSize: isMobile?20:26, fontFamily:"'Playfair Display', serif", color:"#f5f0e0", lineHeight:1 }}>
                  Brzi<span style={{ color:"#d4a843" }}> Oglasi</span>
                </h1>
              </div>
              <p style={{ fontSize:10, color:"rgba(212,168,67,0.7)", letterSpacing:2, textTransform:"uppercase", fontFamily:"'Lora', serif", marginTop:2 }}>
                "Brzo. Lokalno. Besplatno."
              </p>
            </div>
            <div style={{ display:"flex", gap:8, alignItems:"center" }}>
              {!isMobile && (
                <button onClick={()=>{ setStranica("kako"); window.scrollTo(0,0); }} style={{ padding:"10px 16px", borderRadius:8, border:"2px solid rgba(212,168,67,0.4)", background:"rgba(255,255,255,0.06)", cursor:"pointer", color:"rgba(245,240,224,0.8)", fontSize:14, fontWeight:600, fontFamily:"'Lora', serif", whiteSpace:"nowrap" }}>
                  Kako objaviti <span style={{ color:"#e53935" }}>?</span>
                </button>
              )}
              <button onClick={() => setShowForma(true)} style={{ padding: isMobile?"10px 14px":"11px 22px", borderRadius:8, border:"none", background:"#d4a843", color:"#fff", cursor:"pointer", fontSize: isMobile?14:16, fontWeight:700, fontFamily:"'Playfair Display', serif", boxShadow:"0 4px 16px rgba(180,140,0,0.35)", whiteSpace:"nowrap" }}>
                {isMobile ? "📌 Objavi" : "📌 Objavi oglas"}
              </button>
            </div>
          </div>

          {/* ── TRAKA ZA PRETRAŽIVANJE ── */}
          {stranica === "glavna" && (
            isMobile ? (
              /* MOBITEL: jedna traka s ikonom */
              <div style={{ display:"flex", gap:8, marginBottom:10, alignItems:"center" }}>
                {/* Search input — puna širina */}
                <div style={{ flex:1, position:"relative" }}>
                  <span style={{ position:"absolute", left:13, top:"50%", transform:"translateY(-50%)", fontSize:15, pointerEvents:"none" }}>🔍</span>
                  <input
                    placeholder="Pretraži oglase, lokaciju, kategoriju..."
                    value={pretraga}
                    onChange={e=>{ setPretraga(e.target.value); setStranica("glavna"); }}
                    style={{ width:"100%", padding:"12px 14px 12px 38px", borderRadius:10, border:"2px solid rgba(212,168,67,0.3)", background:"rgba(255,255,255,0.08)", color:"#f5f0e0", fontSize:15, outline:"none", fontFamily:"'Lora', serif", boxSizing:"border-box" }}
                  />
                  {pretraga && (
                    <button onClick={()=>setPretraga("")} style={{ position:"absolute", right:10, top:"50%", transform:"translateY(-50%)", background:"rgba(255,255,255,0.2)", border:"none", borderRadius:"50%", width:24, height:24, cursor:"pointer", color:"#f5f0e0", fontSize:14, display:"flex", alignItems:"center", justifyContent:"center" }}>✕</button>
                  )}
                </div>
                {/* Filter gumb */}
                <button
                  onClick={() => setShowSearch(true)}
                  style={{ flexShrink:0, width:46, height:46, borderRadius:10, border: (aktivnaKat!=="sve"||lokacijaFilter)?"2px solid #d4a843":"2px solid rgba(212,168,67,0.3)", background: (aktivnaKat!=="sve"||lokacijaFilter)?"#d4a843":"rgba(255,255,255,0.08)", cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center", fontSize:20, position:"relative" }}
                >
                  {(aktivnaKat!=="sve"||lokacijaFilter) ? "🔸" : "⚙️"}
                  {(aktivnaKat!=="sve"||lokacijaFilter) && (
                    <span style={{ position:"absolute", top:-4, right:-4, background:"#e53935", color:"#fff", width:16, height:16, borderRadius:"50%", fontSize:10, fontWeight:800, display:"flex", alignItems:"center", justifyContent:"center" }}>
                      {(aktivnaKat!=="sve"?1:0)+(lokacijaFilter?1:0)}
                    </span>
                  )}
                </button>
              </div>
            ) : (
              /* DESKTOP: tri elementa u redu */
              <div style={{ display:"flex", gap:8, marginBottom:10, alignItems:"center" }}>
                <div style={{ flex:2, position:"relative", minWidth:0 }}>
                  <span style={{ position:"absolute", left:13, top:"50%", transform:"translateY(-50%)", fontSize:15, color:"rgba(245,240,224,0.5)", pointerEvents:"none" }}>🔍</span>
                  <input
                    placeholder="Pretraži oglase..."
                    value={pretraga}
                    onChange={e=>{ setPretraga(e.target.value); setStranica("glavna"); }}
                    style={{ width:"100%", padding:"11px 14px 11px 36px", borderRadius:10, border:"2px solid rgba(212,168,67,0.3)", background:"rgba(255,255,255,0.08)", color:"#f5f0e0", fontSize:15, outline:"none", fontFamily:"'Lora', serif", boxSizing:"border-box" }}
                  />
                </div>
                <div style={{ flex:1, position:"relative", minWidth:0 }}>
                  <span style={{ position:"absolute", left:12, top:"50%", transform:"translateY(-50%)", fontSize:14, pointerEvents:"none" }}>📍</span>
                  <input
                    value={lokacijaFilter}
                    onChange={e=>setLokacijaFilter(e.target.value)}
                    placeholder="Grad ili mjesto"
                    style={{ width:"100%", padding:"11px 14px 11px 30px", borderRadius:10, border: lokacijaFilter?"2px solid #d4a843":"2px solid rgba(212,168,67,0.3)", background:"rgba(255,255,255,0.1)", color:"#f5f0e0", fontSize:15, outline:"none", fontFamily:"'Lora', serif", boxSizing:"border-box" }}
                  />
                </div>
                <KatDropdown value={aktivnaKat} onChange={setAktivnaKat} tamna={true}/>
              </div>
            )
          )}

        </div>
      </header>

      {/* ══ TICKER ══ */}
      {stranica === "glavna" && <Ticker oglasi={oglasi} onOtvori={otvoriOglas}/>}

      {/* ══ SADRŽAJ ══ */}
      <main className="ploca-bg" style={{ width:"100%" }}>
        <div style={{ maxWidth:1100, margin:"0 auto", padding:"0 20px" }}>

        {showPrivatnost && <PolitikaPrivatnosti onNazad={()=>setShowPrivatnost(false)}/>}
      {showUvjeti    && <UvjetiKoristenja onNazad={()=>setShowUvjeti(false)}/>}
      {stranica === "detalji" && odabrani && <DetaljiOglasa oglas={odabrani} onNazad={()=>{ setStranica("glavna"); window.scrollTo(0,0); }} onProdano={(o)=>setShowProdano(o)}/>}
        {stranica === "kako"    && <KakoObjaviti onNazad={()=>{ setStranica("glavna"); window.scrollTo(0,0); }}/>}

        {stranica === "glavna" && (
          <div style={{ padding:"28px 0 80px" }}>

            {/* Hero sada je popup — vidi modali na dnu */}

            {/* TV Banner — plaćeni oglasi */}
            {!pretraga && !lokacijaFilter && aktivnaKat === "sve" && (
              <TvBanner onObjavi={() => setShowForma(true)}/>
            )}

            {/* 🔥 Hitno sekcija — uvijek vidljiva na vrhu ako ima hitnih */}
            {aktivnaKat !== "hitno" && hitniOglasi.length > 0 && !pretraga && !lokacijaFilter && (
              <div style={{ marginBottom:36 }}>
                <div style={{ display:"flex", alignItems:"center", gap:12, marginBottom:18 }}>
                  <div style={{ flex:1, height:2, background:"linear-gradient(to right, #e53935, transparent)", marginRight:8 }}/>
                  <span style={{ fontSize:17, fontWeight:700, color:"#e53935", fontFamily:"'Playfair Display', serif", whiteSpace:"nowrap", textShadow:"1px 1px 3px rgba(0,0,0,0.2)" }}>
                    🔥 Hitno danas
                  </span>
                  <button onClick={() => setAktivnaKat("hitno")} style={{ fontSize:13, color:"#e53935", background:"transparent", border:"1px solid #e53935", borderRadius:20, padding:"3px 10px", cursor:"pointer", fontFamily:"'Lora', serif", fontWeight:600, whiteSpace:"nowrap" }}>
                    Vidi sve →
                  </button>
                  <div style={{ flex:1, height:2, background:"linear-gradient(to left, #e53935, transparent)" }}/>
                </div>
                {/* Hitni oglasi — uniformna veličina, max 3 u redu */}
                <div style={{ display:"grid", gridTemplateColumns: isMobile ? "1fr" : `repeat(${Math.min(hitniOglasi.length, 3)}, minmax(0, 320px))`, gap:16, justifyContent:"start" }}>
                  {hitniOglasi.slice(0,3).map((oglas,i) => (
                    <div key={"h"+oglas.id} className="k-ani" style={{ animationDelay:`${i*0.06}s` }}>
                      <KarticaHitno oglas={oglas} onClick={otvoriOglas} isMobile={isMobile}/>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Naslov sekcije */}
            <div style={{ marginBottom:22, display:"flex", alignItems:"center", gap:12 }}>
              <div style={{ flex:1, height:1, background:"linear-gradient(to right, rgba(100,130,200,0.4), transparent)" }}/>
              <h2 style={{ fontSize:19, color:"#2c3e6e", fontFamily:"'Playfair Display', serif", whiteSpace:"nowrap" }}>
                {naslovSekcije}
                <span style={{ fontSize:14, fontWeight:400, marginLeft:10, opacity:0.75 }}>({filtrirani.length} {filtrirani.length===1?"oglas":"oglasa"})</span>
              </h2>
              <div style={{ flex:1, height:1, background:"linear-gradient(to left, rgba(100,130,200,0.4), transparent)" }}/>
            </div>

            {filtrirani.length === 0 ? (
              <div style={{ textAlign:"center", padding:"80px 0", color:"#f5f5f5" }}>
                <div style={{ fontSize:64, marginBottom:20 }}>📭</div>
                <p style={{ fontFamily:"'Playfair Display', serif", fontSize:24, marginBottom:10, textShadow:"1px 1px 3px rgba(0,0,0,0.3)" }}>Nema oglasa</p>
                <p style={{ fontFamily:"'Lora', serif", fontSize:17, opacity:0.8, marginBottom:24 }}>Budite prvi koji objavljuje!</p>
                <button onClick={resetSve} style={{ padding:"12px 24px", borderRadius:8, border:"2px solid #ccc", background:"transparent", color:"#555", cursor:"pointer", fontSize:16, fontFamily:"'Lora', serif" }}>Poništi filtar</button>
              </div>
            ) : (
              <div className="grid">
                {filtrirani.filter(o => aktivnaKat === "hitno" || !o.hitno || (o.hitnoIstice && new Date(o.hitnoIstice) <= new Date())).map((oglas,i) => (
                  <div key={oglas.id} className="k-ani" style={{ animationDelay:`${Math.min(i*0.04,0.35)}s` }}>
                    <Kartica oglas={oglas} onClick={otvoriOglas} isMobile={isMobile}/>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
        </div>
      </main>

      {/* ══ FOOTER ══ */}
      <footer style={{ background:"#1a1a1a", borderTop:"3px solid #e0e0e0", padding:"28px 20px 0" }}>
        <div style={{ maxWidth:1100, margin:"0 auto" }}>

          {/* ☕ Donacija */}
          <div style={{ background:"rgba(255,255,255,0.05)", border:"1px solid rgba(212,168,67,0.3)", borderRadius:12, padding:"20px 24px", marginBottom:28, display:"flex", alignItems:"center", gap:20, flexWrap:"wrap" }}>
            <div style={{ fontSize:30, flexShrink:0 }}>☕</div>
            <div style={{ flex:1, minWidth:180 }}>
              <div style={{ fontSize:15, fontWeight:700, color:"#f5f5f5", fontFamily:"'Playfair Display', serif", marginBottom:4 }}>Sviđa vam se Brzi Oglasi?</div>
              <div style={{ fontSize:13, color:"rgba(245,245,245,0.5)", fontFamily:"'Lora', serif", lineHeight:1.55 }}>Stranica je besplatna i takva ostaje. Ako vam je pomogla u prodaji — kupite nam kavu. Svaki doprinos pomaže.</div>
            </div>
            <a href="https://www.paypal.me/brzoglashr" target="_blank" rel="noopener noreferrer"
              style={{ flexShrink:0, display:"inline-flex", alignItems:"center", gap:8, padding:"11px 22px", borderRadius:8, border:"none", background:"#d4a843", color:"#fff", fontSize:14, fontWeight:700, fontFamily:"'Lora', serif", textDecoration:"none", cursor:"pointer", boxShadow:"0 4px 14px rgba(212,168,67,0.3)" }}
              onMouseEnter={e => e.currentTarget.style.opacity="0.85"}
              onMouseLeave={e => e.currentTarget.style.opacity="1"}
            >☕ Podržite nas</a>
          </div>

          {/* Info */}
          <div style={{ display:"flex", flexWrap:"wrap", gap:20, justifyContent:"space-between", alignItems:"flex-start", paddingBottom:28 }}>
            <div>
              <div style={{ display:"flex", alignItems:"baseline", gap:6, marginBottom:6 }}>
                <span style={{ fontSize:20 }}>📌</span>
                <span style={{ fontSize:20, fontFamily:"'Playfair Display', serif", color:"#f5f5f5" }}>Brzi<span style={{ color:"#d4a843" }}> Oglasi</span></span>
              </div>
              <p style={{ color:"rgba(245,240,224,0.45)", fontSize:14, fontFamily:"'Lora', serif" }}>Brzo. Lokalno. Besplatno.</p>
            </div>
            <div style={{ color:"rgba(245,240,224,0.5)", fontSize:14, fontFamily:"'Lora', serif", lineHeight:2 }}>
              <div>✅ Oglas stoji dok ne prodaš</div>
              <div>🔒 Telefon vidljiv samo na klik</div>
              <div>✅ Objava bez registracije</div>
            </div>
            <div style={{ color:"rgba(245,240,224,0.5)", fontSize:14, fontFamily:"'Lora', serif", lineHeight:2 }}>
              <div style={{ color:"rgba(245,240,224,0.7)", fontWeight:600, marginBottom:4 }}>Kontakt i pitanja:</div>
              <div>📧 info@brzioglasi.hr</div>
              <div style={{ display:"flex", gap:12, marginTop:6 }}>
                <button onClick={()=>setShowPrivatnost(true)} style={{ background:"none", border:"none", color:"rgba(212,168,67,0.6)", cursor:"pointer", fontSize:11, fontFamily:"'Lora', serif", textDecoration:"underline", padding:0 }}>Politika privatnosti</button>
                <button onClick={()=>setShowUvjeti(true)} style={{ background:"none", border:"none", color:"rgba(212,168,67,0.6)", cursor:"pointer", fontSize:11, fontFamily:"'Lora', serif", textDecoration:"underline", padding:0 }}>Uvjeti korištenja</button>
              </div>
              <button onClick={()=>setShowAdmin(true)} style={{ background:"transparent", border:"none", color:"rgba(245,240,224,0.15)", fontSize:10, cursor:"pointer", fontFamily:"'Lora', serif", marginTop:4, padding:0 }}>admin</button>
              <div style={{ fontSize:12, marginTop:4, fontStyle:"italic" }}>Odgovaramo u roku 24h</div>
            </div>
          </div>
        </div>
      </footer>

      {/* ══ MODALI ══ */}
      {showForma        && <NoviOglasModal onZatvori={()=>setShowForma(false)} onDodaj={dodajOglas}/>}
      {showPotvrda      && <PotvrdaObjave onZatvori={()=>setShowPotvrda(false)} token={deleteToken}/>}
      {showProdano       && <ProdanoModal oglas={showProdano} onPotvrdi={()=>oznakiProdano(showProdano)} onZatvori={()=>setShowProdano(null)}/>}
      {showAdmin         && <AdminPanel oglasi={oglasi} onObrisi={adminObrisi} onZatvori={()=>setShowAdmin(false)}/> }
      <CookieBanner onPrivatnost={()=>setShowPrivatnost(true)} onUvjeti={()=>setShowUvjeti(true)}/>
      {showHero          && <HeroPopup onObjavi={() => setShowForma(true)} onZatvori={() => setShowHero(false)}/>}
      {showSearch        && <MobileFilterDrawer aktivnaKat={aktivnaKat} setAktivnaKat={setAktivnaKat} lokacijaFilter={lokacijaFilter} setLokacijaFilter={setLokacijaFilter} onZatvori={()=>setShowSearch(false)}/>}
    </>
  );
}

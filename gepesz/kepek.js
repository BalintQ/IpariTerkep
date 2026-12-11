const terkepAdatok = {
  "9847": {
    "cim": "1. Folyosó bejárat (Lambériás szakasz)",
    "leiras": "A folyosó elején állsz, előre nézve a tabló és a gépész folyosó felé.",
    "termek": [
      "Jobbra elöl: Női WC (F 001) és F 006 Személyzeti öltöző",
      "Balra elöl: F 007-es helyiség"
    ],
    "merre": [
      { "szoveg": "⬆ Előre a folyosón", "x": 49, "y": 55, "kep": 9849 },
      { "szoveg": "🔄 Megfordulás (Hátra)", "x": 50, "y": 88, "kep": 9848, "tipus": "fordulas" }
    ]
  },

  "9848": {
    "cim": "1. Folyosó bejárat (Visszafelé)",
    "leiras": "Ugyanazon a ponton állsz, mint az előbb, csak megfordultál az átjáró ajtó felé.",
    "termek": [
      "Jobbra: Női WC (F 001)",
      "Balra: F 007-es ajtó",
      "Előre: Átjáró a főfolyosó felé"
    ],
    "merre": [
      { "szoveg": "🔄 Megfordulás (Folyosó belseje felé)", "x": 50, "y": 88, "kep": 9847, "tipus": "fordulas" }
    ]
  },

  "9849": {
    "cim": "2. Folyosó közepe – Személyzeti öltözőnél",
    "leiras": "Továbbhaladtál a lambériás folyosón. Jobbra a Személyzeti öltöző ajtaja látható.",
    "termek": [
      "Jobbra: F 006 – Személyzeti öltöző",
      "Balra: Ablakbeugrók"
    ],
    "merre": [
      { "szoveg": "⬆ Előre (F 010 felé)", "x": 49, "y": 54, "kep": 9851 },
      { "szoveg": "⬇ Hátrébb lépés", "x": 22, "y": 86, "kep": 9847 },
      { "szoveg": "🔄 Megfordulás", "x": 68, "y": 86, "kep": 9850, "tipus": "fordulas" }
    ]
  },

  "9850": {
    "cim": "2. Folyosó közepe – Visszafelé nézve",
    "leiras": "A folyosó közepéről visszafelé nézel az átjáró irányába.",
    "termek": [
      "Balra: F 009-es ajtó és F 006 Személyzeti öltöző",
      "Jobbra: Ablakfülkék"
    ],
    "merre": [
      { "szoveg": "⬆ Előre (Kijárat / Női WC felé)", "x": 50, "y": 55, "kep": 9848 },
      { "szoveg": "🔄 Megfordulás", "x": 50, "y": 88, "kep": 9849, "tipus": "fordulas" }
    ]
  },

  "9851": {
    "cim": "3. F 010-es terem előtt",
    "leiras": "Közeledsz a folyosó végi fordulóhoz és a 12.D Gépészet tablóhoz.",
    "termek": [
      "Jobbra: F 010-es terem (üveges ajtóval és ablakokkal)",
      "Szemben a falon: 2018–2022 Gépészet tabló"
    ],
    "merre": [
      { "szoveg": "⬆ Előre a tablóhoz", "x": 49, "y": 53, "kep": 9854 },
      { "szoveg": "⬇ Vissza", "x": 22, "y": 86, "kep": 9849 },
      { "szoveg": "🔄 Megfordulás", "x": 68, "y": 86, "kep": 9852, "tipus": "fordulas" }
    ]
  },

  "9852": {
    "cim": "3. F 010-es terem előtt (Visszafelé)",
    "leiras": "Az F 010-es terem ajtajánál állva visszafelé nézel a lambériás folyosóra.",
    "termek": [
      "Balra: F 010-es terem",
      "Jobbra: Ablak"
    ],
    "merre": [
      { "szoveg": "⬆ Előre a folyosón", "x": 49, "y": 55, "kep": 9850 },
      { "szoveg": "⬇ Hátrébb (Kanyar felé)", "x": 22, "y": 86, "kep": 9853 },
      { "szoveg": "🔄 Megfordulás", "x": 68, "y": 86, "kep": 9851, "tipus": "fordulas" }
    ]
  },

  "9853": {
    "cim": "4. Csempézett forduló (Visszafelé)",
    "leiras": "A csempézett kanyarból nézel vissza az F 010-es terem irányába.",
    "termek": [
      "Balra elöl: F 010-es terem ablakai",
      "Jobbra: Átjáró beugró"
    ],
    "merre": [
      { "szoveg": "⬆ Előre a folyosón", "x": 49, "y": 54, "kep": 9852 },
      { "szoveg": "🔄 Megfordulás (Tabló felé)", "x": 50, "y": 88, "kep": 9854, "tipus": "fordulas" }
    ]
  },

  "9854": {
    "cim": "4. Forduló: 12.D Gépészet tabló és hirdetőtábla",
    "leiras": "A fordulóhoz értél. Balra az F 014-es terem, jobbra a Gépész folyosó és az SMC tér folytatódik.",
    "termek": [
      "Szemben: VSZC Ipari Technikum 2018–2022 (12.D Gépészet) tabló",
      "Jobbra: Hirdetőtábla és 25.000 USD oklevél (2024)"
    ],
    "merre": [
      { "szoveg": "⬅ Balra (F 014 terem / Tablók)", "x": 18, "y": 58, "kep": 9855 },
      { "szoveg": "➡ Jobbra (Gépész folyosó felé)", "x": 82, "y": 58, "kep": 9856 },
      { "szoveg": "🔄 Megfordulás (Vissza)", "x": 50, "y": 88, "kep": 9853, "tipus": "fordulas" }
    ]
  },

  "9855": {
    "cim": "F 014-es terem és régi tablók",
    "leiras": "Balra fordulva egy kisebb előtérbe érkezel, több régi tablóval.",
    "termek": [
      "Szemben: F 014-es terem",
      "Falakon: Korábbi évfolyamok tablóképei (pl. 13.E)"
    ],
    "merre": [
      { "szoveg": "⬇ Vissza a fordulóhoz", "x": 50, "y": 86, "kep": 9854 }
    ]
  },

  "9856": {
    "cim": "5. Átjáró a Gépész folyosó felé (F 016)",
    "leiras": "A tablótól jobbra fordulva a járólapos szakaszon haladsz a Gépész folyosó felé.",
    "termek": [
      "Jobbra elöl: F 016-os terem",
      "Balra: Kézmosók és lépcsőház beugró (F 017)"
    ],
    "merre": [
      { "szoveg": "⬆ Előre a Gépész folyosóra", "x": 50, "y": 54, "kep": 9861 },
      { "szoveg": "⬅ Balra (Kézmosók / Kijárat)", "x": 36, "y": 55, "kep": 9860 },
      { "szoveg": "🔄 Megfordulás (F 014 felé)", "x": 50, "y": 88, "kep": 9857, "tipus": "fordulas" }
    ]
  },

  "9857": {
    "cim": "5. Átjáró szakasz (Visszafelé nézve)",
    "leiras": "Az F 016-os teremtől visszafelé nézel az F 014-es terem irányába.",
    "termek": [
      "Jobbra elöl: Üveges ajtó (F 016)",
      "Szemben a folyosó végén: F 014-es terem",
      "Jobbra a falban: Lépcsőház bejárat"
    ],
    "merre": [
      { "szoveg": "⬆ Előre (F 014 felé)", "x": 49, "y": 55, "kep": 9855 },
      { "szoveg": "➡ Jobbra (Lépcsőház)", "x": 66, "y": 58, "kep": 9858 },
      { "szoveg": "🔄 Megfordulás (Gépész folyosó felé)", "x": 50, "y": 88, "kep": 9856, "tipus": "fordulas" }
    ]
  },

  "9858": {
    "cim": "Oldalsó lépcsőház bejárata",
    "leiras": "A folyosóról nyíló egyik lépcsőfeljáró.",
    "termek": [
      "Szemben: Lépcsőház az emeletek felé",
      "Jobbra a falon: Fémipari Szakközépiskola 1990 tabló"
    ],
    "merre": [
      { "szoveg": "⬇ Vissza a folyosóra", "x": 50, "y": 86, "kep": 9857 }
    ]
  },

  "9860": {
    "cim": "Kézmosók és udvari kijárat",
    "leiras": "Oldalsó beugró kézmosókkal és üveges kijárati ajtóval.",
    "termek": [
      "Balra: Kézmosók és vízmelegítő bojler",
      "Jobbra a falon: Tablókép"
    ],
    "merre": [
      { "szoveg": "⬇ Vissza a folyosóra", "x": 50, "y": 86, "kep": 9856 }
    ]
  },

  "9861": {
    "cim": "6. Gépész folyosó eleje (F 020 előtt)",
    "leiras": "Megérkeztél a Gépész folyosó elejére. Előtted már látszanak a kiállító vitrinek!",
    "termek": [
      "Jobbra elöl: F 019-es terem",
      "Falakon: Régi fémipari és gépész tablók"
    ],
    "merre": [
      { "szoveg": "⬆ Tovább a Gépész folyosón", "x": 50, "y": 55, "kep": 9862 },
      { "szoveg": "⬇ Vissza az átjáróhoz", "x": 50, "y": 88, "kep": 9856 }
    ]
  },

  "9862": {
    "cim": "7. Gépész folyosó – Szerszámgép és vitrinek",
    "leiras": "A Gépész folyosó jellegzetes kiállító szakaszán jársz, jobbra egy kiállított eszterga/marógép áll.",
    "termek": [
      "Jobbra elöl: F 021-es terem és kiállított szerszámgép",
      "Jobbra: Üveges vitrinek gépészeti alkatrészekkel és modellekkel",
      "Balra: Fali tárlók és tablók"
    ],
    "merre": [
      { "szoveg": "⬆ Előre a folyosón (F 022 felé)", "x": 49, "y": 54, "kep": 9864 },
      { "szoveg": "⬇ Vissza (F 020 felé)", "x": 22, "y": 86, "kep": 9861 },
      { "szoveg": "🔄 Megfordulás", "x": 68, "y": 86, "kep": 9863, "tipus": "fordulas" }
    ]
  },

  "9863": {
    "cim": "7. Gépész folyosó – Szerszámgépnél (Visszafelé)",
    "leiras": "A kiállított szerszámgép mellől visszafelé nézel a folyosó eleje (F 020) irányába.",
    "termek": [
      "Balra elöl: Kiállított szerszámgép és F 021-es terem",
      "Jobbra: Fali tárlók"
    ],
    "merre": [
      { "szoveg": "⬆ Előre (Kijárat / F 020 felé)", "x": 50, "y": 55, "kep": 9857 },
      { "szoveg": "🔄 Megfordulás (SMC tér felé)", "x": 50, "y": 88, "kep": 9862, "tipus": "fordulas" }
    ]
  },

  "9864": {
    "cim": "8. Gépész folyosó közepe (F 022-es terem)",
    "leiras": "A Gépész folyosó közepén jársz, több tanterem és kiállító vitrin mellett.",
    "termek": [
      "Jobbra elöl: F 022-es terem és 1991-es Fémipari tabló",
      "Jobbra: Kiállító vitrinek",
      "Balra: Fali szemléltető tabló (F 0426)"
    ],
    "merre": [
      { "szoveg": "⬆ Előre (F 023 és SMC tér felé)", "x": 49, "y": 54, "kep": 9866 },
      { "szoveg": "⬇ Vissza", "x": 22, "y": 86, "kep": 9862 },
      { "szoveg": "🔄 Megfordulás", "x": 68, "y": 86, "kep": 9865, "tipus": "fordulas" }
    ]
  },

  "9865": {
    "cim": "8. Gépész folyosó közepe (Visszafelé)",
    "leiras": "Az F 022-es teremtől visszafelé nézel a hosszú vitrines folyosóra.",
    "termek": [
      "Balra elöl: F 022-es terem és 1964-es tabló",
      "Jobbra: Anyagvizsgálati fali tárló"
    ],
    "merre": [
      { "szoveg": "⬆ Előre (Szerszámgép felé)", "x": 49, "y": 54, "kep": 9863 },
      { "szoveg": "🔄 Megfordulás (SMC tér felé)", "x": 50, "y": 88, "kep": 9864, "tipus": "fordulas" }
    ]
  },

  "9866": {
    "cim": "9. Fekete üvegajtó és vitrinek (F 0420)",
    "leiras": "Elhaladsz a bal oldali fekete üvegajtó mellett, közelítesz az F 023-as teremhez.",
    "termek": [
      "Balra: Fekete keretes átjáró ajtó",
      "Jobbra: Vitrin (F 0420 leltári számmal)"
    ],
    "merre": [
      { "szoveg": "⬆ Előre (F 023 teremhez)", "x": 49, "y": 54, "kep": 9868 },
      { "szoveg": "⬇ Vissza", "x": 22, "y": 86, "kep": 9864 },
      { "szoveg": "🔄 Megfordulás", "x": 68, "y": 86, "kep": 9867, "tipus": "fordulas" }
    ]
  },

  "9867": {
    "cim": "9. Fekete üvegajtó (Visszafelé)",
    "leiras": "A fekete üvegajtótól visszafelé nézel a Gépész folyosóra.",
    "termek": [
      "Jobbra: Fekete keretes átjáró ajtó",
      "Balra: Vitrinek és falitáblák"
    ],
    "merre": [
      { "szoveg": "⬆ Előre (F 022 felé)", "x": 49, "y": 54, "kep": 9865 },
      { "szoveg": "🔄 Megfordulás (F 023 felé)", "x": 50, "y": 88, "kep": 9866, "tipus": "fordulas" }
    ]
  },

  "9868": {
    "cim": "10. F 023-as terem előtt",
    "leiras": "A Gépész folyosó végéhez közeledsz. Jobbra az F 023-as terem ajtaja látható.",
    "termek": [
      "Jobbra elöl: F 023-as terem",
      "Jobbra mellette: Vitrinek (F 0425) és tablók",
      "Szemben: Átjáró az SMC Közösségi tér felé"
    ],
    "merre": [
      { "szoveg": "⬆ Előre az SMC tér felé (F 024)", "x": 49, "y": 54, "kep": 9870 },
      { "szoveg": "⬇ Vissza", "x": 22, "y": 86, "kep": 9866 },
      { "szoveg": "🔄 Megfordulás", "x": 68, "y": 86, "kep": 9869, "tipus": "fordulas" }
    ]
  },

  "9869": {
    "cim": "10. F 023-as terem előtt (Visszafelé)",
    "leiras": "Az F 023-as terem ajtaja mellől nézel végig a Gépész folyosón.",
    "termek": [
      "Balra elöl: F 023-as terem és vitrin",
      "Jobbra: Fali tárlók"
    ],
    "merre": [
      { "szoveg": "⬆ Előre a folyosón", "x": 49, "y": 54, "kep": 9867 },
      { "szoveg": "🔄 Megfordulás (SMC tér felé)", "x": 50, "y": 88, "kep": 9868, "tipus": "fordulas" }
    ]
  },

  "9870": {
    "cim": "11. F 024-es terem és SMC átjáró",
    "leiras": "Elérted a Gépész folyosó végét. Jobbra az F 024-es terem, előtted pedig az SMC Közösségi tér bejárata.",
    "termek": [
      "Jobbra: F 024-es terem és poroltó",
      "Előre: Átjáró az SMC Közösségi térbe"
    ],
    "merre": [
      { "szoveg": "⬆ Belépés az SMC Közösségi térbe", "x": 49, "y": 55, "kep": 9872 },
      { "szoveg": "⬇ Vissza (F 023 felé)", "x": 22, "y": 86, "kep": 9868 },
      { "szoveg": "🔄 Megfordulás (Gépész folyosó)", "x": 68, "y": 86, "kep": 9871, "tipus": "fordulas" }
    ]
  },

  "9871": {
    "cim": "11. F 024-es terem (Visszafelé nézve)",
    "leiras": "Az SMC tér bejáratából visszafelé nézel a teljes Gépész folyosóra.",
    "termek": [
      "Balra elöl: F 024-es terem",
      "Balra a falon: Alumínium periódusos rendszer tábla",
      "Jobbra: 'Találkozunk minden szökőévben' tabló"
    ],
    "merre": [
      { "szoveg": "⬆ Előre a Gépész folyosón", "x": 49, "y": 54, "kep": 9869 },
      { "szoveg": "🔄 Megfordulás (SMC tér felé)", "x": 50, "y": 88, "kep": 9870, "tipus": "fordulas" }
    ]
  },

  "9872": {
    "cim": "12. SMC Közösségi tér – Előtér (Csocsó)",
    "leiras": "Beléptél az SMC Közösségi tér előterébe. Szemben a boltív alatt a csocsóasztal és a közösségi pihenőrész látszik.",
    "termek": [
      "Szemben a boltív alatt: SMC Közösségi tér (csocsóasztal, pihenő)",
      "Balra a falon: 12.D (2010–2014) tabló",
      "Jobbra a falon: 12.E tabló és Kijárat jelzés"
    ],
    "merre": [
      { "szoveg": "➡ Jobbra (Kijárat / Főlépcsőház felé)", "x": 76, "y": 65, "kep": 9874 },
      { "szoveg": "⬇ Vissza a Gépész folyosóra", "x": 25, "y": 86, "kep": 9871 },
      { "szoveg": "🔄 Megfordulás (Visszanézés)", "x": 65, "y": 86, "kep": 9873, "tipus": "fordulas" }
    ]
  },

  "9873": {
    "cim": "12. SMC Közösségi tér – Előtér (Visszafelé)",
    "leiras": "Az SMC tér előteréből nézel a fali hirdetőtáblák és a kijárati folyosó felé.",
    "termek": [
      "Jobbra: 12.E tabló és Kijárat tábla",
      "Szemben: Hirdetőtáblák és fali kapcsolószekrények"
    ],
    "merre": [
      { "szoveg": "⬆ Tovább a folyosón", "x": 49, "y": 55, "kep": 9874 },
      { "szoveg": "🔄 Megfordulás (Csocsó / Gépész folyosó)", "x": 50, "y": 88, "kep": 9872, "tipus": "fordulas" }
    ]
  },

  "9874": {
    "cim": "13. Kijárati folyosó – Oklevelek és lépcsőház",
    "leiras": "A fali vitrinek és a 25.000 USD oklevelek mellett haladsz a híres feliratos lépcső felé.",
    "termek": [
      "Balra: Hirdetőtábla és 25.000 USD oklevelek",
      "Jobbra: Serlegek vitrinben és oklevelek",
      "Szemben: Lépcsőház átjáró"
    ],
    "merre": [
      { "szoveg": "⬆ Előre a lépcsőkhöz", "x": 50, "y": 54, "kep": 9885 },
      { "szoveg": "⬇ Vissza az SMC térhez", "x": 50, "y": 88, "kep": 9872 }
    ]
  },

  "9885": {
    "cim": "14. Lépcsőház – 'Matematikusok gyöngyei!'",
    "leiras": "Megérkeztél a lépcsőfordulóhoz, a lépcsőfokokon az iskola híres felirataival.",
    "termek": [
      "Lépcsőfokok: 'Na, matematikusok gyöngyei!' / 'Az iparis diákot kirúgják az ajtón, bemászik az ablakon.'",
      "Szemben: Fali üzenőfal és főépületi átjáró"
    ],
    "merre": [
      { "szoveg": "⬆ Fel a lépcsőn (Tovább)", "x": 50, "y": 48, "kep": 9881 },
      { "szoveg": "🔄 Megfordulás (Vissza az SMC folyosóra)", "x": 50, "y": 88, "kep": 9886, "tipus": "fordulas" }
    ]
  },

  "9881": {
    "cim": "15. Lépcsőforduló (Felső pihenő)",
    "leiras": "A lépcsőforduló pihenőjén állsz.",
    "termek": [
      "Jobbra: Kovácsoltvas lépcsőkorlát"
    ],
    "merre": [
      { "szoveg": "⬇ Vissza a feliratos lépcsőhöz", "x": 50, "y": 86, "kep": 9885 }
    ]
  },

  "9886": {
    "cim": "14. Lépcsőház (Visszafelé nézve)",
    "leiras": "A lépcsőházból visszanézel az üvegajtón át az SMC Közösségi tér folyosójára.",
    "termek": [
      "Szemben: Üveges lengőajtó az SMC folyosó felé"
    ],
    "merre": [
      { "szoveg": "⬆ Vissza az SMC folyosóra", "x": 50, "y": 55, "kep": 9874 },
      { "szoveg": "🔄 Megfordulás (Lépcső felé)", "x": 50, "y": 88, "kep": 9885, "tipus": "fordulas" }
    ]
  }
};
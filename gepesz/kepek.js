const terkepAdatok = {
  "9847": {
    cim: "Folyosó – Diák öltözők és Női WC",
    leiras: "A keleti folyosószakaszon állsz, előre nézve a Főbejárat és a Diák társalgó irányába.",
    termek: [
      "Jobbra elöl: F001 N.WC (Női WC)",
      "Balra elöl: F007 Diák öltöző és F006 régi képl. átal.",
      "Tovább előre: F008 Diák öltöző, F009–F010 Múzeum"
    ],
    merre: [
      { szoveg: "⬆ Előre a Múzeum (F009) felé", x: 49, y: 55, kep: 9849 },
      { szoveg: "🔄 Megfordulás (GAMES udvar felé)", x: 50, y: 88, kep: 9848, tipus: "fordulas" }
    ]
  },

  "9848": {
    cim: "Folyosó – Női WC és Diák öltöző (Kelet felé)",
    leiras: "Ugyanazon a ponton megfordulva a GAMES udvari kijárat és a vas raktár felé nézel.",
    termek: [
      "Jobbra: F001 N.WC (Női WC)",
      "Balra: F007 Diák öltöző",
      "Előre: F005 Vas raktár, F004 Hőcserélő, F003 Takarítók, GAMES udvari bejárat"
    ],
    merre: [
      { szoveg: "🔄 Megfordulás (Diák társalgó felé)", x: 50, y: 88, kep: 9847, tipus: "fordulas" }
    ]
  },

  "9849": {
    cim: "Folyosó – F008 Diák öltöző és Múzeum előtt",
    leiras: "Előre haladsz a Múzeum mellett a Diák társalgó és a Főbejárat irányába.",
    termek: [
      "Jobbra elöl: F008 Diák öltöző",
      "Tovább jobbra: F009, F010 Múzeum"
    ],
    merre: [
      { szoveg: "⬆ Előre a Múzeum (F010) felé", x: 49, y: 54, kep: 9851 },
      { szoveg: "⬇ Hátrébb a Női WC (F001) felé", x: 22, y: 86, kep: 9847 },
      { szoveg: "🔄 Megfordulás (F007 Diák öltöző felé)", x: 68, y: 86, kep: 9850, tipus: "fordulas" }
    ]
  },

  "9850": {
    cim: "Folyosó – Múzeum és F009 ajtó (Kelet felé)",
    leiras: "A Múzeum mellől visszafelé nézel a Diák öltözők és a Női WC irányába.",
    termek: [
      "Balra elöl: F009 Múzeum és F008 Diák öltöző",
      "Tovább előre: F001 N.WC és GAMES kijárat"
    ],
    merre: [
      { szoveg: "⬆ Tovább a Női WC (F001) felé", x: 50, y: 55, kep: 9848 },
      { szoveg: "🔄 Megfordulás (Diák társalgó felé)", x: 50, y: 88, kep: 9849, tipus: "fordulas" }
    ]
  },

  "9851": {
    cim: "Folyosó – F010 Múzeum ajtajánál",
    leiras: "A Múzeum üveges ajtaja és ablakai mellett haladsz a Diák társalgó és a Főbejárat felé.",
    termek: [
      "Jobbra: F010, F009 Múzeum",
      "Szemben a falon: 12.D Gépészet tabló (2018–2022)"
    ],
    merre: [
      { szoveg: "⬆ Előre a Diák társalgó / Tabló felé", x: 49, y: 53, kep: 9854 },
      { szoveg: "⬇ Hátrébb az F008 Diák öltöző felé", x: 22, y: 86, kep: 9849 },
      { szoveg: "🔄 Megfordulás (F009 Múzeum felé)", x: 68, y: 86, kep: 9852, tipus: "fordulas" }
    ]
  },

  "9852": {
    cim: "Folyosó – F010 Múzeum előtt (Kelet felé)",
    leiras: "Az F010 Múzeum ajtajától nézel a keleti folyosószakasz irányába.",
    termek: [
      "Balra: F010, F009 Múzeum"
    ],
    merre: [
      { szoveg: "⬆ Tovább az F009 Múzeum felé", x: 49, y: 55, kep: 9850 },
      { szoveg: "⬇ Hátrébb a Diák társalgó felé", x: 22, y: 86, kep: 9853 },
      { szoveg: "🔄 Megfordulás (Diák társalgó felé)", x: 68, y: 86, kep: 9851, tipus: "fordulas" }
    ]
  },

  "9853": {
    cim: "Diák társalgó előtti kanyar (Kelet felé)",
    leiras: "A csempézett fordulóból nézel a Múzeum (F010) irányába.",
    termek: [
      "Balra elöl: F010 Múzeum ablakai",
      "Jobbra: Diák társalgó bejárat"
    ],
    merre: [
      { szoveg: "⬆ Tovább a Múzeum (F010) felé", x: 49, y: 54, kep: 9852 },
      { szoveg: "🔄 Megfordulás (Főbejárat / Büfé felé)", x: 50, y: 88, kep: 9854, tipus: "fordulas" }
    ]
  },

  "9854": {
    cim: "Kereszteződés – Diák társalgó és 12.D tabló",
    leiras: "A központi csomóponthoz értél. Balra a Főbejárat, a Porta és a Büfé, jobbra a Főlépcsőház és a Gépész folyosó található.",
    termek: [
      "Szemben: 12.D Gépészet (2018–2022) tabló",
      "Jobbra: Hirdetőtábla és 25.000 USD oklevél",
      "Közelben: Diák társalgó, Büfé, Porta, Főbejárat"
    ],
    merre: [
      { szoveg: "➡ Jobbra a Főlépcsőház / Gépész folyosó felé", x: 80, y: 58, kep: 9874 },
      { szoveg: "🔄 Megfordulás (Múzeum felé)", x: 50, y: 88, kep: 9853, tipus: "fordulas" }
    ]
  },

  "9874": {
    cim: "Főbejárati átjáró – Oklevelek és hirdetőtáblák",
    leiras: "A 25.000 USD oklevelek és a serlegek mellett haladsz a Főlépcsőház és az SMC közösségi tér csomópontja felé.",
    termek: [
      "Balra: Hirdetőtábla és 25.000 USD oklevelek",
      "Jobbra: Serlegek vitrinben és oklevelek",
      "Szemben: Átjáró a Főlépcsőházhoz és az SMC térhez"
    ],
    merre: [
      { szoveg: "⬆ Előre a Főlépcsőház / SMC tér felé", x: 50, y: 54, kep: 29 },
      { szoveg: "⬇ Tovább a Büfé / Főbejárat felé", x: 50, y: 88, kep: 9854 }
    ]
  },

  "29": {
    cim: "Csomópont – Főlépcsőház és Irányjelző táblák",
    leiras: "A fali irányjelző táblákhoz és a 12.D tablóhoz értél. Szemben a Főlépcsőház, balra pedig az SMC közösségi tér és a Gépész folyosó nyílik.",
    termek: [
      "Szemben az üvegajtón túl: Főlépcsőház (feliratos lépcsőfokok)",
      "Balra a falon: 12.D tabló (2010–2014) és sárga útbaigazító táblák",
      "Balra fordulva: SMC Közösségi tér (csocsó) és Gépész folyosó"
    ],
    merre: [
      { szoveg: "⬆ Tovább a Főlépcsőházba", x: 50, y: 54, kep: 9885 },
      { szoveg: "⬅ Balra az SMC Közösségi tér / Gépész folyosó felé", x: 20, y: 65, kep: 9872 },
      { szoveg: "🔄 Megfordulás (Főbejárat / Büfé felé)", x: 50, y: 88, kep: 9873, tipus: "fordulas" }
    ]
  },

  "9873": {
    cim: "Csomópont – Főbejárat és Büfé irányába",
    leiras: "A Főlépcsőház előteréből a hirdetőtáblák és a Főbejárat / Büfé irányába nézel.",
    termek: [
      "Jobbra: 12.E tabló és Kijárat tábla",
      "Előre: Főbejárat, Porta, Büfé és Diák társalgó"
    ],
    merre: [
      { szoveg: "⬆ Előre a Főbejárat / Büfé felé", x: 49, y: 55, kep: 9874 },
      { szoveg: "🔄 Megfordulás (Főlépcsőház / SMC tér felé)", x: 50, y: 88, kep: 29, tipus: "fordulas" }
    ]
  },

  "9885": {
    cim: "Főlépcsőház – 'Matematikusok gyöngyei!'",
    leiras: "A Főlépcsőház alsó fokain állsz, szemben a híres iskolai feliratokkal és a F.WC folyosójával.",
    termek: [
      "Lépcsőfokok: 'Na, matematikusok gyöngyei!' / 'Az iparis diákot kirúgják az ajtón, bemászik az ablakon.'",
      "Szemben: F.WC (Férfi WC) és lépcsőfeljáró"
    ],
    merre: [
      { szoveg: "⬆ Fel a Főlépcsőházban", x: 50, y: 48, kep: 9881 },
      { szoveg: "🔄 Megfordulás (SMC tér / Gépész folyosó felé)", x: 50, y: 88, kep: 9886, tipus: "fordulas" }
    ]
  },

  "9881": {
    cim: "Főlépcsőház – Lépcsőforduló",
    leiras: "A lépcsőforduló pihenőjén állsz az emelet felé.",
    termek: [
      "Jobbra: Kovácsoltvas lépcsőkorlát"
    ],
    merre: [
      { szoveg: "⬇ Le a feliratos lépcsőhöz", x: 50, y: 86, kep: 9885 }
    ]
  },

  "9886": {
    cim: "Főlépcsőház – Kijárat az SMC és Főbejárat felé",
    leiras: "A Főlépcsőházból visszanézel az üvegajtón át az oklevelek és a Főbejárat irányába.",
    termek: [
      "Szemben: Üveges lengőajtó a Főbejárat és az SMC tér felé"
    ],
    merre: [
      { szoveg: "⬆ Tovább a Főbejárat / Büfé felé", x: 50, y: 55, kep: 9874 },
      { szoveg: "🔄 Megfordulás (Főlépcsőház felé)", x: 50, y: 88, kep: 9885, tipus: "fordulas" }
    ]
  },

  "9872": {
    cim: "SMC Közösségi tér – Előtér (Csocsó)",
    leiras: "Beléptél az SMC Közösségi tér előterébe. Szemben a boltív alatt a csocsóasztal, jobbra az F024 szaktanterem található.",
    termek: [
      "Szemben a boltív alatt: SMC Közösségi tér (csocsóasztal, pihenő)",
      "Balra a falon: 12.D (2010–2014) tabló",
      "Jobbra: F024 szaktanterem és Gépész folyosó"
    ],
    merre: [
      { szoveg: "➡ Jobbra a Gépész folyosóra (F024)", x: 76, y: 60, kep: 9871 },
      { szoveg: "⬇ Ki a Főlépcsőház / Főbejárat felé", x: 30, y: 86, kep: 9873 }
    ]
  },

  "9870": {
    cim: "Gépész folyosó vége – F024 szaktanterem (Kelet felé)",
    leiras: "A Gépész folyosó végén állsz, jobbra az F024 szaktanterem ajtaja, előtted pedig az SMC Közösségi tér.",
    termek: [
      "Jobbra: F024 szaktanterem és poroltó",
      "Előre: SMC Közösségi tér és Főlépcsőház"
    ],
    merre: [
      { szoveg: "⬆ Tovább az SMC Közösségi térbe", x: 49, y: 55, kep: 9872 },
      { szoveg: "⬇ Hátrébb az F023 t.sz. felé", x: 22, y: 86, kep: 9868 },
      { szoveg: "🔄 Megfordulás (Gépműhely / F020 felé)", x: 68, y: 86, kep: 9871, tipus: "fordulas" }
    ]
  },

  "9871": {
    cim: "Gépész folyosó eleje – F024 szaktanterem (Nyugat felé)",
    leiras: "Az SMC tér felől nézel végig a Gépész folyosón. Balra az F024 szaktanterem és az alumínium periódusos rendszer tábla látható.",
    termek: [
      "Balra elöl: F024 szaktanterem",
      "Balra a falon: Alumínium periódusos rendszer tábla",
      "Tovább előre: F023 t.sz., F022 szerelő műhely, F020–F021 Gépműhely"
    ],
    merre: [
      { szoveg: "⬆ Előre az F023 t.sz. / F022 felé", x: 49, y: 54, kep: 9869 },
      { szoveg: "🔄 Megfordulás (SMC Közösségi tér felé)", x: 50, y: 88, kep: 9870, tipus: "fordulas" }
    ]
  },

  "9868": {
    cim: "Gépész folyosó – F023 t.sz. előtt (Kelet felé)",
    leiras: "Jobbra az F023 tanári szoba (t.sz.) és a kiállító vitrinek mellett haladsz az SMC tér irányába.",
    termek: [
      "Jobbra elöl: F023 t.sz. (tanári szoba)",
      "Jobbra mellette: Kiállító vitrinek (F0425) és tablók",
      "Előre: F024 szaktanterem és SMC Közösségi tér"
    ],
    merre: [
      { szoveg: "⬆ Előre az F024 szaktanterem / SMC felé", x: 49, y: 54, kep: 9870 },
      { szoveg: "⬇ Hátrébb az F022 szerelő műhely felé", x: 22, y: 86, kep: 9866 },
      { szoveg: "🔄 Megfordulás (Gépműhely / F020 felé)", x: 68, y: 86, kep: 9869, tipus: "fordulas" }
    ]
  },

  "9869": {
    cim: "Gépész folyosó – F023 t.sz. előtt (Nyugat felé)",
    leiras: "Az F023 tanári szoba mellől nyugat felé nézel a Gépész folyosón.",
    termek: [
      "Balra elöl: F023 t.sz. (tanári szoba) és vitrin",
      "Jobbra: Fali tárlók"
    ],
    merre: [
      { szoveg: "⬆ Előre az F022 szerelő műhely felé", x: 49, y: 54, kep: 9867 },
      { szoveg: "🔄 Megfordulás (F024 / SMC tér felé)", x: 50, y: 88, kep: 9868, tipus: "fordulas" }
    ]
  },

  "9866": {
    cim: "Gépész folyosó – Fekete üvegajtó és vitrinek (Kelet felé)",
    leiras: "A bal oldali fekete keretes ajtó és a vitrinek mellett haladsz az F023 felé.",
    termek: [
      "Balra: Fekete keretes átjáró ajtó",
      "Jobbra: Kiállító vitrin (F0420) és F022 szerelő műhely"
    ],
    merre: [
      { szoveg: "⬆ Előre az F023 t.sz. felé", x: 49, y: 54, kep: 9868 },
      { szoveg: "⬇ Hátrébb a Gépműhely (F021) felé", x: 22, y: 86, kep: 9864 },
      { szoveg: "🔄 Megfordulás (Gépműhely / F020 felé)", x: 68, y: 86, kep: 9867, tipus: "fordulas" }
    ]
  },

  "9867": {
    cim: "Gépész folyosó – Fekete üvegajtó (Nyugat felé)",
    leiras: "A fekete üvegajtó mellől nézel nyugat felé, a szerelő- és gépműhely irányába.",
    termek: [
      "Jobbra: Fekete keretes átjáró ajtó",
      "Balra: F022 szerelő műhely és vitrinek"
    ],
    merre: [
      { szoveg: "⬆ Előre az F022 szerelő műhely felé", x: 49, y: 54, kep: 9865 },
      { szoveg: "🔄 Megfordulás (F023 / SMC tér felé)", x: 50, y: 88, kep: 9866, tipus: "fordulas" }
    ]
  },

  "9864": {
    cim: "Gépész folyosó – F022 szerelő műhely (Kelet felé)",
    leiras: "Az F022 szerelő műhely és az 1991-es Fémipari tabló mellett jársz.",
    termek: [
      "Jobbra elöl: F022 szerelő műhely és 1991-es Fémipari tabló",
      "Jobbra: Kiállító vitrinek",
      "Balra: Fali szemléltető tárló"
    ],
    merre: [
      { szoveg: "⬆ Előre a fekete üvegajtó / F023 felé", x: 49, y: 54, kep: 9866 },
      { szoveg: "⬇ Hátrébb a Gépműhely (F021) felé", x: 22, y: 86, kep: 9862 },
      { szoveg: "🔄 Megfordulás (Gépműhely / F020 felé)", x: 68, y: 86, kep: 9865, tipus: "fordulas" }
    ]
  },

  "9865": {
    cim: "Gépész folyosó – F022 szerelő műhely (Nyugat felé)",
    leiras: "Az F022 szerelő műhelytől a Gépműhely (F020, F021) felé nézel.",
    termek: [
      "Balra elöl: F022 szerelő műhely és 1964-es tabló",
      "Jobbra: Anyagvizsgálati fali tárló"
    ],
    merre: [
      { szoveg: "⬆ Előre a Gépműhely (F021) felé", x: 49, y: 54, kep: 9863 },
      { szoveg: "🔄 Megfordulás (F023 / SMC tér felé)", x: 50, y: 88, kep: 9864, tipus: "fordulas" }
    ]
  },

  "9862": {
    cim: "Gépész folyosó – F020, F021 Gépműhely (Kelet felé)",
    leiras: "A Gépműhely bejárata és a kiállított szerszámgép mellett állsz, kelet felé nézve.",
    termek: [
      "Jobbra elöl: F020, F021 Gépműhely és kiállított szerszámgép",
      "Jobbra: Üveges vitrinek gépészeti alkatrészekkel",
      "Balra: Fali tárlók"
    ],
    merre: [
      { szoveg: "⬆ Előre az F022 szerelő műhely felé", x: 49, y: 54, kep: 9864 },
      { szoveg: "⬇ Hátrébb az F020 Gépműhely eleje felé", x: 22, y: 86, kep: 9861 },
      { szoveg: "🔄 Megfordulás (F019 Karbantartó / F016 felé)", x: 68, y: 86, kep: 9863, tipus: "fordulas" }
    ]
  },

  "9863": {
    cim: "Gépész folyosó – F020, F021 Gépműhely (Nyugat felé)",
    leiras: "A Gépműhelytől nyugat felé nézel az F019 Karbantartó műhely, az F016 osztályterem és az F015 Anyagvizsgáló felé.",
    termek: [
      "Balra elöl: Kiállított szerszámgép és F020, F021 Gépműhely",
      "Tovább előre: F019 Karbantartó műhely, F018 Képfelvételi utasítás, F017 Öltöző"
    ],
    merre: [
      { szoveg: "⬆ Előre az F019 / F016 osztályterem felé", x: 50, y: 55, kep: 9857 },
      { szoveg: "🔄 Megfordulás (F022 / SMC tér felé)", x: 50, y: 88, kep: 9862, tipus: "fordulas" }
    ]
  },

  "9861": {
    cim: "Gépész folyosó – F020 Gépműhely nyugati vége (Kelet felé)",
    leiras: "A folyosó nyugati feléből indulsz kelet felé a Gépműhely és a vitrinek irányába.",
    termek: [
      "Jobbra elöl: F020 Gépműhely ajtó",
      "Falakon: Régi fémipari és gépész tablók"
    ],
    merre: [
      { szoveg: "⬆ Előre a Gépműhely (F021) és vitrinek felé", x: 50, y: 55, kep: 9862 },
      { szoveg: "⬇ Hátrébb az F016 osztályterem felé", x: 50, y: 88, kep: 9856 }
    ]
  },

  "9856": {
    cim: "Nyugati folyosó – F016 Osztályterem (Kelet felé)",
    leiras: "Az F016 Osztályterem előtt állsz, kelet felé nézve a Gépműhely (F020) irányába.",
    termek: [
      "Jobbra elöl: F016 Osztályterem",
      "Közelben balra: F013 F.WC (Férfi WC) és F012 Hőközpont",
      "Előre: F017 Öltöző, F018, F019 Karbantartó műhely, F020 Gépműhely"
    ],
    merre: [
      { szoveg: "⬆ Előre a Gépműhely (F020) felé", x: 50, y: 54, kep: 9861 },
      { szoveg: "⬅ Balra a kézmosók / F013 F.WC felé", x: 36, y: 55, kep: 9860 },
      { szoveg: "🔄 Megfordulás (F015 Anyagvizsgáló / F014 felé)", x: 50, y: 88, kep: 9857, tipus: "fordulas" }
    ]
  },

  "9857": {
    cim: "Nyugati folyosó – F016 Osztályterem (Nyugat felé)",
    leiras: "Ugyanazon a ponton (9856) megfordulva a folyosó nyugati vége, az F015 Anyagvizsgáló és az F014 Vas raktár felé nézel.",
    termek: [
      "Jobbra elöl: F016 Osztályterem üveges ajtaja",
      "Szemben a folyosó végén: F015 Anyagvizsgáló",
      "Jobbra a végén: F014 Vas raktár"
    ],
    merre: [
      { szoveg: "⬆ Előre az F015 Anyagvizsgáló / F014 felé", x: 49, y: 55, kep: 9855 },
      { szoveg: "➡ Jobbra a lépcsőház / F012 Hőközpont felé", x: 66, y: 58, kep: 9858 },
      { szoveg: "🔄 Megfordulás (Gépműhely / F020 felé)", x: 50, y: 88, kep: 9856, tipus: "fordulas" }
    ]
  },

  "9858": {
    cim: "Nyugati lépcsőház és Hőközpont bejárata",
    leiras: "Az F016 Osztályteremnél nyíló lépcsőfeljáró.",
    termek: [
      "Szemben: Lépcsőház",
      "Közelben: F012 Hőközpont és F013 F.WC",
      "Jobbra a falon: Fémipari Szakközépiskola 1990 tabló"
    ],
    merre: [
      { szoveg: "⬇ Ki az F016 Osztályteremhez", x: 50, y: 86, kep: 9857 }
    ]
  },

  "9860": {
    cim: "Kézmosók és F013 F.WC előtér",
    leiras: "Beugró kézmosókkal és udvari kijárattal.",
    termek: [
      "Balra: Kézmosók és bojler",
      "Közelben: F013 F.WC (Férfi WC)"
    ],
    merre: [
      { szoveg: "⬇ Ki az F016 Osztályteremhez", x: 50, y: 86, kep: 9856 }
    ]
  },

  "9855": {
    cim: "Folyosó nyugati vége – F015 Anyagvizsgáló és F014 Vas raktár",
    leiras: "Elérted a nyugati szárny végét, ahol az Anyagvizsgáló és a Vas raktár található.",
    termek: [
      "Szemben: F015 Anyagvizsgáló",
      "Balra: F014 Vas raktár",
      "Falakon: Korábbi évfolyamok tablóképei (pl. 13.E)"
    ],
    merre: [
      { szoveg: "⬇ Ki az F016 Osztályterem és a Gépműhely felé", x: 50, y: 86, kep: 9856 }
    ]
  }
};
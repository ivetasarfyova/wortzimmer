const synonym = (sk, de, ...links) => ({ sk, de, relation: 'Synonym', links })
const type = (sk, de, ...links) => ({ sk, de, relation: 'Type', links })
const related = (sk, de, ...links) => ({ sk, de, relation: 'Related', links })

export const slovak = {
  sofa: {
    sk: 'pohovka', de: 'das Sofa', gender: 'Feminine', plural: 'pohovky',
    links: [
      synonym('gauč', 'die Couch',
        type('rozkladací gauč', 'die Schlafcouch', synonym('rozkladacia pohovka', 'das Schlafsofa'))),
      related('sedacia súprava', 'die Sitzgruppe',
        related('kreslo', 'der Sessel', type('hojdacie kreslo', 'der Schaukelstuhl'))),
    ],
    examples: [
      ['Pohovka je veľká a zelená.', 'Das Sofa ist groß und grün.'],
      ['Na pohovke ležia vankúše.', 'Auf dem Sofa liegen Kissen.'],
      ['Sadni si na pohovku.', 'Setz dich aufs Sofa.'],
    ],
  },
  clock: {
    sk: 'nástenné hodiny', de: 'die Wanduhr', gender: 'Feminine (plural only)', plural: 'nástenné hodiny',
    links: [
      related('ciferník', 'das Zifferblatt',
        related('ručička', 'der Zeiger', type('minútová ručička', 'der Minutenzeiger'))),
      related('čas', 'die Zeit',
        related('hodina', 'die Stunde', related('minúta', 'die Minute'))),
    ],
    examples: [
      ['Nástenné hodiny visia vedľa obrazu.', 'Die Wanduhr hängt neben dem Bild.'],
      ['Koľko ukazujú nástenné hodiny?', 'Wie spät ist es auf der Wanduhr?'],
      ['Nástenné hodiny ticho tikajú.', 'Die Wanduhr tickt leise.'],
    ],
  },
  picture: {
    sk: 'obraz', de: 'das Bild', gender: 'Masculine', plural: 'obrazy',
    links: [
      type('krajinomaľba', 'das Landschaftsgemälde',
        related('krajina', 'die Landschaft', related('rieka', 'der Fluss'))),
      related('rám', 'der Rahmen',
        type('pozlátený rám', 'der vergoldete Rahmen', related('zlato', 'das Gold'))),
    ],
    examples: [
      ['Obraz visí nad pohovkou.', 'Das Bild hängt über dem Sofa.'],
      ['Na obraze vidím stromy a rieku.', 'Auf dem Bild sehe ich Bäume und einen Fluss.'],
      ['Tento obraz má zlatý rám.', 'Dieses Bild hat einen goldenen Rahmen.'],
    ],
  },
  wallPlate: {
    sk: 'ozdobný tanier', de: 'der Zierteller', gender: 'Masculine', plural: 'ozdobné taniere',
    links: [
      related('nástenná dekorácia', 'der Wandschmuck',
        related('ozdoba', 'die Verzierung', type('ornament', 'das Ornament'))),
      related('keramika', 'die Keramik',
        related('hlina', 'der Ton', related('hrnčiar', 'der Töpfer'))),
    ],
    examples: [
      ['Ozdobný tanier je okrúhly.', 'Der Zierteller ist rund.'],
      ['Vedľa hodín visia dva ozdobné taniere.', 'Neben der Uhr hängen zwei Zierteller.'],
      ['Babka zbiera ozdobné taniere.', 'Oma sammelt Zierteller.'],
    ],
  },
  switch: {
    sk: 'vypínač', de: 'der Lichtschalter', gender: 'Masculine', plural: 'vypínače',
    links: [
      related('svetlo', 'das Licht',
        related('svietidlo', 'die Leuchte', type('stropné svietidlo', 'die Deckenleuchte'))),
      related('tlačidlo', 'der Knopf',
        related('zvonček', 'die Klingel', type('domový zvonček', 'die Türklingel'))),
    ],
    examples: [
      ['Vypínač je pri dverách.', 'Der Lichtschalter ist neben der Tür.'],
      ['V tme hľadám vypínač.', 'Im Dunkeln suche ich den Lichtschalter.'],
      ['Stlač vypínač.', 'Drück auf den Lichtschalter.'],
    ],
  },
  coffeeTable: {
    sk: 'konferenčný stolík', de: 'der Couchtisch', gender: 'Masculine', plural: 'konferenčné stolíky',
    links: [
      related('stolík', 'der kleine Tisch',
        type('príručný stolík', 'der Beistelltisch', related('nočný stolík', 'der Nachttisch'))),
      related('stolová doska', 'die Tischplatte',
        related('drevo', 'das Holz', type('orechové drevo', 'das Nussbaumholz'))),
    ],
    examples: [
      ['Konferenčný stolík je pred pohovkou.', 'Der Couchtisch steht vor dem Sofa.'],
      ['Na konferenčnom stolíku je košík.', 'Auf dem Couchtisch steht ein Körbchen.'],
      ['Polož časopis na konferenčný stolík.', 'Leg die Zeitschrift auf den Couchtisch.'],
    ],
  },
  basket: {
    sk: 'košík', de: 'das Körbchen', gender: 'Masculine', plural: 'košíky',
    links: [
      type('prútený košík', 'das Weidenkörbchen',
        related('prútie', 'das Flechtwerk', related('vŕba', 'die Weide'))),
      related('kôš', 'der Korb',
        type('nákupný kôš', 'der Einkaufskorb', related('nákup', 'der Einkauf'))),
    ],
    examples: [
      ['Košík stojí na stolíku.', 'Das Körbchen steht auf dem Tischchen.'],
      ['V košíku sú kraslice.', 'Im Körbchen liegen bemalte Ostereier.'],
      ['Podaj mi košík.', 'Gib mir das Körbchen.'],
    ],
  },
  egg: {
    sk: 'kraslica', de: 'das Osterei', gender: 'Feminine', plural: 'kraslice',
    links: [
      synonym('maľované vajíčko', 'das bemalte Ei',
        related('škrupina', 'die Schale', synonym('vaječná škrupina', 'die Eierschale'))),
      related('Veľká noc', 'das Osterfest',
        related('jar', 'der Frühling', related('snežienka', 'das Schneeglöckchen'))),
    ],
    examples: [
      ['Kraslica je farebná.', 'Das Osterei ist bunt.'],
      ['Maľujeme kraslice.', 'Wir bemalen Ostereier.'],
      ['Daj kraslicu do košíka.', 'Leg das Osterei ins Körbchen.'],
    ],
  },
  magazine: {
    sk: 'časopis', de: 'die Zeitschrift', gender: 'Masculine', plural: 'časopisy',
    links: [
      synonym('magazín', 'das Magazin',
        type('týždenník', 'das Wochenmagazin', related('týždeň', 'die Woche'))),
      related('článok', 'der Artikel',
        related('nadpis', 'die Überschrift', related('text', 'der Text'))),
    ],
    examples: [
      ['Časopis leží na stolíku.', 'Die Zeitschrift liegt auf dem Tischchen.'],
      ['Čítam nový časopis.', 'Ich lese eine neue Zeitschrift.'],
      ['V časopise sú pekné fotografie.', 'In der Zeitschrift sind schöne Fotos.'],
    ],
  },
  armchair: {
    sk: 'kreslo', de: 'der Sessel', gender: 'Neuter', plural: 'kreslá',
    links: [
      type('hojdacie kreslo', 'der Schaukelstuhl',
        related('hojdačka', 'die Schaukel', related('ihrisko', 'der Spielplatz'))),
      related('sedadlo', 'der Sitz',
        related('operadlo', 'die Rückenlehne', related('opierka hlavy', 'die Kopfstütze'))),
    ],
    examples: [
      ['Kreslo je zelené.', 'Der Sessel ist grün.'],
      ['V kresle je mäkký vankúš.', 'Im Sessel liegt ein weiches Kissen.'],
      ['V obývačke sú dve kreslá.', 'Im Wohnzimmer stehen zwei Sessel.'],
    ],
  },
  cushion: {
    sk: 'vankúš', de: 'das Kissen', gender: 'Masculine', plural: 'vankúše',
    links: [
      type('ozdobný vankúš', 'das Zierkissen',
        related('ozdoba', 'der Schmuck', synonym('dekorácia', 'die Dekoration'))),
      related('obliečka', 'der Bezug',
        type('obliečka na vankúš', 'der Kissenbezug', related('zips', 'der Reißverschluss'))),
    ],
    examples: [
      ['Vankúš je mäkký.', 'Das Kissen ist weich.'],
      ['Podaj mi ten vankúš.', 'Gib mir das Kissen.'],
      ['Babka šije nové vankúše.', 'Oma näht neue Kissen.'],
    ],
  },
  bike: {
    sk: 'rotoped', de: 'der Heimtrainer', gender: 'Masculine', plural: 'rotopedy',
    links: [
      synonym('stacionárny bicykel', 'das Standfahrrad',
        related('bicykel', 'das Fahrrad', type('horský bicykel', 'das Mountainbike'))),
      related('pedál', 'das Pedal',
        related('kľuka', 'die Kurbel', related('os', 'die Achse'))),
    ],
    examples: [
      ['Rotoped stojí pri stole.', 'Der Heimtrainer steht am Tisch.'],
      ['Cvičím na rotopede.', 'Ich trainiere auf dem Heimtrainer.'],
      ['Nastavím si sedadlo rotopedu.', 'Ich stelle den Sitz des Heimtrainers ein.'],
    ],
  },
  step: {
    sk: 'stupienok', de: 'der Tritt', gender: 'Masculine', plural: 'stupienky',
    links: [
      related('schod', 'die Stufe',
        related('schodisko', 'die Treppe', related('zábradlie', 'das Geländer'))),
      related('rebrík', 'die Leiter',
        type('skladací rebrík', 'die Klappleiter', related('priečka', 'die Sprosse'))),
    ],
    examples: [
      ['Stupienok je nízky.', 'Der Tritt ist niedrig.'],
      ['Postav sa na stupienok.', 'Stell dich auf den Tritt.'],
      ['Vedľa rotopedu sú dva stupienky.', 'Neben dem Heimtrainer sind zwei Stufen.'],
    ],
  },
  tower: {
    sk: 'veža', de: 'der Turm', gender: 'Feminine', plural: 'veže',
    links: [
      type('veža z kociek', 'der Bauklotzturm',
        related('kocka', 'der Würfel', type('hracia kocka', 'der Spielwürfel'))),
      related('stavebnica', 'der Baukasten',
        related('hračka', 'das Spielzeug', type('drevená hračka', 'das Holzspielzeug'))),
    ],
    examples: [
      ['Veža je vysoká.', 'Der Turm ist hoch.'],
      ['Staviame vežu z drevených kociek.', 'Wir bauen einen Turm aus Holzklötzen.'],
      ['Daj pozor, veža padá!', 'Pass auf, der Turm fällt um!'],
    ],
  },
  cabinet: {
    sk: 'obývacia stena', de: 'die Schrankwand', gender: 'Feminine', plural: 'obývacie steny',
    links: [
      related('skriňa', 'der Schrank',
        type('šatníková skriňa', 'der Kleiderschrank', related('vešiak', 'der Kleiderbügel'))),
      related('zásuvka', 'die Schublade',
        synonym('šuplík', 'die Schublade', related('úchytka', 'der Möbelgriff'))),
    ],
    examples: [
      ['Obývacia stena je z dreva.', 'Die Schrankwand ist aus Holz.'],
      ['Na obývacej stene sú vázy.', 'Auf der Schrankwand stehen Vasen.'],
      ['Obývacia stena má veľa zásuviek.', 'Die Schrankwand hat viele Schubladen.'],
    ],
  },
  display: {
    sk: 'vitrína', de: 'die Vitrine', gender: 'Feminine', plural: 'vitríny',
    links: [
      synonym('presklená skriňa', 'der Glasschrank',
        related('sklo', 'das Glas', type('číre sklo', 'das Klarglas'))),
      related('polica', 'das Regalbrett',
        related('regál', 'das Regal', type('knižný regál', 'das Bücherregal'))),
    ],
    examples: [
      ['Vitrína má sklenené dvierka.', 'Die Vitrine hat Glastüren.'],
      ['Vo vitríne sú poháre.', 'In der Vitrine stehen Gläser.'],
      ['Otvorím vitrínu.', 'Ich öffne die Vitrine.'],
    ],
  },
  plate: {
    sk: 'tanier', de: 'der Teller', gender: 'Masculine', plural: 'taniere',
    links: [
      type('hlboký tanier', 'der tiefe Teller',
        related('polievka', 'die Suppe', type('zeleninová polievka', 'die Gemüsesuppe'))),
      related('riad', 'das Geschirr',
        type('porcelánový riad', 'das Porzellangeschirr', related('porcelán', 'das Porzellan'))),
    ],
    examples: [
      ['Tanier je biely.', 'Der Teller ist weiß.'],
      ['Polož tanier na stôl.', 'Stell den Teller auf den Tisch.'],
      ['Po obede umyjem taniere.', 'Nach dem Mittagessen spüle ich die Teller.'],
    ],
  },
  table: {
    sk: 'stôl', de: 'der Tisch', gender: 'Masculine', plural: 'stoly',
    links: [
      type('jedálenský stôl', 'der Esstisch',
        related('jedáleň', 'das Esszimmer', related('kuchyňa', 'die Küche'))),
      type('písací stôl', 'der Schreibtisch',
        related('pracovňa', 'das Arbeitszimmer', related('práca', 'die Arbeit'))),
    ],
    examples: [
      ['Stôl je pri okne.', 'Der Tisch steht am Fenster.'],
      ['Sedíme spolu pri stole.', 'Wir sitzen zusammen am Tisch.'],
      ['Na stole je váza.', 'Auf dem Tisch steht eine Vase.'],
    ],
  },
  cloth: {
    sk: 'obrus', de: 'die Tischdecke', gender: 'Masculine', plural: 'obrusy',
    links: [
      type('čipkovaný obrus', 'die Spitzentischdecke',
        related('čipka', 'die Spitze', type('paličkovaná čipka', 'die Klöppelspitze'))),
      related('prestieranie', 'das Tischset',
        related('obrúsok', 'die Serviette', type('papierový obrúsok', 'die Papierserviette'))),
    ],
    examples: [
      ['Obrus je čistý.', 'Die Tischdecke ist sauber.'],
      ['Prestriem obrus na stôl.', 'Ich breite die Tischdecke auf dem Tisch aus.'],
      ['Na obruse je škvrna.', 'Auf der Tischdecke ist ein Fleck.'],
    ],
  },
  chair: {
    sk: 'stolička', de: 'der Stuhl', gender: 'Feminine', plural: 'stoličky',
    links: [
      type('drevená stolička', 'der Holzstuhl',
        related('drevo', 'das Holz', type('dubové drevo', 'das Eichenholz'))),
      related('stolček', 'der Hocker',
        type('barová stolička', 'der Barhocker', related('bar', 'die Bar'))),
    ],
    examples: [
      ['Stolička je z dreva.', 'Der Stuhl ist aus Holz.'],
      ['Prisuniem stoličku k stolu.', 'Ich schiebe den Stuhl an den Tisch.'],
      ['Sadni si na stoličku.', 'Setz dich auf den Stuhl.'],
    ],
  },
  vase: {
    sk: 'váza', de: 'die Vase', gender: 'Feminine', plural: 'vázy',
    links: [
      type('sklenená váza', 'die Glasvase',
        related('sklár', 'der Glasmacher', related('skláreň', 'die Glashütte'))),
      related('kytica', 'der Blumenstrauß',
        type('kytica ruží', 'der Rosenstrauß', related('ruža', 'die Rose'))),
    ],
    examples: [
      ['Váza stojí na stole.', 'Die Vase steht auf dem Tisch.'],
      ['Do vázy nalejem vodu.', 'Ich gieße Wasser in die Vase.'],
      ['Vo váze sú žlté kvety.', 'In der Vase sind gelbe Blumen.'],
    ],
  },
  flower: {
    sk: 'kvet', de: 'die Blume', gender: 'Masculine', plural: 'kvety',
    links: [
      synonym('kvetina', 'die Blume',
        type('slnečnica', 'die Sonnenblume', related('semienko', 'der Samen'))),
      related('lupeň', 'das Blütenblatt',
        synonym('okvetný lístok', 'das Blütenblatt', related('púčik', 'die Knospe'))),
    ],
    examples: [
      ['Tento kvet je žltý.', 'Diese Blume ist gelb.'],
      ['Kvety krásne voňajú.', 'Die Blumen duften wunderbar.'],
      ['Babka dáva kvety do vázy.', 'Oma stellt die Blumen in die Vase.'],
    ],
  },
  glass: {
    sk: 'pohár', de: 'das Glas', gender: 'Masculine', plural: 'poháre',
    links: [
      type('pohár na víno', 'das Weinglas',
        related('víno', 'der Wein', type('biele víno', 'der Weißwein'))),
      related('nápoj', 'das Getränk',
        type('džús', 'der Saft', type('pomarančový džús', 'der Orangensaft'))),
    ],
    examples: [
      ['Pohár je na stole.', 'Das Glas steht auf dem Tisch.'],
      ['V pohári je džús.', 'Im Glas ist Saft.'],
      ['Chceš pohár vody?', 'Möchtest du ein Glas Wasser?'],
    ],
  },
  case: {
    sk: 'puzdro na okuliare', de: 'das Brillenetui', gender: 'Neuter', plural: 'puzdrá na okuliare',
    links: [
      related('obal', 'die Hülle',
        type('ochranný obal', 'die Schutzhülle', related('ochrana', 'der Schutz'))),
      related('okuliare', 'die Brille',
        type('slnečné okuliare', 'die Sonnenbrille', related('slnko', 'die Sonne'))),
    ],
    examples: [
      ['Puzdro na okuliare je červené.', 'Das Brillenetui ist rot.'],
      ['Hľadám puzdro na okuliare.', 'Ich suche das Brillenetui.'],
      ['Zatvor puzdro na okuliare.', 'Schließ das Brillenetui.'],
    ],
  },
  cup: {
    sk: 'šálka', de: 'die Tasse', gender: 'Feminine', plural: 'šálky',
    links: [
      type('šálka na kávu', 'die Kaffeetasse',
        related('káva', 'der Kaffee', type('ľadová káva', 'der Eiskaffee'))),
      related('hrnček', 'der Becher',
        related('ucho', 'der Henkel', related('rúčka', 'der Griff'))),
    ],
    examples: [
      ['Šálka je horúca.', 'Die Tasse ist heiß.'],
      ['Dáš si šálku čaju?', 'Möchtest du eine Tasse Tee?'],
      ['V šálke je káva.', 'In der Tasse ist Kaffee.'],
    ],
  },
  tv: {
    sk: 'televízor', de: 'der Fernseher', gender: 'Masculine', plural: 'televízory',
    links: [
      synonym('televízny prijímač', 'das Fernsehgerät',
        related('obrazovka', 'der Bildschirm', type('plochá obrazovka', 'der Flachbildschirm'))),
      related('diaľkový ovládač', 'die Fernbedienung',
        related('tlačidlo', 'die Taste', related('vypínač', 'der Schalter'))),
    ],
    examples: [
      ['Televízor je vypnutý.', 'Der Fernseher ist ausgeschaltet.'],
      ['Zapni, prosím, televízor.', 'Schalte bitte den Fernseher ein.'],
      ['Večer pozeráme televízor.', 'Abends sehen wir fern.'],
    ],
  },
  plant: {
    sk: 'rastlina', de: 'die Pflanze', gender: 'Feminine', plural: 'rastliny',
    links: [
      type('izbová rastlina', 'die Zimmerpflanze',
        related('kvetináč', 'der Blumentopf', related('zemina', 'die Erde'))),
      related('list', 'das Blatt',
        related('stonka', 'der Stängel', related('koreň', 'die Wurzel'))),
    ],
    examples: [
      ['Rastlina potrebuje svetlo.', 'Die Pflanze braucht Licht.'],
      ['Polievam rastlinu.', 'Ich gieße die Pflanze.'],
      ['Rastlina má zelené listy.', 'Die Pflanze hat grüne Blätter.'],
    ],
  },
  lamp: {
    sk: 'stojacia lampa', de: 'die Stehlampe', gender: 'Feminine', plural: 'stojacie lampy',
    links: [
      synonym('stojacie svietidlo', 'die Stehleuchte',
        related('tienidlo', 'der Lampenschirm', related('tieň', 'der Schatten'))),
      related('žiarovka', 'die Glühbirne',
        related('svetlo', 'das Licht', type('denné svetlo', 'das Tageslicht'))),
    ],
    examples: [
      ['Stojacia lampa je v rohu.', 'Die Stehlampe steht in der Ecke.'],
      ['Zapnem stojaciu lampu.', 'Ich schalte die Stehlampe ein.'],
      ['Pri stojacej lampe je kreslo.', 'Neben der Stehlampe steht ein Sessel.'],
    ],
  },
  tree: {
    sk: 'vianočný stromček', de: 'der Weihnachtsbaum', gender: 'Masculine', plural: 'vianočné stromčeky',
    links: [
      related('ihličnan', 'der Nadelbaum',
        type('jedľa', 'die Tanne', related('ihličie', 'die Nadeln'))),
      related('vianočná ozdoba', 'der Weihnachtsschmuck',
        type('vianočná guľa', 'die Weihnachtskugel', related('háčik', 'der Haken'))),
    ],
    examples: [
      ['Vianočný stromček je pri okne.', 'Der Weihnachtsbaum steht am Fenster.'],
      ['Zdobíme vianočný stromček.', 'Wir schmücken den Weihnachtsbaum.'],
      ['Pod vianočným stromčekom sú darčeky.', 'Unter dem Weihnachtsbaum liegen Geschenke.'],
    ],
  },
  rug: {
    sk: 'koberec', de: 'der Teppich', gender: 'Masculine', plural: 'koberce',
    links: [
      type('vlnený koberec', 'der Wollteppich',
        related('vlna', 'die Wolle', related('ovca', 'das Schaf'))),
      related('vzor', 'das Muster',
        type('kvetinový vzor', 'das Blumenmuster', related('kvet', 'die Blume'))),
    ],
    examples: [
      ['Koberec má pekný vzor.', 'Der Teppich hat ein schönes Muster.'],
      ['Na koberci stojí kreslo.', 'Auf dem Teppich steht ein Sessel.'],
      ['Vysávam koberce.', 'Ich sauge die Teppiche.'],
    ],
  },
  floor: {
    sk: 'podlaha', de: 'der Fußboden', gender: 'Feminine', plural: 'podlahy',
    links: [
      type('drevená podlaha', 'der Holzboden',
        related('parkety', 'das Parkett', related('lak', 'der Lack'))),
      related('podlahová krytina', 'der Bodenbelag',
        type('dlažba', 'der Fliesenboden', related('dlaždica', 'die Fliese'))),
    ],
    examples: [
      ['Podlaha sa leskne.', 'Der Fußboden glänzt.'],
      ['Na podlahe leží koberec.', 'Auf dem Boden liegt ein Teppich.'],
      ['Umyjem podlahu.', 'Ich wische den Boden.'],
    ],
  },
  wall: {
    sk: 'stena', de: 'die Wand', gender: 'Feminine', plural: 'steny',
    links: [
      type('priečka', 'die Trennwand',
        related('miestnosť', 'der Raum', type('obývačka', 'das Wohnzimmer'))),
      related('múr', 'die Mauer',
        type('tehlový múr', 'die Ziegelmauer', related('tehla', 'der Ziegelstein'))),
    ],
    examples: [
      ['Stena je biela.', 'Die Wand ist weiß.'],
      ['Pri stene stojí skriňa.', 'An der Wand steht ein Schrank.'],
      ['Maľujeme steny.', 'Wir streichen die Wände.'],
    ],
  },
  wallpaper: {
    sk: 'tapeta', de: 'die Tapete', gender: 'Feminine', plural: 'tapety',
    links: [
      type('vzorovaná tapeta', 'die Mustertapete',
        related('ornament', 'das Ornament', synonym('ozdobný motív', 'das Ziermotiv'))),
      related('lepidlo', 'der Klebstoff',
        type('lepidlo na tapety', 'der Tapetenkleister', related('štetec', 'der Pinsel'))),
    ],
    examples: [
      ['Tapeta je červená.', 'Die Tapete ist rot.'],
      ['Na tapete je biely vzor.', 'Auf der Tapete ist ein weißes Muster.'],
      ['Vyberáme novú tapetu.', 'Wir suchen eine neue Tapete aus.'],
    ],
  },
  window: {
    sk: 'okno', de: 'das Fenster', gender: 'Neuter', plural: 'okná',
    links: [
      related('parapet', 'das Fensterbrett',
        related('rám', 'der Rahmen', type('okenný rám', 'der Fensterrahmen'))),
      related('výhľad', 'die Aussicht',
        related('krajina', 'die Landschaft', type('horská krajina', 'die Berglandschaft'))),
    ],
    examples: [
      ['Okno je otvorené.', 'Das Fenster ist offen.'],
      ['Pozri sa von oknom.', 'Schau aus dem Fenster.'],
      ['Zatvor všetky okná.', 'Schließ alle Fenster.'],
    ],
  },
  curtain: {
    sk: 'záclona', de: 'die Gardine', gender: 'Feminine', plural: 'záclony',
    links: [
      related('záves', 'der Vorhang',
        type('zatemňovací záves', 'der Verdunkelungsvorhang', related('tma', 'die Dunkelheit'))),
      related('garníža', 'die Gardinenstange',
        related('krúžok', 'der Ring', related('spona', 'die Klammer'))),
    ],
    examples: [
      ['Záclona je biela.', 'Die Gardine ist weiß.'],
      ['Vietor hýbe záclonou.', 'Der Wind bewegt die Gardine.'],
      ['Babka perie záclony.', 'Oma wäscht die Gardinen.'],
    ],
  },
  radiator: {
    sk: 'radiátor', de: 'der Heizkörper', gender: 'Masculine', plural: 'radiátory',
    links: [
      synonym('vykurovacie teleso', 'der Heizkörper',
        related('kúrenie', 'die Heizung', type('ústredné kúrenie', 'die Zentralheizung'))),
      related('termostat', 'der Thermostat',
        related('teplota', 'die Temperatur', related('teplomer', 'das Thermometer'))),
    ],
    examples: [
      ['Radiátor je teplý.', 'Der Heizkörper ist warm.'],
      ['Pod oknom je radiátor.', 'Unter dem Fenster ist ein Heizkörper.'],
      ['V zime zapíname radiátory.', 'Im Winter drehen wir die Heizkörper auf.'],
    ],
  },
  door: {
    sk: 'dvere', de: 'die Tür', gender: 'Feminine (plural only)', plural: 'dvere',
    links: [
      type('balkónové dvere', 'die Balkontür',
        related('balkón', 'der Balkon', related('zábradlie', 'das Geländer'))),
      related('kľučka', 'die Türklinke',
        related('zámok', 'das Schloss', related('kľúč', 'der Schlüssel'))),
    ],
    examples: [
      ['Dvere sú zatvorené.', 'Die Tür ist geschlossen.'],
      ['Otvor, prosím, dvere.', 'Öffne bitte die Tür.'],
      ['Niekto klope na dvere.', 'Jemand klopft an die Tür.'],
    ],
  },
}

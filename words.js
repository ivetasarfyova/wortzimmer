const synonym = (de, en, ...links) => ({ de, en, relation: 'Synonym', links })
const type = (de, en, ...links) => ({ de, en, relation: 'Type', links })
const related = (de, en, ...links) => ({ de, en, relation: 'Related', links })

export function matchesWord({ de, en, sk, plural, links }, query) {
  return [de, en, sk, plural].some(text => text?.toLowerCase().includes(query))
    || links.some(node => matchesWord(node, query))
}

// The keys also identify the selectable groups in the 3D scene.
export const words = {
  sofa: {
    de: 'das Sofa', en: 'sofa', plural: 'Sofas',
    links: [
      synonym('die Couch', 'couch',
        type('die Schlafcouch', 'sofa bed', synonym('das Schlafsofa', 'sleeper sofa')),
        type('die Eckcouch', 'corner couch', synonym('das Ecksofa', 'corner sofa'))),
      synonym('das Kanapee', 'settee',
        related('das Polstermöbel', 'upholstered furniture', type('der Polstersessel', 'upholstered armchair'))),
      related('das Sitzmöbel', 'piece of seating furniture',
        type('die Sitzbank', 'bench', synonym('die Bank', 'bench'))),
    ],
    examples: [
      ['Das blaue Sofa ist bequem.', 'The blue sofa is comfortable.'],
      ['Ich sitze auf dem Sofa.', 'I’m sitting on the sofa.'],
      ['Leg das Kissen aufs Sofa.', 'Put the cushion on the sofa.'],
    ],
  },
  cushion: {
    de: 'das Kissen', en: 'cushion', plural: 'Kissen',
    links: [
      synonym('das Polster', 'cushion (Austrian)',
        type('das Sitzpolster', 'seat pad', synonym('das Sitzkissen', 'seat cushion'))),
      type('das Dekokissen', 'decorative cushion',
        synonym('das Zierkissen', 'ornamental cushion', related('der Kissenbezug', 'cushion cover'))),
    ],
    examples: [
      ['Das Kissen ist weich.', 'The cushion is soft.'],
      ['Gib mir bitte das gelbe Kissen.', 'Please pass me the yellow cushion.'],
      ['Auf dem Sofa liegen zwei Kissen.', 'There are two cushions on the sofa.'],
    ],
  },
  picture: {
    de: 'das Bild', en: 'picture', plural: 'Bilder',
    links: [
      type('das Gemälde', 'painting',
        type('das Ölgemälde', 'oil painting', synonym('das Ölbild', 'oil painting'))),
      synonym('die Abbildung', 'image',
        type('die Fotografie', 'photograph', synonym('das Foto', 'photo'))),
      related('das Kunstwerk', 'work of art',
        type('das Porträt', 'portrait', synonym('das Bildnis', 'likeness'))),
    ],
    examples: [
      ['Das Bild hängt an der Wand.', 'The picture is hanging on the wall.'],
      ['Wer hat dieses Bild gemalt?', 'Who painted this picture?'],
      ['Mir gefallen die bunten Bilder.', 'I like the colorful pictures.'],
    ],
  },
  chest: {
    de: 'die Truhe', en: 'storage chest', plural: 'Truhen',
    links: [
      related('die Kiste', 'box',
        type('die Holzkiste', 'wooden box', related('der Holzbehälter', 'wooden container'))),
      type('die Schatzkiste', 'treasure chest',
        synonym('die Schatztruhe', 'treasure chest', related('der Schatz', 'treasure'))),
    ],
    examples: [
      ['Die Truhe ist aus Holz.', 'The chest is made of wood.'],
      ['Was ist in der Truhe?', 'What’s in the chest?'],
      ['Ich lege die Decke in die Truhe.', 'I’m putting the blanket in the chest.'],
    ],
  },
  globe: {
    de: 'der Globus', en: 'globe', plural: 'Globen',
    links: [
      synonym('die Erdkugel', 'globe of the Earth',
        synonym('die Weltkugel', 'globe', related('die Weltkarte', 'world map'))),
      type('der Erdglobus', 'terrestrial globe',
        related('der Äquator', 'equator', related('der Breitengrad', 'degree of latitude'))),
    ],
    examples: [
      ['Der Globus steht neben dem Sofa.', 'The globe is next to the sofa.'],
      ['Dreh den Globus langsam.', 'Turn the globe slowly.'],
      ['Findest du Berlin auf dem Globus?', 'Can you find Berlin on the globe?'],
    ],
  },
  armchair: {
    de: 'der Sessel', en: 'armchair', plural: 'Sessel',
    links: [
      synonym('der Lehnstuhl', 'easy chair',
        related('die Armlehne', 'armrest', synonym('die Armstütze', 'arm support'))),
      type('der Polstersessel', 'upholstered armchair',
        type('der Ohrensessel', 'wingback chair', related('die Rückenlehne', 'backrest'))),
    ],
    examples: [
      ['Der Sessel steht vor dem Fenster.', 'The armchair is in front of the window.'],
      ['Ich lese gern im Sessel.', 'I like reading in the armchair.'],
      ['Setz dich in den Sessel!', 'Have a seat in the armchair!'],
    ],
  },
  window: {
    de: 'das Fenster', en: 'window', plural: 'Fenster',
    links: [
      related('die Fensterscheibe', 'windowpane',
        synonym('die Scheibe', 'pane', type('die Glasscheibe', 'pane of glass'))),
      related('die Öffnung', 'opening',
        type('die Fensteröffnung', 'window opening', related('der Fensterrahmen', 'window frame'))),
      related('die Fensterfront', 'wall of windows',
        related('das Panoramafenster', 'picture window', related('die Aussicht', 'view'))),
    ],
    examples: [
      ['Das Fenster ist zu.', 'The window is closed.'],
      ['Kannst du das Fenster öffnen?', 'Can you open the window?'],
      ['Sie schaut aus dem Fenster.', 'She’s looking out of the window.'],
    ],
  },
  curtain: {
    de: 'der Vorhang', en: 'curtain', plural: 'Vorhänge',
    links: [
      synonym('die Gardine', 'curtain',
        related('die Gardinenstange', 'curtain rod', synonym('die Vorhangstange', 'curtain pole'))),
      type('der Stoffvorhang', 'fabric curtain',
        type('der Samtvorhang', 'velvet curtain', related('der Samt', 'velvet'))),
    ],
    examples: [
      ['Der Vorhang ist grau.', 'The curtain is gray.'],
      ['Ich ziehe die Vorhänge zu.', 'I’m closing the curtains.'],
      ['Die Katze sitzt hinter dem Vorhang.', 'The cat is sitting behind the curtain.'],
    ],
  },
  radiator: {
    de: 'der Heizkörper', en: 'radiator', plural: 'Heizkörper',
    links: [
      synonym('der Radiator', 'radiator',
        type('der Ölradiator', 'oil-filled radiator', related('der Elektroheizer', 'electric heater'))),
      related('die Heizung', 'heating system',
        type('die Zentralheizung', 'central heating', related('der Heizkessel', 'boiler'))),
      related('der Wärmegeber', 'heat emitter',
        related('die Wärmequelle', 'heat source', type('der Ofen', 'stove'))),
    ],
    examples: [
      ['Der Heizkörper ist warm.', 'The radiator is warm.'],
      ['Der Heizkörper ist unter dem Fenster.', 'The radiator is under the window.'],
      ['Bitte stell nichts vor den Heizkörper.', 'Please don’t put anything in front of the radiator.'],
    ],
  },
  lamp: {
    de: 'die Stehlampe', en: 'floor lamp', plural: 'Stehlampen',
    links: [
      synonym('die Stehleuchte', 'floor lamp',
        synonym('die Standleuchte', 'standing light', type('der Deckenfluter', 'uplighter'))),
      related('die Bodenlampe', 'floor light',
        related('der Lampenschirm', 'lampshade', related('das Licht', 'light'))),
    ],
    examples: [
      ['Die Stehlampe steht in der Ecke.', 'The floor lamp is in the corner.'],
      ['Mach bitte die Stehlampe an.', 'Please turn on the floor lamp.'],
      ['Wir brauchen eine neue Stehlampe.', 'We need a new floor lamp.'],
    ],
  },
  rug: {
    de: 'der Teppich', en: 'rug', plural: 'Teppiche',
    links: [
      related('der Fußbodenbelag', 'floor covering',
        synonym('der Bodenbelag', 'flooring', type('der Teppichboden', 'fitted carpet'))),
      type('der Läufer', 'runner',
        type('der Flurläufer', 'hall runner', related('der Flur', 'hallway'))),
      related('die Matte', 'mat',
        type('die Fußmatte', 'doormat', synonym('der Fußabtreter', 'door mat'))),
    ],
    examples: [
      ['Der Teppich ist bunt.', 'The rug is colorful.'],
      ['Der Tisch steht auf dem Teppich.', 'The table is on the rug.'],
      ['Am Samstag sauge ich den Teppich.', 'On Saturday I vacuum the rug.'],
    ],
  },
  table: {
    de: 'der Couchtisch', en: 'coffee table', plural: 'Couchtische',
    links: [
      synonym('der Sofatisch', 'sofa table',
        related('der Wohnzimmertisch', 'living-room table', related('das Wohnzimmer', 'living room'))),
      related('der Beistelltisch', 'side table',
        type('der Nachttisch', 'bedside table', synonym('das Nachtkästchen', 'nightstand'))),
    ],
    examples: [
      ['Der Couchtisch ist niedrig.', 'The coffee table is low.'],
      ['Das Buch liegt auf dem Couchtisch.', 'The book is on the coffee table.'],
      ['Wir stellen den Couchtisch vor das Sofa.', 'We put the coffee table in front of the sofa.'],
    ],
  },
  book: {
    de: 'das Buch', en: 'book', plural: 'Bücher',
    links: [
      related('das Werk', 'work',
        type('der Roman', 'novel', type('der Kriminalroman', 'crime novel'))),
      synonym('der Band', 'volume',
        type('der Bildband', 'illustrated book', type('der Fotoband', 'photo book'))),
      related('die Lesung', 'reading',
        type('die Autorenlesung', 'author reading', related('der Autor', 'author'))),
    ],
    examples: [
      ['Das Buch ist spannend.', 'The book is exciting.'],
      ['Ich lese ein Buch auf Deutsch.', 'I’m reading a book in German.'],
      ['Wem gehören diese Bücher?', 'Who do these books belong to?'],
    ],
  },
  glass: {
    de: 'das Glas', en: 'drinking glass', plural: 'Gläser',
    links: [
      synonym('das Trinkglas', 'drinking glass',
        type('das Wasserglas', 'water glass', related('das Wasser', 'water')),
        type('das Weinglas', 'wine glass', type('das Rotweinglas', 'red wine glass'))),
      related('das Becherglas', 'laboratory beaker',
        related('der Messbecher', 'measuring cup', related('die Skala', 'scale'))),
    ],
    examples: [
      ['Das Glas ist leer.', 'The glass is empty.'],
      ['Möchtest du ein Glas Wasser?', 'Would you like a glass of water?'],
      ['Ich spüle die Gläser ab.', 'I’m washing the glasses.'],
    ],
  },
  shelf: {
    de: 'das Regal', en: 'shelving unit', plural: 'Regale',
    links: [
      type('das Bücherregal', 'bookcase',
        related('der Bücherschrank', 'book cabinet', related('die Schranktür', 'cabinet door'))),
      type('das Wandregal', 'wall shelf',
        type('das Schweberegal', 'floating shelf', related('die Wandhalterung', 'wall bracket'))),
      related('das Ablagebrett', 'storage shelf',
        related('das Regalbrett', 'shelf board', synonym('der Regalboden', 'shelf'))),
    ],
    examples: [
      ['Das Regal steht an der Wand.', 'The shelving unit is against the wall.'],
      ['Die Bücher stehen im Regal.', 'The books are on the shelf.'],
      ['Stell die Vase auf das Regal.', 'Put the vase on top of the shelving unit.'],
    ],
  },
  vase: {
    de: 'die Vase', en: 'vase', plural: 'Vasen',
    links: [
      type('die Blumenvase', 'flower vase',
        related('der Blumenstrauß', 'bouquet', synonym('das Bukett', 'bouquet'))),
      related('das Gefäß', 'vessel',
        type('das Glasgefäß', 'glass vessel', type('die Glasvase', 'glass vase'))),
    ],
    examples: [
      ['Die Vase ist aus Glas.', 'The vase is made of glass.'],
      ['Ich fülle die Vase mit Wasser.', 'I fill the vase with water.'],
      ['Die Blumen stehen in der Vase.', 'The flowers are in the vase.'],
    ],
  },
  flower: {
    de: 'die Blume', en: 'flower', plural: 'Blumen',
    links: [
      related('die Pflanze', 'plant',
        synonym('das Gewächs', 'plant', type('das Gewürzkraut', 'culinary herb'))),
      related('die Blüte', 'blossom',
        related('das Blütenblatt', 'petal', related('die Blütenkrone', 'corolla'))),
      type('die Rose', 'rose',
        type('die Heckenrose', 'wild rose', related('die Hagebutte', 'rose hip'))),
    ],
    examples: [
      ['Die Blume duftet gut.', 'The flower smells lovely.'],
      ['Welche Blume gefällt dir?', 'Which flower do you like?'],
      ['Er bringt mir frische Blumen.', 'He brings me fresh flowers.'],
    ],
  },
  plant: {
    de: 'die Pflanze', en: 'plant', plural: 'Pflanzen',
    links: [
      synonym('das Gewächs', 'plant',
        type('das Holzgewächs', 'woody plant', synonym('das Gehölz', 'woody plant'))),
      type('die Grünpflanze', 'foliage plant',
        type('der Farn', 'fern', related('der Wedel', 'frond'))),
      type('die Zimmerpflanze', 'houseplant',
        related('der Blumentopf', 'flowerpot', related('der Übertopf', 'decorative outer pot'))),
    ],
    examples: [
      ['Die Pflanze braucht Licht.', 'The plant needs light.'],
      ['Ich gieße die Pflanze jeden Sonntag.', 'I water the plant every Sunday.'],
      ['Meine Pflanzen wachsen schnell.', 'My plants grow quickly.'],
    ],
  },
  desk: {
    de: 'der Schreibtisch', en: 'desk', plural: 'Schreibtische',
    links: [
      related('der Arbeitstisch', 'work table',
        type('die Werkbank', 'workbench', related('die Arbeitsplatte', 'worktop'))),
      synonym('der Bürotisch', 'office desk',
        type('der Eckschreibtisch', 'corner desk', related('die Tischplatte', 'desktop'))),
    ],
    examples: [
      ['Der Schreibtisch ist weiß.', 'The desk is white.'],
      ['Ich arbeite am Schreibtisch.', 'I work at the desk.'],
      ['Heute räume ich meinen Schreibtisch auf.', 'Today I’m tidying my desk.'],
    ],
  },
  monitor: {
    de: 'der Bildschirm', en: 'monitor', plural: 'Bildschirme',
    links: [
      synonym('der Monitor', 'monitor',
        type('der Flachbildmonitor', 'flat-panel monitor', synonym('der Flachbildschirm', 'flat screen'))),
      synonym('das Display', 'display',
        type('der Touchscreen', 'touchscreen', synonym('der Berührungsbildschirm', 'touch-sensitive screen'))),
      related('die Anzeige', 'display panel',
        type('die Digitalanzeige', 'digital display', related('die Ziffer', 'digit'))),
    ],
    examples: [
      ['Der Bildschirm ist zu hell.', 'The monitor is too bright.'],
      ['Ich schalte den Bildschirm aus.', 'I turn off the monitor.'],
      ['Was siehst du auf dem Bildschirm?', 'What do you see on the screen?'],
    ],
  },
  laptop: {
    de: 'der Laptop', en: 'laptop', plural: 'Laptops',
    links: [
      synonym('das Notebook', 'notebook computer',
        synonym('der Notebook-PC', 'notebook PC', type('das Netbook', 'netbook'))),
      synonym('der Klapprechner', 'laptop computer',
        related('der Rechner', 'computer', synonym('der Computer', 'computer'))),
    ],
    examples: [
      ['Mein Laptop ist neu.', 'My laptop is new.'],
      ['Ich lade den Laptop auf.', 'I’m charging the laptop.'],
      ['Sie schreibt eine E-Mail auf ihrem Laptop.', 'She’s writing an email on her laptop.'],
    ],
  },
  chair: {
    de: 'der Bürostuhl', en: 'office chair', plural: 'Bürostühle',
    links: [
      synonym('der Schreibtischstuhl', 'desk chair',
        related('die Sitzfläche', 'seat surface', related('die Sitzhöhe', 'seat height'))),
      related('der Drehstuhl', 'swivel chair',
        type('der Bürodrehstuhl', 'swivel office chair', related('die Stuhlrolle', 'chair caster'))),
    ],
    examples: [
      ['Der Bürostuhl hat fünf Rollen.', 'The office chair has five wheels.'],
      ['Ich stelle den Bürostuhl höher.', 'I raise the office chair.'],
      ['Er dreht sich auf dem Bürostuhl.', 'He spins around on the office chair.'],
    ],
  },
  mouse: {
    de: 'die Maus', en: 'mouse', plural: 'Mäuse',
    links: [
      synonym('die Computermaus', 'computer mouse',
        type('die Funkmaus', 'wireless mouse', type('die Bluetooth-Maus', 'Bluetooth mouse')),
        type('die Kabelmaus', 'wired mouse', related('das Mauskabel', 'mouse cable'))),
      related('der Mauszeiger', 'mouse pointer',
        synonym('der Cursor', 'cursor', type('der Textcursor', 'text cursor'))),
    ],
    examples: [
      ['Die Maus liegt neben dem Laptop.', 'The mouse is next to the laptop.'],
      ['Ich klicke mit der Maus auf das Bild.', 'I click on the picture with the mouse.'],
      ['Meine Maus funktioniert nicht.', 'My mouse isn’t working.'],
    ],
  },
  cup: {
    de: 'die Tasse', en: 'cup', plural: 'Tassen',
    links: [
      related('der Becher', 'mug',
        type('der Kaffeebecher', 'coffee mug', related('der Thermobecher', 'insulated mug'))),
      type('die Kaffeetasse', 'coffee cup',
        related('die Untertasse', 'saucer', synonym('der Unterteller', 'saucer'))),
    ],
    examples: [
      ['Die Tasse ist blau.', 'The cup is blue.'],
      ['Ich trinke eine Tasse Tee.', 'I’m drinking a cup of tea.'],
      ['Kannst du mir die Tasse reichen?', 'Can you pass me the cup?'],
    ],
  },
  door: {
    de: 'die Tür', en: 'door', plural: 'Türen',
    links: [
      synonym('die Türe', 'door (variant)',
        type('die Haustür', 'front door', synonym('die Hauseingangstür', 'entrance door'))),
      related('die Pforte', 'gateway',
        type('die Gartenpforte', 'garden gate', synonym('das Gartentor', 'garden gate'))),
      related('der Eingang', 'entrance',
        related('der Durchgang', 'passage', synonym('die Passage', 'passageway'))),
    ],
    examples: [
      ['Die Tür ist offen.', 'The door is open.'],
      ['Mach bitte die Tür zu.', 'Please close the door.'],
      ['Jemand klopft an die Tür.', 'Someone is knocking on the door.'],
    ],
  },
  floor: {
    de: 'der Fußboden', en: 'floor', plural: 'Fußböden',
    links: [
      synonym('der Boden', 'floor',
        type('der Holzboden', 'wooden floor', type('der Dielenboden', 'plank floor'))),
      related('die Bodenfläche', 'floor surface',
        related('der Bodenbelag', 'floor covering', synonym('der Fußbodenbelag', 'flooring'))),
    ],
    examples: [
      ['Der Fußboden ist aus Holz.', 'The floor is made of wood.'],
      ['Das Kind spielt auf dem Fußboden.', 'The child is playing on the floor.'],
      ['Ich wische den Fußboden.', 'I’m mopping the floor.'],
    ],
  },
  wall: {
    de: 'die Wand', en: 'wall', plural: 'Wände',
    links: [
      related('die Mauer', 'masonry wall',
        type('die Ziegelmauer', 'brick wall', synonym('die Backsteinmauer', 'brick wall'))),
      type('die Trennwand', 'partition',
        related('der Raumteiler', 'room divider', type('der Paravent', 'folding screen'))),
      related('die Raumbegrenzung', 'room boundary',
        related('die Zimmerdecke', 'ceiling', synonym('die Decke', 'ceiling'))),
    ],
    examples: [
      ['Die Wand ist weiß.', 'The wall is white.'],
      ['Ich hänge ein Bild an die Wand.', 'I’m hanging a picture on the wall.'],
      ['Wir streichen die Wände.', 'We’re painting the walls.'],
    ],
  },
}

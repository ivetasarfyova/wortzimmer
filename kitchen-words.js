import { slovak } from './slovak.js'

const type = (sk, de, ...links) => ({ sk, de, relation: 'Type', links })
const related = (sk, de, ...links) => ({ sk, de, relation: 'Related', links })

export const kitchenWords = {
  kitchenCabinet: {
    sk: 'kuchynská skrinka', de: 'der Küchenschrank', gender: 'Feminine', plural: 'kuchynské skrinky',
    links: [
      type('závesná skrinka', 'der Hängeschrank', related('stena', 'die Wand', type('tehlová stena', 'die Ziegelwand'))),
      related('dvierka', 'die Schranktür', related('úchytka', 'der Möbelgriff', related('kov', 'das Metall'))),
    ],
    examples: [
      ['Kuchynská skrinka je svetlá.', 'Der Küchenschrank ist hell.'],
      ['V kuchynskej skrinke sú taniere.', 'Im Küchenschrank stehen Teller.'],
      ['Otvorím kuchynskú skrinku.', 'Ich öffne den Küchenschrank.'],
    ],
  },
  sink: {
    sk: 'drez', de: 'die Spüle', gender: 'Masculine', plural: 'drezy',
    links: [
      type('kuchynský drez', 'die Küchenspüle', related('umývanie', 'das Spülen', related('čistota', 'die Sauberkeit'))),
      related('odtok', 'der Abfluss', related('potrubie', 'das Rohr', type('odpadové potrubie', 'das Abflussrohr'))),
    ],
    examples: [
      ['Drez je pri okne.', 'Die Spüle ist am Fenster.'],
      ['V dreze umývam riad.', 'In der Spüle wasche ich das Geschirr ab.'],
      ['Vyčistím drez po obede.', 'Ich reinige die Spüle nach dem Mittagessen.'],
    ],
  },
  faucet: {
    sk: 'vodovodný kohútik', de: 'der Wasserhahn', gender: 'Masculine', plural: 'vodovodné kohútiky',
    links: [
      related('voda', 'das Wasser', type('pitná voda', 'das Trinkwasser', related('pohár', 'das Glas'))),
      related('vodovodná batéria', 'die Armatur', related('páka', 'der Hebel', related('rukoväť', 'der Griff'))),
    ],
    examples: [
      ['Vodovodný kohútik je nad drezom.', 'Der Wasserhahn ist über der Spüle.'],
      ['Otvorím vodovodný kohútik.', 'Ich drehe den Wasserhahn auf.'],
      ['Z vodovodného kohútika tečie voda.', 'Aus dem Wasserhahn fließt Wasser.'],
    ],
  },
  countertop: {
    sk: 'pracovná doska', de: 'die Arbeitsplatte', gender: 'Feminine', plural: 'pracovné dosky',
    links: [
      type('kuchynská pracovná doska', 'die Küchenarbeitsplatte', related('kuchyňa', 'die Küche', related('varenie', 'das Kochen'))),
      related('povrch', 'die Oberfläche', related('materiál', 'das Material', type('kameň', 'der Stein'))),
    ],
    examples: [
      ['Pracovná doska je sivá.', 'Die Arbeitsplatte ist grau.'],
      ['Na pracovnej doske krájam zeleninu.', 'Auf der Arbeitsplatte schneide ich Gemüse.'],
      ['Utriem pracovnú dosku.', 'Ich wische die Arbeitsplatte ab.'],
    ],
  },
  refrigerator: {
    sk: 'chladnička', de: 'der Kühlschrank', gender: 'Feminine', plural: 'chladničky',
    links: [
      related('chladenie', 'die Kühlung', related('chlad', 'die Kälte', related('teplota', 'die Temperatur'))),
      related('mraznička', 'der Gefrierschrank', related('mrazenie', 'das Gefrieren', related('ľad', 'das Eis'))),
    ],
    examples: [
      ['Chladnička je biela.', 'Der Kühlschrank ist weiß.'],
      ['Mlieko je v chladničke.', 'Die Milch steht im Kühlschrank.'],
      ['Zatvor dvere chladničky.', 'Schließ die Kühlschranktür.'],
    ],
  },
  microwave: {
    sk: 'mikrovlnná rúra', de: 'die Mikrowelle', gender: 'Feminine', plural: 'mikrovlnné rúry',
    links: [
      related('ohrievanie', 'das Aufwärmen', related('teplo', 'die Wärme', related('teplota', 'die Temperatur'))),
      related('spotrebič', 'das Haushaltsgerät', type('elektrický spotrebič', 'das Elektrogerät', related('elektrina', 'der Strom'))),
    ],
    examples: [
      ['Mikrovlnná rúra stojí na linke.', 'Die Mikrowelle steht auf der Küchenzeile.'],
      ['V mikrovlnnej rúre ohrievam obed.', 'In der Mikrowelle wärme ich das Mittagessen auf.'],
      ['Mikrovlnnú rúru treba vyčistiť.', 'Die Mikrowelle muss gereinigt werden.'],
    ],
  },
  stove: {
    sk: 'sporák', de: 'der Herd', gender: 'Masculine', plural: 'sporáky',
    links: [
      type('elektrický sporák', 'der Elektroherd', related('elektrina', 'der Strom', related('zásuvka', 'die Steckdose'))),
      related('platňa', 'die Herdplatte', related('hrniec', 'der Topf', related('pokrievka', 'der Deckel'))),
    ],
    examples: [
      ['Sporák je v kuchyni.', 'Der Herd steht in der Küche.'],
      ['Na sporáku varím polievku.', 'Auf dem Herd koche ich Suppe.'],
      ['Po varení vypnem sporák.', 'Nach dem Kochen schalte ich den Herd aus.'],
    ],
  },
  oven: {
    sk: 'rúra', de: 'der Backofen', gender: 'Feminine', plural: 'rúry',
    links: [
      related('pečenie', 'das Backen', related('cesto', 'der Teig', type('kysnuté cesto', 'der Hefeteig'))),
      related('plech', 'das Backblech', related('koláč', 'der Kuchen', type('jablkový koláč', 'der Apfelkuchen'))),
    ],
    examples: [
      ['Rúra je pod sporákom.', 'Der Backofen ist unter dem Herd.'],
      ['V rúre sa pečie koláč.', 'Im Backofen backt ein Kuchen.'],
      ['Predhrejem rúru na pečenie.', 'Ich heize den Backofen vor.'],
    ],
  },
  bench: {
    sk: 'lavica', de: 'die Bank', gender: 'Feminine', plural: 'lavice',
    links: [
      type('rohová lavica', 'die Eckbank', related('roh', 'die Ecke', related('miesto', 'der Platz'))),
      related('sedadlo', 'der Sitz', related('čalúnenie', 'die Polsterung', related('látka', 'der Stoff'))),
    ],
    examples: [
      ['Lavica stojí pri stole.', 'Die Bank steht am Tisch.'],
      ['Na lavici sú mäkké vankúše.', 'Auf der Bank liegen weiche Kissen.'],
      ['Sadneme si na lavicu.', 'Wir setzen uns auf die Bank.'],
    ],
  },
  bowl: {
    sk: 'misa', de: 'die Schüssel', gender: 'Feminine', plural: 'misy',
    links: [
      type('miešacia misa', 'die Rührschüssel', related('miešanie', 'das Rühren', related('lyžica', 'der Löffel'))),
      type('šalátová misa', 'die Salatschüssel', related('šalát', 'der Salat', type('zeleninový šalát', 'der Gemüsesalat'))),
    ],
    examples: [
      ['Misa je na stole.', 'Die Schüssel steht auf dem Tisch.'],
      ['Do misy dám múku.', 'Ich gebe Mehl in die Schüssel.'],
      ['Po pečení umyjem misu.', 'Nach dem Backen spüle ich die Schüssel.'],
    ],
  },
  cake: {
    sk: 'koláč', de: 'der Kuchen', gender: 'Masculine', plural: 'koláče',
    links: [
      type('jablkový koláč', 'der Apfelkuchen', related('jablko', 'der Apfel', type('zelené jablko', 'der grüne Apfel'))),
      related('pečivo', 'das Gebäck', type('buchta', 'die Buchtel', related('lekvár', 'die Marmelade'))),
    ],
    examples: [
      ['Koláč vonia po jablkách.', 'Der Kuchen duftet nach Äpfeln.'],
      ['Babka pečie koláč.', 'Oma backt einen Kuchen.'],
      ['Dáme si kúsok koláča.', 'Wir nehmen uns ein Stück Kuchen.'],
    ],
  },
  board: {
    sk: 'doska na krájanie', de: 'das Schneidebrett', gender: 'Feminine', plural: 'dosky na krájanie',
    links: [
      type('drevená doska', 'das Holzbrett', related('drevo', 'das Holz', type('bukové drevo', 'das Buchenholz'))),
      related('krájanie', 'das Schneiden', related('nôž', 'das Messer', type('kuchynský nôž', 'das Küchenmesser'))),
    ],
    examples: [
      ['Doska na krájanie je drevená.', 'Das Schneidebrett ist aus Holz.'],
      ['Na doske na krájanie krájam chlieb.', 'Auf dem Schneidebrett schneide ich Brot.'],
      ['Umyjem dosku na krájanie.', 'Ich wasche das Schneidebrett ab.'],
    ],
  },
  ...Object.fromEntries(['table', 'cloth', 'chair', 'plate', 'cup', 'glass', 'tv',
    'window', 'curtain', 'radiator', 'floor', 'wall'].map(key => [key, slovak[key]])),
}

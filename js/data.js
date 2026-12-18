// Gemeinsame Spieldaten: Figuren, Möbel, Szenen. Wird von der App und vom Generator benutzt.

export const FIGURES = {
  bruno:    { name: 'Butler Bruno',      short: 'Bruno',    g: 'm', color: '#FF9F5A', skin: '#F2C9A0', hair: 'short', hairColor: '#3B2A20', cloth: '#0F0A1E', accent: '#F5EEDC', acc: ['mustache', 'bow'] },
  gisela:   { name: 'Gräfin Gisela',     short: 'Gisela',   g: 'f', color: '#C9A2FF', skin: '#F6D7C3', hair: 'bun', hairColor: '#ECE6F7', cloth: '#5B2E7A', accent: '#FFD166', acc: ['earring'] },
  kuno:     { name: 'Koch Kuno',         short: 'Kuno',     g: 'm', color: '#7EE8C4', skin: '#E0A878', hair: 'short', hairColor: '#2A1C14', cloth: '#F5EEDC', accent: '#FF6B6B', acc: ['mustache', 'chef'] },
  mira:     { name: 'Madame Mira',       short: 'Mira',     g: 'f', color: '#FF7FA3', skin: '#C98B62', hair: 'long', hairColor: '#1A1025', cloth: '#7A2E5B', accent: '#7A2E5B', acc: ['earring', 'scarf'] },
  pelz:     { name: 'Professor Pelz',    short: 'Pelz',     g: 'm', color: '#FFD166', skin: '#F2C9A0', hair: 'bald', hairColor: '#D9D4E6', cloth: '#5A4636', accent: '#FFD166', acc: ['glasses', 'beard'] },
  rosa:     { name: 'Rosa Rabe',         short: 'Rosa',     g: 'f', color: '#8EC5FF', skin: '#FBE3D6', hair: 'long', hairColor: '#0F0A1E', cloth: '#0F0A1E', accent: '#B23A5A', acc: ['beret'] },
  gustav:   { name: 'Gärtner Gustav',    short: 'Gustav',   g: 'm', color: '#9BE38A', skin: '#D99C6E', hair: 'curly', hairColor: '#6B4A2E', cloth: '#3E6B3A', accent: '#3E6B3A', acc: ['beard'] },
  kralle:   { name: 'Kapitän Kralle',    short: 'Kralle',   g: 'm', color: '#5FB7D9', skin: '#E8B48A', hair: 'short', hairColor: '#ECE6F7', cloth: '#1E3A66', accent: '#1E3A66', acc: ['beard', 'cap'] },
  dunkel:   { name: 'Doktor Dunkel',     short: 'Dunkel',   g: 'm', color: '#A7B0C8', skin: '#EED2BC', hair: 'spiky', hairColor: '#2A2A3A', cloth: '#F5EEDC', accent: '#1E1633', acc: ['glasses'] },
  zita:     { name: 'Zofe Zita',         short: 'Zita',     g: 'f', color: '#FFB3C7', skin: '#8D5A3B', hair: 'bun', hairColor: '#1A1025', cloth: '#0F0A1E', accent: '#F5EEDC', acc: ['earring', 'bow'] },
  vlad:     { name: 'Graf Vlad',         short: 'Vlad',     g: 'm', color: '#E05A6A', skin: '#E9E4F2', hair: 'short', hairColor: '#0F0A1E', cloth: '#0F0A1E', accent: '#B0182E', acc: ['fangs', 'bow'] },
  hilda:    { name: 'Hexe Hilda',        short: 'Hilda',    g: 'f', color: '#B4E36B', skin: '#CFE8B8', hair: 'long', hairColor: '#E07A2E', cloth: '#2B2147', accent: '#B4E36B', acc: ['witch'] },
  olga:     { name: 'Oma Olga',          short: 'Olga',     g: 'f', color: '#F2A6E8', skin: '#F6D7C3', hair: 'curly', hairColor: '#ECE6F7', cloth: '#7A4A8A', accent: '#7A4A8A', acc: ['glasses'] },
  schorsch: { name: 'Schaffner Schorsch', short: 'Schorsch', g: 'm', color: '#6FA8FF', skin: '#C98B62', hair: 'short', hairColor: '#2A1C14', cloth: '#2B3E7A', accent: '#C0392B', acc: ['mustache', 'cap'] },
  trude:    { name: 'Tante Trude',       short: 'Trude',    g: 'f', color: '#FFC48A', skin: '#F2C9A0', hair: 'bun', hairColor: '#8A4B2A', cloth: '#9A5B2E', accent: '#FFD166', acc: ['glasses', 'earring'] },
  lumpen:   { name: 'Lord Lumpen',       short: 'Lumpen',   g: 'm', color: '#D6CCF0', skin: '#F6D7C3', hair: 'bald', hairColor: '#B8B2C8', cloth: '#0F0A1E', accent: '#B23A5A', acc: ['monocle', 'mustache', 'top'] },
  moor:     { name: 'Miss Moor',         short: 'Moor',     g: 'f', color: '#66D9C9', skin: '#6E432B', hair: 'curly', hairColor: '#0F0A1E', cloth: '#1F5F5A', accent: '#FFD166', acc: ['earring'] },
  jakob:    { name: 'Jäger Jakob',       short: 'Jakob',    g: 'm', color: '#C79A6B', skin: '#E8B48A', hair: 'spiky', hairColor: '#C25A2A', cloth: '#4A5A2A', accent: '#4A5A2A', acc: ['beard', 'beret'] },
};

// Möbel. code = ein Zeichen im Fall-Format. walk = man kann auf dem Feld sein.
export const OBJECTS = {
  s: { id: 'stuhl',     name: 'Stuhl',     walk: true,  on: 'saß auf einem Stuhl',      next: 'neben einem Stuhl',     art: 'einen Stuhl' },
  e: { id: 'sessel',    name: 'Sessel',    walk: true,  on: 'saß in einem Sessel',      next: 'neben einem Sessel',    art: 'einen Sessel' },
  b: { id: 'bett',      name: 'Bett',      walk: true,  on: 'lag in einem Bett',        next: 'neben einem Bett',      art: 'ein Bett' },
  t: { id: 'teppich',   name: 'Teppich',   walk: true,  on: 'stand auf einem Teppich',  next: 'neben einem Teppich',   art: 'einen Teppich' },
  n: { id: 'bank',      name: 'Bank',      walk: true,  on: 'saß auf einer Bank',       next: 'neben einer Bank',      art: 'eine Bank' },
  T: { id: 'tisch',     name: 'Tisch',     walk: false, next: 'neben einem Tisch',      art: 'einen Tisch' },
  P: { id: 'pflanze',   name: 'Pflanze',   walk: false, next: 'neben einer Pflanze',    art: 'eine Pflanze' },
  F: { id: 'fernseher', name: 'Fernseher', walk: false, next: 'neben einem Fernseher',  art: 'einen Fernseher' },
  W: { id: 'fenster',   name: 'Fenster',   walk: false, next: 'neben einem Fenster',    art: 'ein Fenster' },
  R: { id: 'regal',     name: 'Regal',     walk: false, next: 'neben einem Regal',      art: 'ein Regal' },
  U: { id: 'standuhr',  name: 'Standuhr',  walk: false, next: 'neben einer Standuhr',   art: 'eine Standuhr' },
  K: { id: 'kamin',     name: 'Kamin',     walk: false, next: 'neben einem Kamin',      art: 'einen Kamin' },
};
export const WALK_CODES = 'sebtn';
export const BLOCK_CODES = 'TPFWRUK';

// Szenen mit Räumen. dat = "in welchem Raum" (Dativ mit Präposition).
const R = (name, dat) => ({ name, dat });
export const SCENES = [
  { id: 'schloss', name: 'Schloss Schauerstein', at: 'auf Schloss Schauerstein', intro: 'Auf Schloss Schauerstein heulte der Wind um die Türme.',
    rooms: [R('Küche', 'in der Küche'), R('Salon', 'im Salon'), R('Bibliothek', 'in der Bibliothek'), R('Wintergarten', 'im Wintergarten'), R('Flur', 'im Flur'), R('Ballsaal', 'im Ballsaal'), R('Gruft', 'in der Gruft'), R('Turmzimmer', 'im Turmzimmer'), R('Weinkeller', 'im Weinkeller'), R('Kapelle', 'in der Kapelle'), R('Speisesaal', 'im Speisesaal'), R('Rüstkammer', 'in der Rüstkammer')] },
  { id: 'villa', name: 'Villa Nebelhain', at: 'in der Villa Nebelhain', intro: 'Dichter Nebel lag über der Villa Nebelhain.',
    rooms: [R('Küche', 'in der Küche'), R('Wohnzimmer', 'im Wohnzimmer'), R('Arbeitszimmer', 'im Arbeitszimmer'), R('Schlafzimmer', 'im Schlafzimmer'), R('Bad', 'im Bad'), R('Dachboden', 'auf dem Dachboden'), R('Garten', 'im Garten'), R('Musikzimmer', 'im Musikzimmer'), R('Diele', 'in der Diele'), R('Keller', 'im Keller'), R('Veranda', 'auf der Veranda'), R('Gästezimmer', 'im Gästezimmer')] },
  { id: 'hotel', name: 'Hotel Mitternacht', at: 'im Hotel Mitternacht', intro: 'Im Hotel Mitternacht checkte um zwölf Uhr nachts niemand mehr aus.',
    rooms: [R('Lobby', 'in der Lobby'), R('Bar', 'in der Bar'), R('Zimmer 13', 'in Zimmer 13'), R('Restaurant', 'im Restaurant'), R('Wäscherei', 'in der Wäscherei'), R('Terrasse', 'auf der Terrasse'), R('Hotelküche', 'in der Hotelküche'), R('Fitnessraum', 'im Fitnessraum'), R('Suite', 'in der Suite'), R('Rezeption', 'an der Rezeption'), R('Kofferraum', 'im Kofferraum'), R('Spa', 'im Spa')] },
  { id: 'zug', name: 'Geisterzug', at: 'im Geisterzug', intro: 'Der Geisterzug ratterte durch die stockdunkle Nacht.',
    rooms: [R('Speisewagen', 'im Speisewagen'), R('Schlafwagen', 'im Schlafwagen'), R('Gepäckwagen', 'im Gepäckwagen'), R('Lok', 'in der Lok'), R('Abteil A', 'in Abteil A'), R('Abteil B', 'in Abteil B'), R('Aussichtswagen', 'im Aussichtswagen'), R('Postwagen', 'im Postwagen'), R('Barwagen', 'im Barwagen'), R('Abteil C', 'in Abteil C'), R('Salonwagen', 'im Salonwagen'), R('Zugküche', 'in der Zugküche')] },
  { id: 'zirkus', name: 'Gruselzirkus', at: 'im Gruselzirkus', intro: 'Im Gruselzirkus flackerten die Laternen im Wind.',
    rooms: [R('Manege', 'in der Manege'), R('Wahrsagezelt', 'im Wahrsagezelt'), R('Tierwagen', 'im Tierwagen'), R('Kasse', 'an der Kasse'), R('Spiegelkabinett', 'im Spiegelkabinett'), R('Clownwagen', 'im Clownwagen'), R('Requisite', 'in der Requisite'), R('Imbiss', 'am Imbiss'), R('Garderobe', 'in der Garderobe'), R('Geisterbahn', 'in der Geisterbahn'), R('Zuschauerränge', 'auf den Zuschauerrängen'), R('Stall', 'im Stall')] },
  { id: 'museum', name: 'Museum Moderstaub', at: 'im Museum Moderstaub', intro: 'Im Museum Moderstaub knarrten nachts die alten Dielen.',
    rooms: [R('Ägyptensaal', 'im Ägyptensaal'), R('Ritterhalle', 'in der Ritterhalle'), R('Dinosaal', 'im Dinosaal'), R('Galerie', 'in der Galerie'), R('Museumsshop', 'im Museumsshop'), R('Café', 'im Café'), R('Archiv', 'im Archiv'), R('Eingangshalle', 'in der Eingangshalle'), R('Werkstatt', 'in der Werkstatt'), R('Schatzkammer', 'in der Schatzkammer'), R('Büro', 'im Büro'), R('Mumienkeller', 'im Mumienkeller')] },
  { id: 'schiff', name: 'Gespensterschiff', at: 'auf dem Gespensterschiff', intro: 'Das Gespensterschiff schaukelte auf schwarzen Wellen.',
    rooms: [R('Kombüse', 'in der Kombüse'), R('Kapitänskajüte', 'in der Kapitänskajüte'), R('Deck', 'an Deck'), R('Laderaum', 'im Laderaum'), R('Brücke', 'auf der Brücke'), R('Messe', 'in der Messe'), R('Kajüte 1', 'in Kajüte 1'), R('Kajüte 2', 'in Kajüte 2'), R('Krähennest', 'im Krähennest'), R('Maschinenraum', 'im Maschinenraum'), R('Rumlager', 'im Rumlager'), R('Kartenraum', 'im Kartenraum')] },
  { id: 'internat', name: 'Internat Eulenfels', at: 'im Internat Eulenfels', intro: 'Im Internat Eulenfels schlich nach dem Licht-aus noch jemand durch die Gänge.',
    rooms: [R('Klassenzimmer', 'im Klassenzimmer'), R('Mensa', 'in der Mensa'), R('Turnhalle', 'in der Turnhalle'), R('Schlafsaal', 'im Schlafsaal'), R('Bibliothek', 'in der Bibliothek'), R('Chemieraum', 'im Chemieraum'), R('Lehrerzimmer', 'im Lehrerzimmer'), R('Hausmeisterkammer', 'in der Hausmeisterkammer'), R('Musiksaal', 'im Musiksaal'), R('Aula', 'in der Aula'), R('Pausenhof', 'auf dem Pausenhof'), R('Dachboden', 'auf dem Dachboden')] },
];

export const DIFFS = [
  { id: 'leicht',  name: 'Leicht',  color: '#7EE8C4', desc: 'Kleine Grundrisse, klare Hinweise' },
  { id: 'mittel',  name: 'Mittel',  color: '#FFD166', desc: 'Mehr Räume, erste Kniffe' },
  { id: 'schwer',  name: 'Schwer',  color: '#FF9F5A', desc: 'Wer stand wo im Vergleich?' },
  { id: 'experte', name: 'Experte', color: '#FF7FA3', desc: 'Nur für echte Spürnasen' },
];

export const USER_COLORS = ['#FF9F5A', '#7EE8C4', '#C9A2FF', '#FF7FA3', '#FFD166', '#8EC5FF', '#9BE38A', '#E05A6A', '#F2A6E8', '#66D9C9'];

export const RANKS = [
  [0, 'Neuling'], [3, 'Spürnase'], [10, 'Lupen-Ass'], [25, 'Fall-Knacker'], [50, 'Meisterhirn'], [100, 'Gruselgenie'], [200, 'Legende'],
];
export function rankFor(solved) {
  let r = RANKS[0][1];
  for (const [n, name] of RANKS) if (solved >= n) r = name;
  return r;
}

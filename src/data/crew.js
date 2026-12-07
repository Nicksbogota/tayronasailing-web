// Tripulación de Tayrona Sailing (página «Nosotros»).
// Para agregar foto: guardar en public/fotos/crew/<id>.jpg y poner photo: '/fotos/crew/<id>.jpg'.
// note: dato curioso opcional, por idioma { es, en, fr, de }.
const ROLES = {
  founderCaptain: { es: 'Fundador y capitán', en: 'Founder and captain', fr: 'Fondateur et capitaine', de: 'Gründer und Kapitän' },
  captain: { es: 'Capitán', en: 'Captain', fr: 'Capitaine', de: 'Kapitän' },
  salesManager: { es: 'Gerente comercial', en: 'Sales manager', fr: 'Responsable commerciale', de: 'Vertriebsleiterin' },
  captainDeckhand: { es: 'Capitán y marinero', en: 'Captain and deckhand', fr: 'Capitaine et matelot', de: 'Kapitän und Matrose' },
};

export const crew = [
  { id: 'kevin', name: 'Kevin', role: 'founderCaptain', photo: null, note: null },
  { id: 'nicolas', name: 'Nicolás', role: 'founderCaptain', photo: null, note: null },
  { id: 'ana-michelle', name: 'Ana Michelle', role: 'salesManager', photo: null, note: null },
  { id: 'raul', name: 'Raúl', role: 'captain', photo: null, note: null },
  { id: 'carlos', name: 'Carlos', role: 'captain', photo: null, note: null },
  { id: 'cristian', name: 'Cristian', role: 'captainDeckhand', photo: null, note: null },
  { id: 'ovier', name: 'Ovier', role: 'captainDeckhand', photo: null, note: null },
];

export const crewFor = (lang) => crew.map((c) => ({
  ...c,
  roleText: ROLES[c.role][lang] || ROLES[c.role].es,
  noteText: c.note ? (c.note[lang] || c.note.en || c.note.es) : null,
}));

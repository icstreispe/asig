export const getTari = () => [
  { value: 'România', label: 'România' },
  { value: 'Republica Moldova', label: 'Republica Moldova' },
  { value: 'Germania', label: 'Germania' },
  { value: 'Italia', label: 'Italia' },
  { value: 'Spania', label: 'Spania' },
  { value: 'Marea Britanie', label: 'Marea Britanie' },
];

export const getJudete = () => [
  'Alba', 'Arad', 'Argeș', 'Bacău', 'Bihor', 'Bistrița-Năsăud', 'Botoșani',
  'Brașov', 'Brăila', 'București', 'Buzău', 'Caraș-Severin', 'Călărași',
  'Cluj', 'Constanța', 'Covasna', 'Dâmbovița', 'Dolj', 'Galați', 'Giurgiu',
  'Gorj', 'Harghita', 'Hunedoara', 'Ialomița', 'Iași', 'Ilfov', 'Maramureș',
  'Mehedinți', 'Mureș', 'Neamț', 'Olt', 'Prahova', 'Satu Mare', 'Sălaj',
  'Sibiu', 'Suceava', 'Teleorman', 'Timiș', 'Tulcea', 'Vaslui', 'Vâlcea', 'Vrancea',
].map((j) => ({ value: j, label: j }));

const LOCALITATI_PE_JUDET = {
  'București': ['Sector 1', 'Sector 2', 'Sector 3', 'Sector 4', 'Sector 5', 'Sector 6'],
  'Ilfov': ['Voluntari', 'Pantelimon', 'Popești-Leordeni', 'Otopeni', 'Bragadiru', 'Chiajna', 'Buftea'],
  'Cluj': ['Cluj-Napoca', 'Turda', 'Dej', 'Câmpia Turzii', 'Gherla', 'Florești'],
  'Timiș': ['Timișoara', 'Lugoj', 'Sânnicolau Mare', 'Jimbolia', 'Dumbrăvița', 'Giroc'],
  'Brașov': ['Brașov', 'Făgăraș', 'Săcele', 'Zărnești', 'Codlea', 'Râșnov'],
  'Iași': ['Iași', 'Pașcani', 'Hârlău', 'Târgu Frumos', 'Miroslava'],
  'Constanța': ['Constanța', 'Mangalia', 'Medgidia', 'Năvodari', 'Cernavodă', 'Ovidiu'],
  'Prahova': ['Ploiești', 'Câmpina', 'Băicoi', 'Breaza', 'Sinaia', 'Bușteni'],
  'Sibiu': ['Sibiu', 'Mediaș', 'Cisnădie', 'Avrig', 'Agnita'],
  'Bihor': ['Oradea', 'Salonta', 'Marghita', 'Beiuș', 'Aleșd'],
  'Dolj': ['Craiova', 'Băilești', 'Calafat', 'Filiași'],
  'Galați': ['Galați', 'Tecuci', 'Târgu Bujor'],
  'Argeș': ['Pitești', 'Câmpulung', 'Curtea de Argeș', 'Mioveni'],
  'Bacău': ['Bacău', 'Onești', 'Moinești', 'Comănești'],
  'Mureș': ['Târgu Mureș', 'Reghin', 'Sighișoara', 'Târnăveni'],
};

export const getLocalitatiByJudet = (judet) => {
  const lista = LOCALITATI_PE_JUDET[judet] || [judet ? `Municipiul ${judet}` : 'Selectează întâi județul'];
  return lista.map((loc) => ({ value: loc, label: loc }));
};

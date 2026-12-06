export const getAsiguratori = () => [
  { value: null, label: '-' },
  { value: 1, label: 'Allianz-Țiriac' },
  { value: 2, label: 'Groupama' },
  { value: 3, label: 'Omniasig' },
  { value: 4, label: 'Generali' },
  { value: 5, label: 'Asirom' },
  { value: 6, label: 'Grawe România' },
];

export const getTipuriPolita = () => [
  { value: null, label: '-' },
  { value: 1, label: 'RCA' },
  { value: 2, label: 'CASCO' },
  { value: 3, label: 'Locuință PAD (Obligatorie)' },
  { value: 4, label: 'Locuință Facultativă' },
  { value: 5, label: 'Călătorie' },
];

export const getStatusuriPolita = () => [
  { value: null, label: '-' },
  { value: 1, label: 'Activă' },
  { value: 2, label: 'În așteptare' },
  { value: 3, label: 'Expirată' },
  { value: 4, label: 'Anulată' },
];

export const getMonede = () => [
  { value: null, label: '-' },
  { value: 1, label: 'RON' },
  { value: 2, label: 'EUR' },
];

export const getFrecventePlata = () => [
  { value: null, label: '-' },
  { value: 'Integral', label: 'Integral' },
  { value: '2 Rate', label: '2 Rate' },
  { value: '4 Rate', label: '4 Rate' },
  { value: 'Lunar', label: 'Lunar' },
];

export const getTipuriAct = () => [
  { value: null, label: '-' },
  { value: 1, label: 'Carte de Identitate (CI)' },
  { value: 2, label: 'Pașaport' },
  { value: 3, label: 'Permis Ședere' },
];

export const getFormeJuridice = () => [
  { value: null, label: '-' },
  { value: 1, label: 'SRL' },
  { value: 2, label: 'SA' },
  { value: 3, label: 'PFA' },
  { value: 4, label: 'Întreprindere Individuală' },
  { value: 5, label: 'Asociație / ONG' },
];

export const getAtributeFiscale = () => [
  { value: null, label: '-' },
  { value: 1, label: 'RO (Plătitor TVA)' },
  { value: 2, label: 'Fără RO' },
];

export const getOptiuniDaNu = () => [
  { value: null, label: '-' },
  { value: 1, label: 'Da' },
  { value: 0, label: 'Nu' },
];

export const getTipuriAdresa = () => [
  { value: null, label: '-' },
  { value: 1, label: 'Domiciliu' },
  { value: 2, label: 'Sediu Social' },
  { value: 3, label: 'Punct de lucru' },
  { value: 4, label: 'Corespondență' },
];

export const getCategoriiAuto = () => [
  { value: null, label: '-' },
  { value: 1, label: 'Autoturism (M1)' },
  { value: 2, label: 'Autoutilitară (N1)' },
  { value: 3, label: 'Motocicletă / Scuter' },
  { value: 4, label: 'Camion / Cap Tractor' },
  { value: 5, label: 'Remorcă / Semiremorcă' },
];

export const getUtilizariAuto = () => [
  { value: 'Personal', label: 'Uz Personal' },
  { value: 'Firma', label: 'Activitate Firmă' },
  { value: 'Taxi / Ridesharing', label: 'Taxi / Ridesharing (Uber/Bolt)' },
  { value: 'Curierat', label: 'Curierat / Distribuție' },
  { value: 'Rent a Car', label: 'Închiriere (Rent-a-Car)' },
];

export const getCombustibili = () => [
  { value: 'Benzină', label: 'Benzină' },
  { value: 'Motorină', label: 'Motorină (Diesel)' },
  { value: 'Hibrid', label: 'Hibrid' },
  { value: 'Electric', label: 'Electric' },
  { value: 'GPL', label: 'Benzină + GPL' },
];

export const getTipuriImobil = () => [
  { value: 'Apartament', label: 'Apartament în bloc' },
  { value: 'Casă / Vilă', label: 'Casă / Vilă individuală' },
  { value: 'Spațiu Comercial', label: 'Spațiu Comercial / Birou' },
];

export const getDestinatiiImobil = () => [
  { value: 'Permanentă', label: 'Locuință Permanentă' },
  { value: 'Secundară / Vacanță', label: 'Locuință Secundară / De Vacanță' },
  { value: 'Închiriată', label: 'Închiriată către terți' },
  { value: 'Sediu Firmă', label: 'Sediu Firmă / Activitate' },
];

export const getStructuriImobil = () => [
  { value: 'Tip A', label: 'Tip A (Beton armat, metal, cărămidă arsă)' },
  { value: 'Tip B', label: 'Tip B (Cărămidă nearsă, chirpici, lemn)' },
];

export const getClaseBM = () => [
  { value: 'B0', label: 'B0 (Clasă de bază)' },
  { value: 'B1', label: 'B1 (-5%)' },
  { value: 'B2', label: 'B2 (-10%)' },
  { value: 'B3', label: 'B3 (-15%)' },
  { value: 'B4', label: 'B4 (-20%)' },
  { value: 'B5', label: 'B5 (-25%)' },
  { value: 'B6', label: 'B6 (-30%)' },
  { value: 'B7', label: 'B7 (-40%)' },
  { value: 'B8', label: 'B8 (-50% reducere maximă)' },
  { value: 'M1', label: 'M1 (+10% malus)' },
  { value: 'M2', label: 'M2 (+20% malus)' },
  { value: 'M3', label: 'M3 (+30% malus)' },
  { value: 'M4', label: 'M4 (+40% malus)' },
  { value: 'M5', label: 'M5 (+50% malus)' },
  { value: 'M6', label: 'M6 (+60% malus)' },
  { value: 'M7', label: 'M7 (+70% malus)' },
  { value: 'M8', label: 'M8 (+80% malus)' },
];

export const getRoluriClient = () => [
  { value: 'Asigurat Principal', label: 'Asigurat Principal' },
  { value: 'Proprietar', label: 'Proprietar (în acte)' },
  { value: 'Conducător Auto', label: 'Conducător Auto / Utilizator' },
  { value: 'Beneficiar', label: 'Beneficiar Asigurare' },
  { value: 'Plătitor', label: 'Plătitor Poliță' },
  { value: 'Reprezentant', label: 'Reprezentant / Împuternicit' },
];

export const getTipuriDocument = () => [
  { value: 'CI / Pașaport', label: 'Carte Identitate / Pașaport' },
  { value: 'Talon Auto', label: 'Certificat Înmatriculare (Talon)' },
  { value: 'CIV', label: 'Carte Identitate Vehicul (CIV)' },
  { value: 'Permis Conducere', label: 'Permis de Conducere' },
  { value: 'CUI / Certificat', label: 'Certificat Înregistrare Firmă (CUI)' },
  { value: 'Act Proprietate / CF', label: 'Act Proprietate / Extras CF' },
  { value: 'Poliță Semnată', label: 'Poliță / Ofertă Semnată' },
  { value: 'Poze Risc / Inspecție', label: 'Fotografii Inspecție Risc' },
];

export const getMetodePlata = () => [
  { value: 'Ordin de Plată (OP)', label: 'Ordin de Plată (OP)' },
  { value: 'Card Online / Link', label: 'Card Online / Link Plată' },
  { value: 'POS Agent', label: 'POS la Agent' },
  { value: 'Numerar (Chitanță)', label: 'Numerar (Chitanță)' },
];

export const getZoneCalatorie = () => [
  { value: 'Europa', label: 'Europa (inclusiv Turcia)' },
  { value: 'Toată Lumea (fără SUA/Canada)', label: 'Toată Lumea (exclusiv SUA/Canada)' },
  { value: 'Toată Lumea (inclusiv SUA/Canada)', label: 'Toată Lumea (inclusiv SUA/Canada)' },
];

export const getScopuriCalatorie = () => [
  { value: 'Turism / Odihnă', label: 'Turism / Odihnă' },
  { value: 'Afaceri / Delegație', label: 'Afaceri / Delegație' },
  { value: 'Sporturi de iarnă / Agrement', label: 'Sporturi de iarnă / Agrement' },
  { value: 'Studii', label: 'Studii' },
  { value: 'Muncă fizică / Șofer', label: 'Muncă / Transport internațional' },
];

export const getClauzeDisponibile = () => [
  { value: 'Decontare Directă RCA', label: 'Decontare Directă (RCA)' },
  { value: 'Asistență Rutieră Extinsă', label: 'Asistență Rutieră România + Europa' },
  { value: 'Avarii Anvelope și Jante', label: 'Avarii Anvelope și Jante (CASCO)' },
  { value: 'Vandalism și Furt Parțial', label: 'Vandalism și Furt Parțial' },
  { value: 'Apă de Conductă și Refulare', label: 'Apă de Conductă și Refulare (Locuință)' },
  { value: 'Fenomene Electrice', label: 'Fenomene Electrice / Scurtcircuit' },
  { value: 'Răspundere Civilă Legală', label: 'Răspundere Civilă Legală față de Terți' },
  { value: 'Anulare Călătorie (Storno)', label: 'Anulare Călătorie (Storno)' },
];




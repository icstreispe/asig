export const creeazaClientGol = (tipPersoana = 'PF', rol = 'Asigurat Principal') => ({
  id: `CLI-${Math.floor(100 + Math.random() * 900)}`,
  rol,
  tipPersoana,
  nume: '', prenume: '', cnp: '', tipAct: 'CI', serieAct: '', numarAct: '',
  emitentAct: '', dataEmiteriiAct: '', dataExpirariiAct: '', cetatenie: 'Română', anPermis: '',
  denumireFirma: '', cui: '', atributFiscal: 'RO', regCom: '', codCaen: '',
  formaJuridica: 'SRL', platitorTva: 'Da', iban: '', banca: '',
  reprezentantNume: '', reprezentantFunctie: '',
  telefon: '', email: '',
  adrese: [],
});

export const creeazaPolitaGoala = () => ({
  id: null,
  serie: null,
  numar: '',
  asigurator: null,
  tip: null,
  dataEmitere: new Date().toISOString().slice(0, 10),
  dataInceput: new Date().toISOString().slice(0, 10),
  expirare: '',
  prima: '',
  moneda: null,
  frecventaPlata: null,
  clasaBM: null,
  fransiza: null,
  status: null,
  observatii: '',
  clienti: [],
  auto: { categorie: null, utilizare: null, combustibil: null },
  imobil: {
    tipImobil: null, destinatie: null, structura: null,
    tara: null, judet: null, localitate: null,
    strada: '', numar: '', bloc: '', scara: '', etaj: '', apartament: '', codPostal: '',
  },
  calatorie: { zona: null, scop: null },
  clauze: [],
  documente: [],
});

export const DATE_INITIALE = [
  {
    id: 'POL-2026-001',
    serie: 'RO/01/A',
    numar: '00458921',
    asigurator: 'Allianz-Țiriac',
    tip: 'RCA',
    dataEmitere: '2026-03-15',
    dataInceput: '2026-03-16',
    expirare: '2027-03-15',
    prima: '1250',
    moneda: 'RON',
    frecventaPlata: 'Integral',
    clasaBM: 'B8',
    fransiza: '0',
    status: 'Activă',
    observatii: 'Decontare directă inclusă.',
    clienti: [
      {
        id: 'CLI-101', rol: 'Asigurat Principal', tipPersoana: 'PF', nume: 'Popescu', prenume: 'Ion', cnp: '1850512400123',
        tipAct: 'CI', serieAct: 'RX', numarAct: '458912', emitentAct: 'SPCEP Sector 3',
        dataEmiteriiAct: '2020-05-10', dataExpirariiAct: '2030-05-10', cetatenie: 'Română',
        anPermis: '2004', telefon: '0722111222', email: 'ion.popescu@email.ro',
      },
      {
        id: 'CLI-104', rol: 'Conducător Auto', tipPersoana: 'PF', nume: 'Popescu', prenume: 'Elena', cnp: '2880914400555',
        tipAct: 'CI', serieAct: 'RX', numarAct: '771230', emitentAct: 'SPCEP Sector 3',
        dataEmiteriiAct: '2022-02-01', dataExpirariiAct: '2032-02-01', cetatenie: 'Română',
        anPermis: '2008', telefon: '0722333444', email: 'elena.p@email.ro',
      },
    ],
    adrese: [
      { id: 1, tip: 'Domiciliu', tara: 'România', judet: 'București', localitate: 'Sector 3', strada: 'Bd. Unirii', numar: '45', bloc: 'E2', scara: '1', etaj: '4', apartament: '18', codPostal: '030823' },
    ],
    auto: {
      nrInmatriculare: 'B 123 ABC', vin: 'WVWZZZ3CZ8E123456', serieCiv: 'M458912',
      categorie: 'Autoturism', utilizare: 'Personal', marca: 'Volkswagen', model: 'Passat',
      anFabricatie: '2019', capacitateCilindrica: '1968', putereKw: '110', combustibil: 'Motorină',
      masaMaxima: '2150', nrLocuri: '5', kilometri: '142000', expirareItp: '2027-04-20', valoareAsigurata: '16500',
    },
    imobil: {},
    documente: [
      { id: 1, tip: 'CI / Pașaport', numeFisier: 'CI_Popescu_Ion.pdf', dataIncarcare: '2026-03-15', observatii: 'CI valabil până în 2030' },
      { id: 2, tip: 'Talon Auto', numeFisier: 'Talon_B123ABC.jpg', dataIncarcare: '2026-03-15', observatii: 'Față-verso' },
    ],
  },
];

export const getNumeAsigurat = (client) => {
  if (!client) return 'Client nespecificat';
  if (client.tipPersoana === 'PJ') return client.denumireFirma || 'Firmă nespecificată';
  return `${client.nume || ''} ${client.prenume || ''}`.trim() || 'Client nespecificat';
};

export const getClientiExistenti = (listaPolite = []) => {
  const vazuti = new Set();
  const rezultat = [];

  listaPolite.forEach((p) => {
    (p.clienti || []).forEach((cli) => {
      const cheie = cli.cnp || cli.cui || cli.id;
      if (cheie && !vazuti.has(cheie)) {
        vazuti.add(cheie);
        rezultat.push({ client: cli, adrese: p.adrese || [] });
      }
    });
  });

  return rezultat;
};

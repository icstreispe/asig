export const valideazaFormularDOM = (container = document) => {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new Event('validare-formular'));
  }

  const campuri = container.querySelectorAll('[data-marcaje]');
  for (const el of campuri) {
    const lista = (el.getAttribute('data-marcaje') || '').split(/\s+/).filter(Boolean);
    const val = (el.value || '').trim();

    if (lista.includes('valid') && !val) return false;
    if ((lista.includes('numeric') || lista.includes('positive')) && val && !/^-?\d+(\.\d+)?$/.test(val)) return false;
    if (lista.includes('positive') && val && Number(val) <= 0) return false;
    if (lista.includes('email') && val && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val)) return false;
    if (lista.includes('cnp') && val && !/^\d{13}$/.test(val)) return false;
    if (lista.includes('vin') && val && !/^[A-HJ-NPR-Z0-9]{17}$/i.test(val)) return false;
    if (lista.includes('cui') && val && !/^(RO)?\d{2,10}$/i.test(val)) return false;
    if (lista.includes('phone') && val && !/^[0-9+\s]{9,15}$/.test(val)) return false;
  }
  return true;
};

export const valideazaCampuriMarcate = (valori = {}, schemaMarcaje = {}) => {
  const erori = {};
  for (const [camp, marcaje] of Object.entries(schemaMarcaje)) {
    const lista = Array.isArray(marcaje) ? marcaje : String(marcaje || '').split(/\s+/).filter(Boolean);
    const val = valori[camp];
    const esteGol = val === undefined || val === null || String(val).trim() === '';

    if (lista.includes('valid') && esteGol) {
      erori[camp] = 'Acest câmp este obligatoriu.';
    } else if (lista.includes('numeric') && !esteGol && !/^\d+(\.\d+)?$/.test(String(val).trim())) {
      erori[camp] = 'Câmpul trebuie să fie de tip numeric.';
    }
  }
  return erori;
};

import React, { useState } from 'react';
import FormDatePolita from './componente/FormDatePolita';
import ListaClientiPolita from './componente/ListaClientiPolita';
import FormAuto from './componente/FormAuto';
import FormImobil from './componente/FormImobil';
import FormCalatorie from './componente/FormCalatorie';
import FormClauze from './componente/FormClauze';
import FormDocumente from './componente/FormDocumente';
import ButonHelp from './componente/ButonHelp';
import ToastNotificare from './componente/ToastNotificare';
import { valideazaFormularDOM } from './js/validari';

export default function EditarePolita({ politaInitiala, clientiExistenti = [], onSalveaza, onAnuleaza }) {
  const [form, setForm] = useState(politaInitiala);
  const [ecran, setEcran] = useState('polita');
  const [erori, setErori] = useState({});
  const [eroriClienti, setEroriClienti] = useState([]);
  const [toast, setToast] = useState({ mesaj: '', tip: 'succes' });

  const arataToast = (mesaj, tip = 'succes') => {
    setToast({ mesaj, tip });
    setTimeout(() => setToast({ mesaj: '', tip: 'succes' }), 3000);
  };

  const schimbaEcran = (nou) => {
    setEcran(nou);
    setErori({});
    setEroriClienti([]);
  };

  const updatePrincipal = (camp, val) => {
    setForm({ ...form, [camp]: val });
    if (camp === 'tip' && ecran === 'obiect') setEcran('polita');
    if (erori[camp]) setErori({ ...erori, [camp]: '' });
  };

  const updateSectiune = (sect, camp, val) => {
    setForm((prev) => ({
      ...prev,
      [sect]: { ...prev[sect], [camp]: val },
    }));
    if (erori[camp]) setErori({ ...erori, [camp]: '' });
  };

  const handleSchimbareClienti = (listaNoua, idxModificat, campModificat) => {
    setForm({ ...form, clienti: listaNoua });
    if (idxModificat !== undefined && eroriClienti[idxModificat]) {
      const copie = [...eroriClienti];
      copie[idxModificat] = { ...copie[idxModificat], [campModificat]: '' };
      setEroriClienti(copie);
    }
  };

  const esteAuto = form.tip === 'RCA' || form.tip === 'CASCO';
  const esteImobil = form.tip === 'Locuință PAD' || form.tip === 'Locuință Facultativă';
  const esteCalatorie = form.tip === 'Călătorie';

  const salveazaSectiunea = () => {
    if (ecran === 'client') {
      if (!form.clienti || form.clienti.length === 0) {
        arataToast('Adaugă cel puțin un client pe poliță!', 'eroare');
        return;
      }
      const domValid = valideazaFormularDOM();
      if (!domValid) {
        arataToast('Au fost erori la salvare. Verifică câmpurile roșii!', 'eroare');
        return;
      }
      setEroriClienti([]);
      onSalveaza(form, false);
      arataToast('Salvat cu succes!', 'succes');
      return;
    }

    const domValid = valideazaFormularDOM();
    if (!domValid) {
      arataToast('Au fost erori la salvare. Verifică câmpurile roșii!', 'eroare');
      return;
    }

    setErori({});
    onSalveaza(form, false);
    arataToast('Salvat cu succes!', 'succes');
  };

  return (
    <div className="flex-1 flex flex-col overflow-hidden">
      <ToastNotificare mesaj={toast.mesaj} tip={toast.tip} onInchide={() => setToast({ mesaj: '', tip: 'succes' })} />

      <header className="bg-white border-b border-slate-200 px-8 py-4 flex flex-wrap justify-between items-center gap-3 shrink-0">
        <div className="flex flex-wrap items-center gap-2">
          <button type="button" onClick={onAnuleaza} className="px-3 py-1.5 rounded-lg text-sm font-medium border border-slate-300 bg-white text-slate-700 hover:bg-slate-100 mr-1">
            ← Înapoi
          </button>

          <button type="button" onClick={() => schimbaEcran('polita')} className={`px-3.5 py-1.5 rounded-lg text-sm font-medium ${ecran === 'polita' ? 'bg-blue-600 text-white' : 'bg-white border text-slate-600'}`}>
            Poliță
          </button>
          <button type="button" onClick={() => schimbaEcran('client')} className={`px-3.5 py-1.5 rounded-lg text-sm font-medium ${ecran === 'client' ? 'bg-blue-600 text-white' : 'bg-white border text-slate-600'}`}>
            Clienți ({form.clienti?.length || 0})
          </button>
          {esteAuto && (
            <button type="button" onClick={() => schimbaEcran('obiect')} className={`px-3.5 py-1.5 rounded-lg text-sm font-medium ${ecran === 'obiect' ? 'bg-blue-600 text-white' : 'bg-white border text-slate-600'}`}>
              Auto
            </button>
          )}
          {esteImobil && (
            <button type="button" onClick={() => schimbaEcran('obiect')} className={`px-3.5 py-1.5 rounded-lg text-sm font-medium ${ecran === 'obiect' ? 'bg-blue-600 text-white' : 'bg-white border text-slate-600'}`}>
              Imobil
            </button>
          )}
          {esteCalatorie && (
            <button type="button" onClick={() => schimbaEcran('obiect')} className={`px-3.5 py-1.5 rounded-lg text-sm font-medium ${ecran === 'obiect' ? 'bg-blue-600 text-white' : 'bg-white border text-slate-600'}`}>
              Călătorie
            </button>
          )}
          <button type="button" onClick={() => schimbaEcran('clauze')} className={`px-3.5 py-1.5 rounded-lg text-sm font-medium ${ecran === 'clauze' ? 'bg-blue-600 text-white' : 'bg-white border text-slate-600'}`}>
            Clauze ({form.clauze?.length || 0})
          </button>
          <button type="button" onClick={() => schimbaEcran('documente')} className={`px-3.5 py-1.5 rounded-lg text-sm font-medium ${ecran === 'documente' ? 'bg-blue-600 text-white' : 'bg-white border text-slate-600'}`}>
            Documente ({form.documente?.length || 0})
          </button>

          <span className="ml-2 pl-3 border-l border-slate-300 text-base font-semibold text-slate-800">
            Poliță: <span className="text-blue-600">{form.id}</span>
          </span>
        </div>

        <ButonHelp />
      </header>

      <div className="flex-1 overflow-auto p-8">
        <div className="max-w-5xl space-y-5 pb-10">
          {ecran === 'polita' && <FormDatePolita data={form} onChange={updatePrincipal} erori={erori} />}
          {ecran === 'client' && (
            <ListaClientiPolita
              clienti={form.clienti}
              clientiExistenti={clientiExistenti}
              eroriClienti={eroriClienti}
              onChange={handleSchimbareClienti}
            />
          )}
          {ecran === 'obiect' && esteAuto && <FormAuto data={form.auto} onChange={(c, v) => updateSectiune('auto', c, v)} erori={erori} />}
          {ecran === 'obiect' && esteImobil && <FormImobil data={form.imobil} onChange={(c, v) => updateSectiune('imobil', c, v)} erori={erori} />}
          {ecran === 'obiect' && esteCalatorie && <FormCalatorie data={form.calatorie} onChange={(c, v) => updateSectiune('calatorie', c, v)} />}
          {ecran === 'clauze' && <FormClauze clauze={form.clauze} onChangeClauze={(l) => setForm({ ...form, clauze: l })} />}
          {ecran === 'documente' && <FormDocumente documente={form.documente} onChangeDocumente={(l) => setForm({ ...form, documente: l })} />}

          <div className="flex justify-end pt-2">
            <button type="button" onClick={salveazaSectiunea} className="px-6 py-2.5 rounded-lg bg-blue-600 text-white text-sm font-medium hover:bg-blue-700 shadow-sm">
              Salvează
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

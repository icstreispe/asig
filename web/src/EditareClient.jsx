import React, { useState } from 'react';
import FormClientPF from './componente/FormClientPF';
import FormClientPJ from './componente/FormClientPJ';
import FormAdrese from './componente/FormAdrese';
import ButonHelp from './componente/ButonHelp';
import { valideazaFormularDOM } from './js/validari';

export default function EditareClient({ clientInitial, adreseInitiale, onSalveaza, onAnuleaza }) {
  const [client, setClient] = useState(clientInitial);
  const [adrese, setAdrese] = useState(adreseInitiale || []);
  const [tabActiv, setTabActiv] = useState('client');
  const [erori, setErori] = useState({});
  const [mesajSalvat, setMesajSalvat] = useState('');

  const schimbaTab = (tab) => {
    setTabActiv(tab);
    setErori({});
    setMesajSalvat('');
  };

  const updateClient = (camp, val) => {
    setClient({ ...client, [camp]: val });
    if (erori[camp]) {
      const copie = { ...erori };
      delete copie[camp];
      setErori(copie);
    }
  };

  const handleSalvare = () => {
    const domValid = valideazaFormularDOM();
    if (!domValid) {
      setMesajSalvat('');
      return;
    }

    setErori({});
    onSalveaza(client, adrese, false);
    setMesajSalvat('Salvat cu succes!');
    setTimeout(() => setMesajSalvat(''), 3000);
  };

  const listaErori = Object.values(erori).filter(Boolean);

  return (
    <div className="max-w-4xl space-y-5">
      {listaErori.length > 0 && (
        <div className="bg-rose-50 border border-rose-300 text-rose-800 px-4 py-3 rounded-xl text-sm font-medium">
            ⚠ Au fost erori la salvare. Verifică câmpurile marcate cu roșu.
        </div>
       )}

      {mesajSalvat && (
        <div className="bg-emerald-50 border border-emerald-300 text-emerald-800 px-4 py-2.5 rounded-xl text-sm font-medium">
          ✓ {mesajSalvat}
        </div>
      )}

      <div className="flex justify-between items-center border-b border-slate-200 pb-3">
        <div className="flex gap-2">
          <button type="button" onClick={() => schimbaTab('client')} className={`px-4 py-2 rounded-lg text-sm font-medium ${tabActiv === 'client' ? 'bg-blue-600 text-white' : 'bg-white text-slate-600 border'}`}>
            {client.tipPersoana === 'PF' ? 'Persoană Fizică' : 'Persoană Juridică'}
          </button>
          <button type="button" onClick={() => schimbaTab('adrese')} className={`px-4 py-2 rounded-lg text-sm font-medium ${tabActiv === 'adrese' ? 'bg-blue-600 text-white' : 'bg-white text-slate-600 border'}`}>
            Adrese ({adrese.length})
          </button>
        </div>
        <ButonHelp />
      </div>

      {tabActiv === 'client' && (
        client.tipPersoana === 'PF'
          ? <FormClientPF data={client} onChange={updateClient} erori={erori} />
          : <FormClientPJ data={client} onChange={updateClient} erori={erori} />
      )}

      {tabActiv === 'adrese' && (
        <FormAdrese adrese={adrese} onChangeAdrese={(lista) => { setAdrese(lista); setErori({}); }} erori={erori} />
      )}

      <div className="flex justify-end gap-3 pt-2">
        <button type="button" onClick={onAnuleaza} className="px-5 py-2 rounded-lg border text-sm font-medium hover:bg-slate-100">Închide</button>
        <button type="button" onClick={handleSalvare} className="px-6 py-2 rounded-lg bg-blue-600 text-white text-sm font-medium hover:bg-blue-700">
          Salvează
        </button>
      </div>
    </div>
  );
}

import React, { useState, useEffect, useCallback } from 'react';
import { creeazaPolitaGoala, creeazaClientGol, getClientiExistenti } from './data/datePolite';
import { getPolite, createPolita, updatePolita } from './api/politeApi';
import EditarePolita from './EditarePolita';
import EditareClient from './EditareClient';
import TabelPolite from './componente/TabelPolite';
import TabelClienti from './componente/TabelClienti';

export default function App() {
  const [polite, setPolite] = useState([]);
  const [loading, setLoading] = useState(true);
  const [eroare, setEroare] = useState(null);

  const incarcaPolite = useCallback(async () => {
    setLoading(true);
    setEroare(null);
    try {
      const date = await getPolite();
      setPolite(Array.isArray(date) ? date : []);
    } catch (err) {
      setEroare(err.message || 'Nu s-au putut încărca polițele de la server.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    incarcaPolite();
  }, [incarcaPolite]);

  const [meniuActiv, setMeniuActiv] = useState('Polițe');
  const [politaEditata, setPolitaEditata] = useState(null);
  const [clientEditat, setClientEditat] = useState(null);

  const salveazaPolita = async (politaNoua, inchide = true) => {
    setEroare(null);
    try {
      const exista = polite.some((p) => p.id === politaNoua.id);
      const politaSalvata = exista
        ? await updatePolita(politaNoua.id, politaNoua)
        : await createPolita(politaNoua);

      setPolite((prev) =>
        exista
          ? prev.map((p) => (p.id === politaSalvata.id ? politaSalvata : p))
          : [politaSalvata, ...prev]
      );
      if (inchide) setPolitaEditata(null);
    } catch (err) {
      setEroare(err.message || 'Eroare la salvarea poliței.');
    }
  };

  const salveazaClient = async (clientNou, adreseNoi, inchide = true) => {
    setEroare(null);
    const clientActualizat = { ...clientNou, adrese: adreseNoi };
    try {
      if (clientEditat.politaIdx !== null) {
        const politaTinta = polite[clientEditat.politaIdx];
        const politaActualizata = {
          ...politaTinta,
          clienti: politaTinta.clienti.map((c, cIdx) =>
            cIdx === clientEditat.clientIdx ? clientActualizat : c
          ),
        };
        const politaSalvata = await updatePolita(politaTinta.id, politaActualizata);
        setPolite((prev) =>
          prev.map((p, pIdx) => (pIdx === clientEditat.politaIdx ? politaSalvata : p))
        );
      } else {
        const politaNoua = { ...creeazaPolitaGoala(clientNou.tipPersoana), clienti: [clientActualizat] };
        const politaSalvata = await createPolita(politaNoua);
        setPolite((prev) => [politaSalvata, ...prev]);
        setClientEditat({ politaIdx: 0, clientIdx: 0, client: clientActualizat });
      }
      if (inchide) setClientEditat(null);
    } catch (err) {
      setEroare(err.message || 'Eroare la salvarea clientului.');
    }
  };

  const deschideClientNou = (tip) => {
    setClientEditat({
      politaIdx: null,
      clientIdx: null,
      client: creeazaClientGol(tip),
      adrese: [{ id: Date.now(), tip: tip === 'PJ' ? 'Sediu Social' : 'Domiciliu', tara: 'România', judet: 'București', localitate: 'Sector 1', strada: '', numar: '', bloc: '', scara: '', etaj: '', apartament: '', codPostal: '' }],
    });
  };

  const reseteazaDate = () => {
    setPolitaEditata(null);
    setClientEditat(null);
    incarcaPolite();
  };

  return (
    <div className="flex h-screen bg-slate-50 font-sans text-slate-800">
      <aside className="w-64 bg-slate-900 text-white flex flex-col shrink-0">
        <div className="p-6 border-b border-slate-800">
          <h1 className="text-xl font-bold text-blue-400">AsigManager</h1>
          <p className="text-xs text-slate-400 mt-1">Gestiune Polițe & Clienți</p>
        </div>
        <nav className="flex-1 p-4 space-y-1">
          {['Polițe', 'Clienți'].map((item) => (
            <button
              key={item}
              onClick={() => { setMeniuActiv(item); setPolitaEditata(null); setClientEditat(null); }}
              className={`w-full text-left px-4 py-2.5 rounded-lg text-sm font-medium ${meniuActiv === item ? 'bg-blue-600 text-white' : 'text-slate-300 hover:bg-slate-800'}`}
            >
              {item}
            </button>
          ))}
        </nav>
        <div className="p-4 border-t border-slate-800">
          <button onClick={reseteazaDate} className="text-xs text-slate-400 hover:text-white underline">Reîncarcă datele</button>
        </div>
      </aside>

            <main className="flex-1 flex flex-col overflow-hidden">
        {meniuActiv === 'Polițe' && politaEditata ? (
          <EditarePolita
            politaInitiala={politaEditata}
            clientiExistenti={getClientiExistenti(polite)}
            onSalveaza={salveazaPolita}
            onAnuleaza={() => setPolitaEditata(null)}
          />
        ) : (
          <>
            <header className="bg-white border-b px-8 py-5 flex justify-between items-center shrink-0">
              <div className="flex items-center gap-3">
                {clientEditat && (
                  <button onClick={() => setClientEditat(null)} className="text-sm px-3 py-1.5 rounded-lg border hover:bg-slate-50">
                    ← Înapoi
                  </button>
                )}
                <h2 className="text-2xl font-semibold">
                  {clientEditat ? `Client (${clientEditat.client.tipPersoana})` : meniuActiv}
                </h2>
              </div>

              {meniuActiv === 'Polițe' && (
                <button onClick={() => setPolitaEditata(creeazaPolitaGoala())} className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium px-4 py-2 rounded-lg">
                  + Adaugă poliță
                </button>
              )}
              {meniuActiv === 'Clienți' && !clientEditat && (
                <div className="flex gap-2">
                  <button onClick={() => deschideClientNou('PF')} className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium px-4 py-2 rounded-lg">
                    + Client PF
                  </button>
                  <button onClick={() => deschideClientNou('PJ')} className="bg-slate-800 hover:bg-slate-900 text-white text-sm font-medium px-4 py-2 rounded-lg">
                    + Client PJ
                  </button>
                </div>
              )}
            </header>

            <div className="flex-1 overflow-auto p-8">
              {eroare && (
                <div className="mb-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 flex items-center justify-between">
                  <span>{eroare}</span>
                  <button onClick={incarcaPolite} className="underline font-medium ml-4">Reîncearcă</button>
                </div>
              )}

              {loading ? (
                <div className="text-sm text-slate-500">Se încarcă datele...</div>
              ) : (
                <>
                  {meniuActiv === 'Polițe' && <TabelPolite polite={polite} onSelecteaza={setPolitaEditata} />}

                  {meniuActiv === 'Clienți' && (
                    clientEditat
                      ? <EditareClient clientInitial={clientEditat.client} adreseInitiale={clientEditat.adrese} onSalveaza={salveazaClient} onAnuleaza={() => setClientEditat(null)} />
                      : <TabelClienti polite={polite} onSelecteaza={setClientEditat} />
                  )}
                </>
              )}
            </div>
          </>
        )}
      </main>

    </div>
  );
}

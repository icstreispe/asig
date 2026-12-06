import React, { useState, useEffect } from 'react';
import FormClientPF from './FormClientPF';
import FormClientPJ from './FormClientPJ';
import FormAdrese from './FormAdrese';
import CautareClientModal from './CautareClientModal';
import { creeazaClientGol, getNumeAsigurat } from '../data/datePolite';

export default function ListaClientiPolita({ clienti = [], clientiExistenti = [], onChange, eroriClienti = [] }) {
  const [indexActiv, setIndexActiv] = useState(0);
  const [cautareDeschisa, setCautareDeschisa] = useState(false);

  // Sare automat pe primul client care are erori
  useEffect(() => {
    const idxCuEroare = eroriClienti.findIndex((errObj) => errObj && Object.keys(errObj).length > 0);
    if (idxCuEroare !== -1 && idxCuEroare < clienti.length) {
      setIndexActiv(idxCuEroare);
    }
  }, [eroriClienti, clienti.length]);

  const idxSigur = indexActiv < clienti.length ? indexActiv : 0;
  const clientCurent = clienti[idxSigur];
  const eroriCurente = eroriClienti[idxSigur] || {};

  const updateClientCurent = (camp, val) => {
    onChange(clienti.map((c, i) => (i === idxSigur ? { ...c, [camp]: val } : c)), idxSigur, camp);
  };

  const updateAdreseClientCurent = (adreseNoi) => {
    onChange(clienti.map((c, i) => (i === idxSigur ? { ...c, adrese: adreseNoi } : c)), idxSigur, 'adrese');
  };

  const adaugaNou = (tipPersoana) => {
    const rol = clienti.length === 0 ? 'Asigurat Principal' : 'Conducător Auto';
    const listaNoua = [...clienti, creeazaClientGol(tipPersoana, rol)];
    onChange(listaNoua);
    setIndexActiv(listaNoua.length - 1);
  };

  const adaugaDinBaza = (clientGasit) => {
    const rol = clienti.length === 0 ? 'Asigurat Principal' : 'Conducător Auto';
    const copieClient = {
      ...clientGasit,
      rol,
      adrese: (clientGasit.adrese || []).map((a) => ({ ...a })),
    };
    const listaNoua = [...clienti, copieClient];
    onChange(listaNoua);
    setIndexActiv(listaNoua.length - 1);
    setCautareDeschisa(false);
  };

  const eliminaClient = (e, idxDeSters) => {
    e.stopPropagation();
    const listaNoua = clienti.filter((_, i) => i !== idxDeSters);
    onChange(listaNoua);
    setIndexActiv(Math.max(0, listaNoua.length - 1));
  };

  return (
    <div className="space-y-5">
      {cautareDeschisa && (
        <CautareClientModal
          clientiExistenti={clientiExistenti}
          onSelecteaza={adaugaDinBaza}
          onInchide={() => setCautareDeschisa(false)}
        />
      )}

      <div className="bg-white p-3.5 rounded-xl border border-slate-200 flex flex-wrap justify-between items-center gap-3">
        <button
          type="button"
          onClick={() => setCautareDeschisa(true)}
          className="px-4 py-2 rounded-lg text-xs font-medium border border-slate-300 bg-slate-50 text-slate-700 hover:bg-slate-100 flex items-center gap-2"
        >
          <span>🔍 Caută client existent...</span>
        </button>

        <div className="flex gap-2">
          <button type="button" onClick={() => adaugaNou('PF')} className="px-3 py-2 rounded-lg text-xs font-medium border bg-blue-50 text-blue-700 border-blue-200 hover:bg-blue-100">
            + Client PF nou
          </button>
          <button type="button" onClick={() => adaugaNou('PJ')} className="px-3 py-2 rounded-lg text-xs font-medium border bg-slate-50 text-slate-700 border-slate-300 hover:bg-slate-100">
            + Client PJ nou
          </button>
        </div>
      </div>

      {clienti.length === 0 ? (
        <div className="bg-white p-8 rounded-xl border border-dashed border-slate-300 text-center text-sm text-slate-500">
          Nu există niciun client adăugat pe această poliță. Folosește butoanele de mai sus pentru a adăuga sau căuta un client.
        </div>
      ) : (
        <>
          <div className="flex flex-wrap gap-2">
            {clienti.map((cli, idx) => {
              const activ = idx === idxSigur;
              const areEroare = eroriClienti[idx] && Object.keys(eroriClienti[idx]).length > 0;
              return (
                <div
                  key={cli.id || idx}
                  onClick={() => setIndexActiv(idx)}
                  className={`flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-medium cursor-pointer border transition ${
                    areEroare
                      ? 'bg-rose-50 text-rose-800 border-rose-400'
                      : activ
                      ? 'bg-blue-50 text-blue-700 border-blue-400 shadow-sm'
                      : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  <span>{getNumeAsigurat(cli)}</span>
                  <span className={`text-[10px] px-1.5 py-0.5 rounded-md ${activ ? 'bg-blue-100 text-blue-700' : 'bg-slate-100 text-slate-500'}`}>
                    {cli.rol}
                  </span>
                  <button
                    type="button"
                    onClick={(e) => eliminaClient(e, idx)}
                    title="Elimină persoana de pe poliță"
                    className="ml-1 w-4 h-4 rounded-full flex items-center justify-center text-sm leading-none text-slate-400 hover:bg-slate-200 hover:text-slate-700 transition"
                  >
                    ×
                  </button>
                </div>
              );
            })}
          </div>

          {clientCurent && (
            <div className="space-y-6">
              {clientCurent.tipPersoana === 'PF' ? (
                <FormClientPF data={clientCurent} arataRol onChange={updateClientCurent} erori={eroriCurente} />
              ) : (
                <FormClientPJ data={clientCurent} arataRol onChange={updateClientCurent} erori={eroriCurente} />
              )}

              <FormAdrese
                adrese={clientCurent.adrese || []}
                onChangeAdrese={updateAdreseClientCurent}
                erori={eroriCurente}
              />
            </div>
          )}
        </>
      )}
    </div>
  );
}

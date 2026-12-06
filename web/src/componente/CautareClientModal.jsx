import React, { useState } from 'react';
import { getNumeAsigurat } from '../data/datePolite';

export default function CautareClientModal({ clientiExistenti = [], onSelecteaza, onInchide }) {
  const [termen, setTermen] = useState('');

  const rezultate = clientiExistenti.filter((cli) => {
    const q = termen.trim().toLowerCase();
    if (!q) return true;
    const text = `${getNumeAsigurat(cli)} ${cli.cnp || ''} ${cli.cui || ''} ${cli.telefon || ''}`.toLowerCase();
    return text.includes(q);
  });

  return (
    <div className="fixed inset-0 bg-slate-900/50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-xl border border-slate-200 w-full max-w-xl overflow-hidden">
        <div className="p-4 border-b flex justify-between items-center bg-slate-50">
          <h4 className="font-semibold text-slate-800">Caută client în baza de date</h4>
          <button type="button" onClick={onInchide} className="text-slate-400 hover:text-slate-700 text-lg leading-none">×</button>
        </div>

        <div className="p-4 space-y-3">
          <input
            type="text"
            autoFocus
            placeholder="Scrie nume, denumire firmă, CNP, CUI sau telefon..."
            value={termen}
            onChange={(e) => setTermen(e.target.value)}
            className="w-full px-4 py-2.5 border border-slate-300 rounded-xl text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
          />

          <div className="max-h-72 overflow-y-auto divide-y border rounded-xl">
            {rezultate.length === 0 ? (
              <div className="p-6 text-center text-sm text-slate-500">Niciun client găsit pentru „{termen}”.</div>
            ) : (
              rezultate.slice(0, 50).map((cli) => (
                <button
                  key={cli.id}
                  type="button"
                  onClick={() => onSelecteaza(cli)}
                  className="w-full text-left px-4 py-3 hover:bg-blue-50 flex justify-between items-center transition"
                >
                  <div>
                    <div className="font-medium text-sm text-slate-800 flex items-center gap-2">
                      <span className="text-[11px] font-bold px-1.5 py-0.5 rounded bg-slate-100 text-slate-600">{cli.tipPersoana}</span>
                      {getNumeAsigurat(cli)}
                    </div>
                    <div className="text-xs text-slate-500 mt-0.5">
                      {cli.tipPersoana === 'PF' ? `CNP: ${cli.cnp}` : `CUI: ${cli.atributFiscal}${cli.cui}`} • Tel: {cli.telefon || '-'}
                    </div>
                  </div>
                  <span className="text-xs text-blue-600 font-medium">Selectează →</span>
                </button>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

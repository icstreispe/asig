import React from 'react';
import { getNumeAsigurat } from '../data/datePolite';

export default function TabelClienti({ polite = [], onSelecteaza }) {
  return (
    <div className="bg-white rounded-xl border overflow-hidden">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="bg-slate-50 border-b text-xs uppercase text-slate-500">
            <th className="py-3 px-6">Tip</th>
            <th className="py-3 px-6">Nume / Denumire Firmă</th>
            <th className="py-3 px-6">CNP / CUI</th>
            <th className="py-3 px-6">Telefon</th>
            <th className="py-3 px-6">Nr. Adrese</th>
          </tr>
        </thead>
        <tbody className="divide-y text-sm">
          {polite.flatMap((p, pIdx) =>
            (p.clienti || []).map((cli, cIdx) => (
              <tr
                key={`${p.id}-${cli.id || cIdx}`}
                onClick={() => onSelecteaza({ politaIdx: pIdx, clientIdx: cIdx, client: cli })}
                className="hover:bg-blue-50 cursor-pointer"
              >
                <td className="py-4 px-6 font-semibold text-xs">{cli.tipPersoana}</td>
                <td className="py-4 px-6 font-medium text-blue-600">{getNumeAsigurat(cli)}</td>
                <td className="py-4 px-6">{cli.tipPersoana === 'PF' ? cli.cnp : `${cli.atributFiscal}${cli.cui}`}</td>
                <td className="py-4 px-6">{cli.telefon}</td>
                <td className="py-4 px-6">{cli.adrese?.length || 0} adrese</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

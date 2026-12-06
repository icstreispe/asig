import React, { useState } from 'react';
import { getNumeAsigurat } from '../data/datePolite';
import { getStatusuriPolita } from '../data/nomenclatoare';

export default function TabelPolite({ polite = [], onSelecteaza }) {
  const [cautare, setCautare] = useState('');
  const [filtruStatus, setFiltruStatus] = useState('Toate');

  const filtrate = polite.filter((p) => {
    const nume = getNumeAsigurat(p.clienti?.[0]);
    const okText = `${p.id} ${p.numar} ${nume}`.toLowerCase().includes(cautare.toLowerCase());
    const okStatus = filtruStatus === 'Toate' || p.status === filtruStatus;
    return okText && okStatus;
  });

  return (
    <>
      <div className="bg-white p-4 rounded-xl border mb-6 flex gap-4 justify-between items-center">
        <div className="flex gap-4">
          <input placeholder="Caută poliță sau asigurat..." value={cautare} onChange={(e) => setCautare(e.target.value)} className="w-80 px-4 py-2 border rounded-lg text-sm" />
          <select value={filtruStatus} onChange={(e) => setFiltruStatus(e.target.value)} className="px-4 py-2 border rounded-lg text-sm bg-white">
            <option value="Toate">Toate statusurile</option>
            {getStatusuriPolita().map((st) => (
              <option key={st.value} value={st.value}>{st.label}</option>
            ))}
          </select>
        </div>
        <span className="text-sm text-slate-500">Total: <b>{filtrate.length}</b></span>
      </div>

      <div className="bg-white rounded-xl border overflow-hidden">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 border-b text-xs uppercase text-slate-500">
              <th className="py-3 px-6">Nr. Poliță</th>
              <th className="py-3 px-6">Asigurat Principal</th>
              <th className="py-3 px-6">Tip</th>
              <th className="py-3 px-6">Expirare</th>
              <th className="py-3 px-6">Primă</th>
              <th className="py-3 px-6">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y text-sm">
            {filtrate.map((p) => (
              <tr key={p.id} onClick={() => onSelecteaza(p)} className="hover:bg-blue-50 cursor-pointer">
                <td className="py-4 px-6 font-medium text-blue-600">{p.id}</td>
                <td className="py-4 px-6 font-medium">{getNumeAsigurat(p.clienti?.[0])}</td>
                <td className="py-4 px-6">{p.tip}</td>
                <td className="py-4 px-6">{p.expirare || '-'}</td>
                <td className="py-4 px-6">{p.prima ? `${p.prima} ${p.moneda}` : '-'}</td>
                <td className="py-4 px-6">{p.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

import React from 'react';

export default function FormAdresa({ data, onChange, titlu = 'Adresă' }) {
  return (
    <section className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
      <h3 className="text-base font-semibold text-slate-800 border-b pb-3 mb-4">{titlu}</h3>
      <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
        <div>
          <label className="block text-xs font-medium text-slate-700 mb-1">Județ</label>
          <input value={data.judet} onChange={(e) => onChange('judet', e.target.value)} className="w-full px-3 py-2 border rounded-lg text-sm" />
        </div>
        <div>
          <label className="block text-xs font-medium text-slate-700 mb-1">Localitate</label>
          <input value={data.localitate} onChange={(e) => onChange('localitate', e.target.value)} className="w-full px-3 py-2 border rounded-lg text-sm" />
        </div>
        <div>
          <label className="block text-xs font-medium text-slate-700 mb-1">Stradă</label>
          <input value={data.strada} onChange={(e) => onChange('strada', e.target.value)} className="w-full px-3 py-2 border rounded-lg text-sm" />
        </div>
        <div>
          <label className="block text-xs font-medium text-slate-700 mb-1">Număr</label>
          <input value={data.numar} onChange={(e) => onChange('numar', e.target.value)} className="w-full px-3 py-2 border rounded-lg text-sm" />
        </div>
      </div>
    </section>
  );
}

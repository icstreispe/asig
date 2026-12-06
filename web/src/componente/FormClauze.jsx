import React from 'react';
import ComboSelect from './ComboSelect';
import CampInput from './CampInput';
import { getClauzeDisponibile } from '../data/nomenclatoare';

export default function FormClauze({ clauze = [], onChangeClauze }) {
  const adaugaClauza = () => {
    onChangeClauze([
      ...clauze,
      { id: Date.now(), denumire: 'Decontare Directă RCA', sumaAsigurata: '', fransiza: '0', primaAditionala: '' },
    ]);
  };

  const update = (idx, camp, val) => {
    onChangeClauze(clauze.map((c, i) => (i === idx ? { ...c, [camp]: val } : c)));
  };

  const sterge = (idx) => onChangeClauze(clauze.filter((_, i) => i !== idx));

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-semibold text-slate-800">Clauze & Acoperiri Suplimentare ({clauze.length})</h3>
        <button type="button" onClick={adaugaClauza} className="bg-blue-600 text-white text-xs font-medium px-3 py-2 rounded-lg hover:bg-blue-700">
          + Adaugă clauză
        </button>
      </div>

      {clauze.length === 0 ? (
        <div className="bg-white p-8 rounded-xl border border-dashed border-slate-300 text-center text-sm text-slate-500">
          Nicio clauză suplimentară adăugată. Apasă <b>+ Adaugă clauză</b> pentru acoperiri extra.
        </div>
      ) : (
        clauze.map((c, idx) => (
          <div key={c.id || idx} className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm space-y-3">
            <div className="flex justify-between items-center border-b pb-2">
              <span className="text-xs font-bold text-blue-700">Clauza #{idx + 1}</span>
              <button type="button" onClick={() => sterge(idx)} className="text-xs text-rose-600 hover:underline">Elimină</button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
              <div className="sm:col-span-2">
                <ComboSelect label="Acoperire / Clauză" value={c.denumire} onChange={(v) => update(idx, 'denumire', v)} optiuni={getClauzeDisponibile()} />
              </div>
              <CampInput label="Sumă Asigurată" type="number" value={c.sumaAsigurata} onChange={(e) => update(idx, 'sumaAsigurata', e.target.value)} />
              <CampInput label="Primă Adițională" type="number" value={c.primaAditionala} onChange={(e) => update(idx, 'primaAditionala', e.target.value)} />
            </div>
          </div>
        ))
      )}
    </div>
  );
}

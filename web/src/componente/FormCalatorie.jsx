import React from 'react';
import ComboSelect from './ComboSelect';
import CampInput from './CampInput';
import { getZoneCalatorie, getScopuriCalatorie } from '../data/nomenclatoare';

export default function FormCalatorie({ data = {}, onChange }) {
  return (
    <div className="bg-white p-6 rounded-xl border border-amber-200 shadow-sm space-y-5">
      <h3 className="text-lg font-semibold text-amber-900 border-b pb-3">Detalii Călătorie</h3>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <ComboSelect label="Zonă Geografică" value={data.zona} onChange={(v) => onChange('zona', v)} optiuni={getZoneCalatorie()} />
        <CampInput label="Țară Destinație Principală" value={data.taraDestinatie} onChange={(e) => onChange('taraDestinatie', e.target.value)} obligatoriu />
        <ComboSelect label="Scop Călătorie" value={data.scop} onChange={(v) => onChange('scop', v)} optiuni={getScopuriCalatorie()} />

        <CampInput label="Număr Zile" type="number" value={data.nrZile} onChange={(e) => onChange('nrZile', e.target.value)} obligatoriu />
        <CampInput label="Sumă Asigurată Medicală (EUR)" type="number" value={data.sumaMedicala} onChange={(e) => onChange('sumaMedicala', e.target.value)} />
        <CampInput label="Sumă Asigurată Bagaje (EUR)" type="number" value={data.sumaBagaje} onChange={(e) => onChange('sumaBagaje', e.target.value)} />
      </div>
    </div>
  );
}

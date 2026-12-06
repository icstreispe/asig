import React from 'react';
import ComboSelect from './ComboSelect';
import CampInput from './CampInput';
import { getCategoriiAuto, getUtilizariAuto, getCombustibili } from '../data/nomenclatoare';

export default function FormAuto({ data, onChange }) {
  return (
    <div className="bg-white p-6 rounded-xl border border-blue-200 shadow-sm space-y-5">
      <h3 className="text-lg font-semibold text-blue-900 border-b pb-3">Vehicul (Talon / CIV)</h3>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <CampInput label="Nr. Înmatriculare" value={data.nrInmatriculare} onChange={(e) => onChange('nrInmatriculare', e.target.value)} marcaje={['valid']} />
        <CampInput label="Serie Șasiu (VIN - 17 caractere)" maxLength={17} value={data.vin} onChange={(e) => onChange('vin', e.target.value)} marcaje={['vin', 'valid']} className="sm:col-span-2" />
        <div>
          <label className="block text-xs font-medium text-slate-700 mb-1">Serie CIV</label>
          <input value={data.serieCiv || ''} onChange={(e) => onChange('serieCiv', e.target.value)} className="w-full px-3 py-2 border rounded-lg text-sm uppercase" />
        </div>

        <ComboSelect label="Categorie Vehicul" value={data.categorie} onChange={(v) => onChange('categorie', v)} optiuni={getCategoriiAuto()} />
        <ComboSelect label="Tip Utilizare" value={data.utilizare} onChange={(v) => onChange('utilizare', v)} optiuni={getUtilizariAuto()} />

        <CampInput label="Marcă" value={data.marca} onChange={(e) => onChange('marca', e.target.value)} marcaje={['valid']} />
        <CampInput label="Model" value={data.model} onChange={(e) => onChange('model', e.target.value)} marcaje={['valid']} />
        <div>
          <label className="block text-xs font-medium text-slate-700 mb-1">An Fabricație</label>
          <input type="number" value={data.anFabricatie || ''} onChange={(e) => onChange('anFabricatie', e.target.value)} className="w-full px-3 py-2 border rounded-lg text-sm" />
        </div>
        <div>
          <label className="block text-xs font-medium text-slate-700 mb-1">Capacitate Cilindrică (cmc)</label>
          <input type="number" value={data.capacitateCilindrica || ''} onChange={(e) => onChange('capacitateCilindrica', e.target.value)} className="w-full px-3 py-2 border rounded-lg text-sm" />
        </div>
        <div>
          <label className="block text-xs font-medium text-slate-700 mb-1">Putere Motor (kW)</label>
          <input type="number" value={data.putereKw || ''} onChange={(e) => onChange('putereKw', e.target.value)} className="w-full px-3 py-2 border rounded-lg text-sm" />
        </div>

        <ComboSelect label="Tip Combustibil" value={data.combustibil} onChange={(v) => onChange('combustibil', v)} optiuni={getCombustibili()} />

        <div>
          <label className="block text-xs font-medium text-slate-700 mb-1">Masă Maximă Autorizată (kg)</label>
          <input type="number" value={data.masaMaxima || ''} onChange={(e) => onChange('masaMaxima', e.target.value)} className="w-full px-3 py-2 border rounded-lg text-sm" />
        </div>
        <div>
          <label className="block text-xs font-medium text-slate-700 mb-1">Număr Locuri</label>
          <input type="number" value={data.nrLocuri || ''} onChange={(e) => onChange('nrLocuri', e.target.value)} className="w-full px-3 py-2 border rounded-lg text-sm" />
        </div>
        <div>
          <label className="block text-xs font-medium text-slate-700 mb-1">Nr. Kilometri (pt. CASCO)</label>
          <input type="number" value={data.kilometri || ''} onChange={(e) => onChange('kilometri', e.target.value)} className="w-full px-3 py-2 border rounded-lg text-sm" />
        </div>
        <div>
          <label className="block text-xs font-medium text-slate-700 mb-1">Dată Expirare ITP</label>
          <input type="date" value={data.expirareItp || ''} onChange={(e) => onChange('expirareItp', e.target.value)} className="w-full px-3 py-2 border rounded-lg text-sm" />
        </div>
        <div className="sm:col-span-2">
          <label className="block text-xs font-medium text-slate-700 mb-1">Valoare Asigurată CASCO (EUR)</label>
          <input type="number" value={data.valoareAsigurata || ''} onChange={(e) => onChange('valoareAsigurata', e.target.value)} className="w-full px-3 py-2 border rounded-lg text-sm" />
        </div>
      </div>
    </div>
  );
}

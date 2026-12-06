import React from 'react';
import ComboSelect from './ComboSelect';
import CampInput from './CampInput';
import { getTipuriAct, getRoluriClient } from '../data/nomenclatoare';

export default function FormClientPF({ data, onChange, erori = {}, arataRol = false }) {
  return (
    <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-5">
      <h3 className="text-lg font-semibold text-slate-800 border-b pb-3">Persoană Fizică (PF)</h3>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {arataRol && (
          <ComboSelect label="Rol / Tip Client" value={data.rol} onChange={(v) => onChange('rol', v)} optiuni={getRoluriClient()} />
        )}

        <CampInput label="Nume" value={data.nume} onChange={(e) => onChange('nume', e.target.value)} marcaje={['valid']} />
        <CampInput label="Prenume" value={data.prenume} onChange={(e) => onChange('prenume', e.target.value)} marcaje={['valid']} />
        <CampInput label="CNP" maxLength={13} value={data.cnp} onChange={(e) => onChange('cnp', e.target.value)} marcaje={['cnp', 'valid']} />

        <ComboSelect label="Tip Act Identitate" value={data.tipAct} onChange={(v) => onChange('tipAct', v)} optiuni={getTipuriAct()} />

        <CampInput label="Serie Act" value={data.serieAct} onChange={(e) => onChange('serieAct', e.target.value)} />
        <CampInput label="Număr Act" value={data.numarAct} onChange={(e) => onChange('numarAct', e.target.value)} />
        <CampInput label="Emitent Act" value={data.emitentAct} onChange={(e) => onChange('emitentAct', e.target.value)} />
        <CampInput label="Dată Emitere Act" type="date" value={data.dataEmiteriiAct} onChange={(e) => onChange('dataEmiteriiAct', e.target.value)} />
        <CampInput label="Dată Expirare Act" type="date" value={data.dataExpirariiAct} onChange={(e) => onChange('dataExpirariiAct', e.target.value)} />
        <CampInput label="Cetățenie" value={data.cetatenie} onChange={(e) => onChange('cetatenie', e.target.value)} />
        <CampInput label="An Obținere Permis" type="number" value={data.anPermis} onChange={(e) => onChange('anPermis', e.target.value)} />
        <CampInput label="Telefon" value={data.telefon} onChange={(e) => onChange('telefon', e.target.value)} marcaje={['phone', 'valid']} />
        <CampInput label="Email" value={data.email} onChange={(e) => onChange('email', e.target.value)} marcaje={['email']} className="sm:col-span-2" />
      </div>
    </div>
  );
}

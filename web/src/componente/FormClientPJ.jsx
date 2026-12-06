import React from 'react';
import ComboSelect from './ComboSelect';
import CampInput from './CampInput';
import { getFormeJuridice, getAtributeFiscale, getOptiuniDaNu, getRoluriClient } from '../data/nomenclatoare';

export default function FormClientPJ({ data, onChange, erori = {}, arataRol = false }) {
  return (
    <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-5">
      <h3 className="text-lg font-semibold text-slate-800 border-b pb-3">Persoană Juridică (PJ)</h3>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {arataRol && (
          <ComboSelect label="Rol / Tip Client" value={data.rol} onChange={(v) => onChange('rol', v)} optiuni={getRoluriClient()} />
        )}

        <CampInput label="Denumire Firmă" value={data.denumireFirma} onChange={(e) => onChange('denumireFirma', e.target.value)} marcaje={['valid']} className="sm:col-span-2" />

        <ComboSelect label="Formă Juridică" value={data.formaJuridica} onChange={(v) => onChange('formaJuridica', v)} optiuni={getFormeJuridice()} />
        <ComboSelect label="Atribut Fiscal" value={data.atributFiscal} onChange={(v) => onChange('atributFiscal', v)} optiuni={getAtributeFiscale()} />

        <CampInput label="CUI / CIF" value={data.cui} onChange={(e) => onChange('cui', e.target.value)} marcaje={['cui', 'valid']} />
        <CampInput label="Nr. Reg. Comerțului" value={data.regCom} onChange={(e) => onChange('regCom', e.target.value)} marcaje={['valid']} />
        <CampInput label="Cod CAEN Principal" value={data.codCaen} onChange={(e) => onChange('codCaen', e.target.value)} />

        <ComboSelect label="Plătitor TVA" value={data.platitorTva} onChange={(v) => onChange('platitorTva', v)} optiuni={getOptiuniDaNu()} />

        <CampInput label="Bancă" value={data.banca} onChange={(e) => onChange('banca', e.target.value)} />
        <CampInput label="Cont IBAN" value={data.iban} onChange={(e) => onChange('iban', e.target.value)} className="sm:col-span-2" />
        <CampInput label="Reprezentant Legal" value={data.reprezentantNume} onChange={(e) => onChange('reprezentantNume', e.target.value)} />
        <CampInput label="Funcție Reprezentant" value={data.reprezentantFunctie} onChange={(e) => onChange('reprezentantFunctie', e.target.value)} />
        <CampInput label="Telefon Firmă" value={data.telefon} onChange={(e) => onChange('telefon', e.target.value)} marcaje={['phone', 'valid']} />
        <CampInput label="Email Firmă" value={data.email} onChange={(e) => onChange('email', e.target.value)} marcaje={['email']} />
      </div>
    </div>
  );
}

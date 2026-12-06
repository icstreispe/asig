import React from 'react';
import ComboSelect from './ComboSelect';
import CampInput from './CampInput';
import { getTipuriImobil, getDestinatiiImobil, getStructuriImobil } from '../data/nomenclatoare';
import { getTari, getJudete, getLocalitatiByJudet } from '../data/nomenclatoareGeo';

export default function FormImobil({ data = {}, onChange, erori = {} }) {
  const schimbaJudet = (judetNou) => {
    const localitatiNoi = getLocalitatiByJudet(judetNou);
    onChange('judet', judetNou);
    onChange('localitate', localitatiNoi?.[0]?.value || '');
  };

  return (
    <div className="space-y-6">
      {/* CARACTERISTICI IMOBIL */}
      <div className="bg-white p-6 rounded-xl border border-emerald-200 shadow-sm space-y-5">
        <h3 className="text-lg font-semibold text-emerald-900 border-b pb-3">Caracteristici Imobil Asigurat</h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <ComboSelect label="Tip Imobil" value={data.tipImobil} onChange={(v) => onChange('tipImobil', v)} optiuni={getTipuriImobil()} />
          <ComboSelect label="Destinație Utilizare" value={data.destinatie} onChange={(v) => onChange('destinatie', v)} optiuni={getDestinatiiImobil()} />
          <ComboSelect label="Structură Rezistență (PAD)" value={data.structura} onChange={(v) => onChange('structura', v)} optiuni={getStructuriImobil()} />

          <CampInput label="An Construcție" value={data.anConstructie} onChange={(e) => onChange('anConstructie', e.target.value)} marcaje={['numeric', 'valid']} />
          <CampInput label="Suprafață Utilă (mp)" value={data.suprafataUtila} onChange={(e) => onChange('suprafataUtila', e.target.value)} marcaje={['positive', 'valid']} />
          <CampInput label="Suprafață Construită (mp)" type="number" value={data.suprafataConstruita} onChange={(e) => onChange('suprafataConstruita', e.target.value)} />
          <CampInput label="Regim Înălțime" value={data.regimInaltime} onChange={(e) => onChange('regimInaltime', e.target.value)} />
          <CampInput label="Etaj Situare" value={data.etajImobil} onChange={(e) => onChange('etajImobil', e.target.value)} />
          <CampInput label="Număr Camere" type="number" value={data.nrCamere} onChange={(e) => onChange('nrCamere', e.target.value)} />
          <CampInput label="Număr Cadastral / CF" value={data.nrCadastral} onChange={(e) => onChange('nrCadastral', e.target.value)} />
          <CampInput label="Sumă Asigurată Clădire (EUR)" type="number" value={data.sumaCladire} onChange={(e) => onChange('sumaCladire', e.target.value)} />
          <CampInput label="Sumă Asigurată Bunuri (EUR)" type="number" value={data.sumaBunuri} onChange={(e) => onChange('sumaBunuri', e.target.value)} />
          <CampInput label="Cesionar (Bancă)" value={data.cesionarBanca} onChange={(e) => onChange('cesionarBanca', e.target.value)} className="sm:col-span-2" />
          <CampInput label="CUI Cesionar" value={data.cesionarCui} onChange={(e) => onChange('cesionarCui', e.target.value)} />
        </div>
      </div>

      {/* ADRESA IMOBILULUI ASIGURAT */}
      <div className="bg-white p-6 rounded-xl border border-emerald-200 shadow-sm space-y-5">
        <h3 className="text-lg font-semibold text-emerald-900 border-b pb-3">Adresă Imobil Asigurat</h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <ComboSelect label="Țară" value={data.tara || 'România'} onChange={(v) => onChange('tara', v)} optiuni={getTari()} />
          <ComboSelect label="Județ" value={data.judet || 'București'} onChange={schimbaJudet} optiuni={getJudete()} />
          <ComboSelect label="Localitate" value={data.localitate || 'Sector 1'} onChange={(v) => onChange('localitate', v)} optiuni={getLocalitatiByJudet(data.judet || 'București')} />
          <CampInput label="Cod Poștal" value={data.codPostal} onChange={(e) => onChange('codPostal', e.target.value)} />

          <CampInput label="Stradă" value={data.strada} onChange={(e) => onChange('strada', e.target.value)} marcaje={['valid']} className="col-span-2" />
          <CampInput label="Număr" value={data.numar} onChange={(e) => onChange('numar', e.target.value)} marcaje={['valid']} />
          <CampInput label="Bloc" value={data.bloc} onChange={(e) => onChange('bloc', e.target.value)} />

          <CampInput label="Scară" value={data.scara} onChange={(e) => onChange('scara', e.target.value)} />
          <CampInput label="Etaj" value={data.etaj} onChange={(e) => onChange('etaj', e.target.value)} />
          <CampInput label="Apartament" value={data.apartament} onChange={(e) => onChange('apartament', e.target.value)} />
        </div>
      </div>
    </div>
  );
}

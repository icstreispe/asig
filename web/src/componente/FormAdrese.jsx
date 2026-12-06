import React from 'react';
import ComboSelect from './ComboSelect';
import CampInput from './CampInput';
import { getTipuriAdresa } from '../data/nomenclatoare';
import { getTari, getJudete, getLocalitatiByJudet } from '../data/nomenclatoareGeo';

export default function FormAdrese({ adrese = [], onChangeAdrese, erori = {} }) {
  const updateAdresa = (index, camp, val) => {
    onChangeAdrese(
      adrese.map((adr, i) => {
        if (i !== index) return adr;
        if (camp === 'judet') {
          const localitatiNoi = getLocalitatiByJudet(val);
          return { ...adr, judet: val, localitate: localitatiNoi[0]?.value || '' };
        }
        return { ...adr, [camp]: val };
      })
    );
  };

  const adaugaAdresa = () => {
    onChangeAdrese([
      ...adrese,
      {
        id: Date.now(),
        tip: 'Domiciliu',
        tara: 'România',
        judet: 'București',
        localitate: 'Sector 1',
        strada: '',
        numar: '',
        bloc: '',
        scara: '',
        etaj: '',
        apartament: '',
        codPostal: '',
      },
    ]);
  };

  const stergeAdresa = (index) => onChangeAdrese(adrese.filter((_, i) => i !== index));

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-semibold text-slate-800">Adrese ({adrese.length})</h3>
        <button type="button" onClick={adaugaAdresa} className="bg-blue-600 text-white text-xs font-medium px-3 py-2 rounded-lg hover:bg-blue-700">
          + Adaugă adresă
        </button>
      </div>

      {adrese.length === 0 ? (
        <div className="bg-white p-6 rounded-xl border border-dashed border-slate-300 text-center text-sm text-slate-500">
          Nicio adresă adăugată. Apasă <b>+ Adaugă adresă</b> dacă dorești să introduci o adresă.
        </div>
      ) : (
        adrese.map((adr, idx) => (
          <div key={adr.id || idx} className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm space-y-4">
            <div className="flex justify-between items-center border-b pb-2">
              <span className="text-sm font-semibold text-blue-700">Adresa #{idx + 1}</span>
              <button type="button" onClick={() => stergeAdresa(idx)} className="text-xs text-rose-600 hover:underline">
                Șterge adresa
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <ComboSelect label="Tip Adresă" value={adr.tip} onChange={(v) => updateAdresa(idx, 'tip', v)} optiuni={getTipuriAdresa()} />
              <ComboSelect label="Țară" value={adr.tara} onChange={(v) => updateAdresa(idx, 'tara', v)} optiuni={getTari()} />

              {adr.tara === 'România' ? (
                <>
                  <ComboSelect label="Județ" value={adr.judet} onChange={(v) => updateAdresa(idx, 'judet', v)} optiuni={getJudete()} />
                  <ComboSelect label="Localitate" value={adr.localitate} onChange={(v) => updateAdresa(idx, 'localitate', v)} optiuni={getLocalitatiByJudet(adr.judet)} />
                </>
              ) : (
                <>
                  <CampInput label="Regiune" value={adr.judet} onChange={(e) => updateAdresa(idx, 'judet', e.target.value)} marcaje={['valid']} />
                  <CampInput label="Oraș" value={adr.localitate} onChange={(e) => updateAdresa(idx, 'localitate', e.target.value)} marcaje={['valid']} />
                </>
              )}

              <CampInput label="Stradă" value={adr.strada} onChange={(e) => updateAdresa(idx, 'strada', e.target.value)} marcaje={['valid']} className="col-span-2" />
              <CampInput label="Număr" value={adr.numar} onChange={(e) => updateAdresa(idx, 'numar', e.target.value)} marcaje={['valid']} />
              <CampInput label="Cod Poștal" value={adr.codPostal} onChange={(e) => updateAdresa(idx, 'codPostal', e.target.value)} />
              <CampInput label="Bloc" value={adr.bloc} onChange={(e) => updateAdresa(idx, 'bloc', e.target.value)} />
              <CampInput label="Scară" value={adr.scara} onChange={(e) => updateAdresa(idx, 'scara', e.target.value)} />
              <CampInput label="Etaj" value={adr.etaj} onChange={(e) => updateAdresa(idx, 'etaj', e.target.value)} />
              <CampInput label="Apartament" value={adr.apartament} onChange={(e) => updateAdresa(idx, 'apartament', e.target.value)} />
            </div>
          </div>
        ))
      )}
    </div>
  );
}

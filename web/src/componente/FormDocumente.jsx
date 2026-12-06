import React from 'react';
import ComboSelect from './ComboSelect';
import CampInput from './CampInput';
import { getTipuriDocument } from '../data/nomenclatoare';

export default function FormDocumente({ documente = [], onChangeDocumente }) {
  const adaugaDocument = () => {
    onChangeDocumente([
      ...documente,
      {
        id: Date.now(),
        tip: 'CI / Pașaport',
        numeFisier: '',
        dataIncarcare: new Date().toISOString().slice(0, 10),
        observatii: '',
      },
    ]);
  };

  const updateDoc = (idx, camp, val) => {
    onChangeDocumente(documente.map((d, i) => (i === idx ? { ...d, [camp]: val } : d)));
  };

  const handleFisierSelectat = (idx, e) => {
    const fisier = e.target.files?.[0];
    if (fisier) {
      updateDoc(idx, 'numeFisier', fisier.name);
    }
  };

  const stergeDoc = (idx) => {
    onChangeDocumente(documente.filter((_, i) => i !== idx));
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-semibold text-slate-800">Documente & Atașamente ({documente.length})</h3>
        <button type="button" onClick={adaugaDocument} className="bg-blue-600 text-white text-xs font-medium px-3 py-2 rounded-lg hover:bg-blue-700">
          + Adaugă document
        </button>
      </div>

      {documente.length === 0 ? (
        <div className="bg-white p-8 rounded-xl border border-dashed border-slate-300 text-center text-sm text-slate-500">
          Nu există documente atașate. Apasă <b>+ Adaugă document</b> pentru a încărca CI, talon, CIV sau poze.
        </div>
      ) : (
        documente.map((doc, idx) => (
          <div key={doc.id || idx} className="bg-white p-5 rounded-xl border border-slate-200 shadow-sm space-y-4">
            <div className="flex justify-between items-center border-b pb-2">
              <span className="text-sm font-semibold text-blue-700">Document #{idx + 1}</span>
              <button type="button" onClick={() => stergeDoc(idx)} className="text-xs text-rose-600 hover:underline">
                Șterge document
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-end">
              <ComboSelect label="Tip Document" value={doc.tip} onChange={(v) => updateDoc(idx, 'tip', v)} optiuni={getTipuriDocument()} />

              <div>
                <label className="block text-xs font-medium text-slate-700 mb-1">Alege Fișier (PDF / JPG / PNG)</label>
                <input
                  type="file"
                  onChange={(e) => handleFisierSelectat(idx, e)}
                  className="w-full text-xs text-slate-600 file:mr-3 file:py-2 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-medium file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
                />
                {doc.numeFisier && (
                  <p className="text-xs text-emerald-700 mt-1 truncate">Fișier: <b>{doc.numeFisier}</b></p>
                )}
              </div>

              <CampInput label="Dată Încărcare" type="date" value={doc.dataIncarcare} onChange={(e) => updateDoc(idx, 'dataIncarcare', e.target.value)} />

              <CampInput label="Observații Document" value={doc.observatii} onChange={(e) => updateDoc(idx, 'observatii', e.target.value)} className="sm:col-span-3" />
            </div>
          </div>
        ))
      )}
    </div>
  );
}

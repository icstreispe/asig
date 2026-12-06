import React, { useState, useEffect } from 'react';
import ComboSelect from './ComboSelect';
import CampInput from './CampInput';
import { getNomenclator, ARE_BACKEND } from '../api/politeApi';
import {
  getAsiguratori, getMetodePlata, getTipuriPolita,
  getStatusuriPolita, getMonede, getFrecventePlata, getClaseBM,
} from '../data/nomenclatoare';

export default function FormDatePolita({ data, onChange, erori = {} }) {
  const [optiuniProdus, setOptiuniProdus] = useState([{ value: null, label: '-' }]);

  useEffect(() => {
    if (!data.asigurator || !data.tip) {
      setOptiuniProdus([{ value: null, label: '-' }]);
      if (data.produs) onChange('produs', '');
      return;
    }

    if (!ARE_BACKEND) {
      return;
    }

    let activ = true;
    const params = new URLSearchParams({
      asigurator: data.asigurator,
      tip: data.tip,
    });

    getNomenclator(`/nomenclatoare/produse?${params.toString()}`)
      .then((res) => {
        if (!activ) return;
        const lista = Array.isArray(res) ? res : res ? [res] : [];
        const formatate = [
          { value: null, label: '-' },
          ...lista.map((item) => ({
            value: item.id ?? item.value,
            label: item.nume ?? item.label,
          })),
        ];
        setOptiuniProdus(formatate);
        const primulProdus = formatate[1]?.value ?? '';
        if (String(data.produs ?? '') !== String(primulProdus)) {
          onChange('produs', primulProdus);
        }
      })
      .catch(() => {
        if (!activ) return;
        setOptiuniProdus([{ value: null, label: '-' }]);
      });

    return () => {
      activ = false;
    };
  }, [data.asigurator, data.tip]);

  return (
    <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-5">
      <h3 className="text-lg font-semibold text-slate-800 border-b pb-3">Poliță</h3>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <CampInput label="ID Intern" value={data.id} disabled />
        <CampInput label="Serie Poliță" value={data.serie} onChange={(e) => onChange('serie', e.target.value)} marcaje={['valid']} />
        <CampInput label="Număr Poliță" value={data.numar} onChange={(e) => onChange('numar', e.target.value)} marcaje={['numeric', 'valid']} />

        <ComboSelect label="Asigurător" value={data.asigurator} onChange={(v) => onChange('asigurator', v)} endpoint="/nomenclatoare/asiguratori" optiuni={getAsiguratori()} marcaje={['valid']} />
        <ComboSelect label="Tip Produs" value={data.tip} onChange={(v) => onChange('tip', v)} optiuni={getTipuriPolita()} marcaje={['valid']} endpoint="/nomenclatoare/tipAsig" />
        <ComboSelect label="Produs" value={data.produs} onChange={(v) => onChange('produs', v)} optiuni={optiuniProdus} disabled />
        <ComboSelect label="Status" value={data.status} onChange={(v) => onChange('status', v)} optiuni={getStatusuriPolita()} />

        <CampInput label="Emitere" value={data.dataEmitere} onChange={(e) => onChange('dataEmitere', e.target.value)} marcaje={['date']} />
        <CampInput label="Început Valabilitate" value={data.dataInceput} onChange={(e) => onChange('dataInceput', e.target.value)} marcaje={['date', 'valid']} />
        <CampInput label="Expirare" value={data.expirare} onChange={(e) => onChange('expirare', e.target.value)} marcaje={['date', 'valid']} />
        <CampInput label="Primă Asigurare" value={data.prima} onChange={(e) => onChange('prima', e.target.value)} marcaje={['positive', 'valid']} />

        <ComboSelect label="Monedă" value={data.moneda} onChange={(v) => onChange('moneda', v)} optiuni={getMonede()} />
        <ComboSelect label="Frecvență Plată" value={data.frecventaPlata} onChange={(v) => onChange('frecventaPlata', v)} optiuni={getFrecventePlata()} />
        <ComboSelect label="Clasă Bonus-Malus" value={data.clasaBM} onChange={(v) => onChange('clasaBM', v)} optiuni={getClaseBM()} />

        <CampInput label="Franșiză" value={data.fransiza} onChange={(e) => onChange('fransiza', e.target.value)} className="sm:col-span-2" />
        <CampInput label="Observații" value={data.observatii} onChange={(e) => onChange('observatii', e.target.value)} className="sm:col-span-3" />
        
        <CampInput label="Cod Ofertă" value={data.codOferta} onChange={(e) => onChange('codOferta', e.target.value)} />
        <CampInput label="Agent / Broker Emitent" value={data.agentEmitent} onChange={(e) => onChange('agentEmitent', e.target.value)} />
        <CampInput label="Sumă Asigurată Generală" type="number" value={data.sumaAsigurata} onChange={(e) => onChange('sumaAsigurata', e.target.value)} />

        <ComboSelect label="Modalitate Plată" value={data.metodaPlata} onChange={(v) => onChange('metodaPlata', v)} optiuni={getMetodePlata()} />
        <CampInput label="Dată Încasare" type="date" value={data.dataIncasare} onChange={(e) => onChange('dataIncasare', e.target.value)} />
        <CampInput label="Serie / Nr. Chitanță / OP" value={data.nrChitanta} onChange={(e) => onChange('nrChitanta', e.target.value)} />
      </div>
    </div>
  );
}

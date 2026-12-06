import React, { useState, useEffect } from 'react';
import { getNomenclator, ARE_BACKEND } from '../api/politeApi';

const cacheNomenclatoare = {};
const promisiuniNomenclatoare = {};

export default function ComboSelect({
  label,
  value,
  onChange,
  optiuni = [],
  endpoint = '',
  valueField = 'id',
  labelField = 'nume',
  marcaje = [],
  disabled = false,
}) {
  const [fortatValidare, setFortatValidare] = useState(false);

  useEffect(() => {
    const onValidareFormular = () => setFortatValidare(true);
    window.addEventListener('validare-formular', onValidareFormular);
    return () => window.removeEventListener('validare-formular', onValidareFormular);
  }, []);

  const listaMarcaje = Array.isArray(marcaje)
    ? marcaje
    : String(marcaje || '').split(/\s+/).filter(Boolean);
  const esteValid = listaMarcaje.includes('valid');
  const esteGol = value === undefined || value === null || String(value).trim() === '';
  const eroareFinala = fortatValidare && esteValid && esteGol ? 'Acest câmp este obligatoriu.' : '';

  let stilCuloare = 'border-slate-300 bg-white focus:ring-blue-500';
  if (eroareFinala) {
    stilCuloare = 'border-rose-500 bg-rose-50 text-rose-950 focus:ring-rose-500';
  } else if (esteValid && esteGol) {
    stilCuloare = 'border-amber-400 bg-amber-50/80 focus:ring-amber-500';
  }
  const [listaOptiuni, setListaOptiuni] = useState(() => {
    if (!endpoint || !ARE_BACKEND) return optiuni;
    return cacheNomenclatoare[endpoint] || [{ value: null, label: '-' }];
  });

  useEffect(() => {
    if (!endpoint || !ARE_BACKEND) {
      setListaOptiuni(optiuni);
      return;
    }
    if (cacheNomenclatoare[endpoint]) {
      setListaOptiuni(cacheNomenclatoare[endpoint]);
      return;
    }

    let activ = true;
    if (!promisiuniNomenclatoare[endpoint]) {
      promisiuniNomenclatoare[endpoint] = getNomenclator(endpoint)
        .then((lista) => {
          if (!Array.isArray(lista)) return null;
          const formatate = [
            { value: null, label: '-' },
            ...lista.map((item) => ({
              value: item[valueField] ?? item.value,
              label: item[labelField] ?? item.label,
            })),
          ];
          cacheNomenclatoare[endpoint] = formatate;
          return formatate;
        })
        .catch(() => {
          delete promisiuniNomenclatoare[endpoint];
          return null;
        });
    }

    promisiuniNomenclatoare[endpoint].then((formatate) => {
      if (activ && formatate) setListaOptiuni(formatate);
    });

    return () => { activ = false; };
  }, [endpoint, valueField, labelField, optiuni]);

  return (
    <div className="relative group">
      <label className="block text-xs font-medium text-slate-700 mb-1">
        {label} {esteValid && <span className="text-amber-600 font-bold">*</span>}
      </label>
      <select
        disabled={disabled}
        data-marcaje={listaMarcaje.length > 0 ? listaMarcaje.join(' ') : undefined}
        value={value ?? ''}
        onChange={(e) => {
          if (fortatValidare) setFortatValidare(false);
          const selected = listaOptiuni.find((opt) => String(opt.value ?? '') === e.target.value);
          onChange(selected ? selected.value : e.target.value);
        }}
        title={eroareFinala || (esteValid && esteGol ? 'Câmp obligatoriu' : '')}
        className={`w-full px-3 py-2 border rounded-lg text-sm focus:ring-2 focus:outline-none transition-colors disabled:bg-slate-100 disabled:text-slate-500 disabled:cursor-not-allowed ${stilCuloare}`}
      >
        {listaOptiuni.map((opt) => (
          <option key={opt.value ?? ''} value={opt.value ?? ''}>
            {opt.label}
          </option>
        ))}
      </select>
      {eroareFinala && (
        <div className="hidden group-hover:block absolute z-30 left-0 top-full mt-1 px-2.5 py-1.5 bg-rose-700 text-white text-xs rounded-md shadow-lg whitespace-nowrap pointer-events-none">
          ⚠ {eroareFinala}
        </div>
      )}
    </div>
  );
}

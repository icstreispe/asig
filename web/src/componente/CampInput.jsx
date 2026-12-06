import React, { useState, useEffect } from 'react';

export default function CampInput({
  label,
  value,
  onChange,
  obligatoriu = false,
  eroare = '',
  type = 'text',
  marcaje = [],
  className = '',
  ...props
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

  const esteValid = obligatoriu || listaMarcaje.includes('valid');
  const esteDate = listaMarcaje.includes('date');
  const esteNumeric = listaMarcaje.includes('numeric');
  const estePositive = listaMarcaje.includes('positive');
  const esteEmail = listaMarcaje.includes('email');
  const esteCnp = listaMarcaje.includes('cnp');
  const esteVin = listaMarcaje.includes('vin');
  const esteCui = listaMarcaje.includes('cui');
  const estePhone = listaMarcaje.includes('phone');

  const tipFinal = esteDate ? 'date' : (esteEmail ? 'email' : (estePhone ? 'tel' : type));
  const esteGol = value === undefined || value === null || String(value).trim() === '';
  const valTrim = String(value || '').trim();

  let eroareFinala = eroare;
  if (!eroareFinala && (esteNumeric || estePositive) && !esteGol && !/^-?\d+(\.\d+)?$/.test(valTrim)) {
    eroareFinala = 'Câmpul trebuie să fie de tip numeric.';
  } else if (!eroareFinala && estePositive && !esteGol && Number(valTrim) <= 0) {
    eroareFinala = 'Valoarea trebuie să fie mai mare ca 0.';
  } else if (!eroareFinala && esteEmail && !esteGol && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(valTrim)) {
    eroareFinala = 'Adresă de email invalidă.';
  } else if (!eroareFinala && esteCnp && !esteGol && !/^\d{13}$/.test(valTrim)) {
    eroareFinala = 'CNP-ul trebuie să conțină exact 13 cifre.';
  } else if (!eroareFinala && esteVin && !esteGol && !/^[A-HJ-NPR-Z0-9]{17}$/i.test(valTrim)) {
    eroareFinala = 'VIN-ul trebuie să aibă exact 17 caractere (fără I, O, Q).';
  } else if (!eroareFinala && esteCui && !esteGol && !/^(RO)?\d{2,10}$/i.test(valTrim)) {
    eroareFinala = 'CUI/CIF invalid (ex: 12345678 sau RO12345678).';
  } else if (!eroareFinala && estePhone && !esteGol && !/^[0-9+\s]{9,15}$/.test(valTrim)) {
    eroareFinala = 'Număr de telefon invalid.';
  } else if (!eroareFinala && fortatValidare && esteValid && esteGol) {
    eroareFinala = 'Acest câmp este obligatoriu.';
  }

  let stilCuloare = 'border-slate-300 bg-white focus:ring-blue-500';
  if (eroareFinala) {
    stilCuloare = 'border-rose-500 bg-rose-50 text-rose-950 focus:ring-rose-500';
  } else if (esteValid && esteGol) {
    stilCuloare = 'border-amber-400 bg-amber-50/80 focus:ring-amber-500';
  }

  return (
    <div className={`relative group ${className}`}>
      <label className="block text-xs font-medium text-slate-700 mb-1">
        {label} {esteValid && <span className="text-amber-600 font-bold">*</span>}
      </label>

      <input
        type={tipFinal}
        inputMode={esteNumeric ? 'numeric' : undefined}
        data-marcaje={listaMarcaje.length > 0 ? listaMarcaje.join(' ') : undefined}
        value={value || ''}
        onChange={(e) => {
          if (fortatValidare) setFortatValidare(false);
          onChange?.(e);
        }}
        title={eroareFinala || (esteValid && esteGol ? 'Câmp obligatoriu' : '')}
        className={`w-full px-3 py-2 border rounded-lg text-sm focus:ring-2 focus:outline-none transition-colors ${stilCuloare}`}
        {...props}
      />

      {/* TOOLTIP VIZUAL LA MOUSE OVER CÂND EXISTĂ EROARE */}
      {eroareFinala && (
        <div className="hidden group-hover:block absolute z-30 left-0 top-full mt-1 px-2.5 py-1.5 bg-rose-700 text-white text-xs rounded-md shadow-lg whitespace-nowrap pointer-events-none">
          ⚠ {eroareFinala}
        </div>
      )}
    </div>
  );
}

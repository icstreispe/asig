import React from 'react';

export default function ToastNotificare({ mesaj, tip = 'succes', onInchide }) {
  if (!mesaj) return null;

  const esteEroare = tip === 'eroare';
  const stil = esteEroare
    ? 'bg-rose-600 text-white border-rose-500'
    : 'bg-emerald-600 text-white border-emerald-500';

  return (
    <div className={`fixed top-5 right-5 z-50 flex items-center gap-3 px-5 py-3 rounded-xl shadow-xl border text-sm font-medium ${stil}`}>
      <span>{esteEroare ? '⚠' : '✓'} {mesaj}</span>
      <button type="button" onClick={onInchide} className="opacity-75 hover:opacity-100 ml-2">
        ✕
      </button>
    </div>
  );
}

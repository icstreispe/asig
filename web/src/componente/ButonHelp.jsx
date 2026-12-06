import React, { useState } from 'react';

export default function ButonHelp() {
  const [deschis, setDeschis] = useState(false);

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setDeschis(!deschis)}
        title="Legendă câmpuri și validări"
        className="w-8 h-8 rounded-full border border-slate-300 bg-white text-slate-600 hover:bg-slate-100 hover:text-blue-600 font-bold text-sm flex items-center justify-center transition"
      >
        ?
      </button>

      {deschis && (
        <div className="absolute right-0 mt-2 w-72 bg-white border border-slate-200 rounded-xl shadow-lg p-4 z-40 text-xs text-slate-600 space-y-2.5">
          <div className="flex justify-between items-center border-b pb-1.5">
            <span className="font-semibold text-slate-800">Ghid completare</span>
            <button type="button" onClick={() => setDeschis(false)} className="text-slate-400 hover:text-slate-700">✕</button>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3.5 h-3.5 rounded bg-amber-100 border border-amber-400 shrink-0"></span>
            <span><b>Galben:</b> Câmp obligatoriu necompletat.</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3.5 h-3.5 rounded bg-rose-100 border border-rose-500 shrink-0"></span>
            <span><b>Roșu:</b> Câmp invalid. Pune mouse-ul peste el pentru a vedea eroarea.</span>
          </div>
        </div>
      )}
    </div>
  );
}

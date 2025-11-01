import React from 'react';
import { useToast } from '../context/ToastContext.jsx';

export default function ToastContainer(){
  const { toasts, removeToast } = useToast();

  return (
    <div aria-live="polite" className="fixed z-50 right-4 bottom-6 flex flex-col items-end gap-3">
      {toasts.map(t => (
        <div key={t.id} className={`max-w-xs w-full p-3 rounded-lg shadow-lg border ${t.type==='error'?'border-red-400':'border-white/10'} bg-black/60 text-white`}>
          <div className="flex items-start justify-between gap-3">
            <div>
              <div className="font-semibold">{t.title}</div>
              {t.message && <div className="text-sm text-white/80">{t.message}</div>}
            </div>
            <div>
              <button onClick={()=>removeToast(t.id)} className="text-xs text-white/60">Close</button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

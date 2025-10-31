import React from 'react';

export default function ConfirmModal({ open, title='Confirm', message='', onCancel, onConfirm }){
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-60 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/50" onClick={onCancel}></div>
      <div className="relative bg-white/6 p-5 rounded-lg w-full max-w-sm">
        <h3 className="font-semibold mb-2">{title}</h3>
        <p className="text-sm text-white/80 mb-4">{message}</p>
        <div className="flex justify-end gap-3">
          <button onClick={onCancel} className="btn-outline">Cancel</button>
          <button onClick={onConfirm} className="btn-primary">Confirm</button>
        </div>
      </div>
    </div>
  );
}

import React, { createContext, useContext, useState, useCallback } from 'react';

const ToastContext = createContext(null);

let idCounter = 0;

export function ToastProvider({ children }){
  const [toasts, setToasts] = useState([]);

  const addToast = useCallback(({ title, message='', type='info', timeout=4000 }) => {
    const id = `t_${Date.now()}_${++idCounter}`;
    const t = { id, title, message, type };
    setToasts(s => [t, ...s]);
    if (timeout > 0) setTimeout(()=> setToasts(s => s.filter(x => x.id !== id)), timeout);
    return id;
  }, []);

  const removeToast = useCallback((id) => setToasts(s => s.filter(t => t.id !== id)), []);

  return (
    <ToastContext.Provider value={{ toasts, addToast, removeToast }}>
      {children}
    </ToastContext.Provider>
  );
}

export function useToast(){
  const ctx = useContext(ToastContext);
  if (!ctx) throw new Error('useToast must be used within ToastProvider');
  return ctx;
}

export default ToastContext;

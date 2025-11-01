import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext.jsx';
import { useToast } from '../context/ToastContext.jsx';
import ConfirmModal from '../components/ConfirmModal.jsx';
import { FiFileText } from 'react-icons/fi';

function fileToBase64(file){
  return new Promise((resolve, reject)=>{
    const reader = new FileReader();
    reader.onload = ()=> resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

export default function ResumePage(){
  const { currentUser } = useAuth();
  const key = currentUser ? `resumes_${currentUser.email}` : null;
  const [resumes, setResumes] = useState([]);

  useEffect(()=>{
    if (!key) return;
    try{ setResumes(JSON.parse(localStorage.getItem(key) || '[]')); }catch{ setResumes([]); }
  },[key]);

  const persist = (next)=>{ setResumes(next); if (key) localStorage.setItem(key, JSON.stringify(next)); };
  const { addToast } = useToast();
  const [confirm, setConfirm] = useState({ open:false, id:null });

  const handleFiles = async (e)=>{
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;
    const converted = await Promise.all(files.map(async f => {
      const data = await fileToBase64(f);
      return { id: `r_${Date.now()}_${Math.random().toString(36).slice(2,7)}`, name: f.name, size: f.size, data, createdAt: Date.now() };
    }));
    const next = [...converted, ...resumes];
    persist(next);
    addToast({ title: 'Uploaded', message: `${converted.length} file(s) uploaded`, type: 'info' });
  };

  const remove = (id)=>{ const r = resumes.find(x=>x.id===id); persist(resumes.filter(r=>r.id!==id)); addToast({ title: 'Removed', message: r?.name || 'Resume removed', type:'info' }); setConfirm({ open:false, id:null }); };

  const download = (r)=>{
    try{
      const a = document.createElement('a');
      a.href = r.data;
      a.download = r.name;
      document.body.appendChild(a);
      a.click();
      a.remove();
      addToast({ title: 'Download started', message: r.name, type: 'info' });
    }catch(e){ console.error(e); }
  };

  return (
    <>
    <div className="p-4 min-h-screen flex items-start">
      <div className="card-container mt-6">
        <h2 className="text-xl font-bold">Resumes</h2>
        <p className="text-sm text-white/80 mb-3">Upload multiple PDFs. Stored locally in your browser.</p>

        <div className="mb-4">
          <input type="file" accept="application/pdf" multiple onChange={handleFiles} />
        </div>

        {resumes.length === 0 && <div className="text-sm text-white/70">No resumes uploaded</div>}
        <div className="feature-grid mt-3">
          {resumes.map(r => (
            <div key={r.id} className="feature-card">
              <div className="card-content">
                <div className="feature-icon"><FiFileText /></div>
                <div className="text-block">
                  <h4>{r.name}</h4>
                  <p className="text-xs text-white/70">{Math.round(r.size/1024)} KB</p>
                </div>
                <div style={{display:'flex',flexDirection:'column',gap:'0.5rem',alignItems:'flex-end'}}>
                  <button className="btn-outline" onClick={()=>download(r)}>Download</button>
                  <button className="btn-outline" onClick={()=>setConfirm({ open:true, id: r.id })}>Remove</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
    <ConfirmModal open={confirm.open} title="Remove resume" message="Remove this resume from local storage?" onCancel={()=>setConfirm({ open:false, id:null })} onConfirm={()=>remove(confirm.id)} />
    </>
  );
}
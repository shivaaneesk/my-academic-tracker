import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext.jsx';
import { useToast } from '../context/ToastContext.jsx';
import ConfirmModal from '../components/ConfirmModal.jsx';
import { FiBriefcase } from 'react-icons/fi';

export default function ProjectsPage(){
  const { currentUser } = useAuth();
  const key = currentUser ? `projects_${currentUser.email}` : null;
  const [projects, setProjects] = useState([]);
  const [form, setForm] = useState({ id: null, name: '', url: '', toolkit: '', description: '' });
  const { addToast } = useToast();
  const [confirm, setConfirm] = useState({ open:false, id:null });

  useEffect(()=>{
    if (!key) return;
    try{ setProjects(JSON.parse(localStorage.getItem(key) || '[]')); }catch{ setProjects([]); }
  },[key]);

  const persist = (next)=>{ setProjects(next); if (key) localStorage.setItem(key, JSON.stringify(next)); };

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const save = (e)=>{
    e.preventDefault();
    const { id, name } = form;
    if (!name.trim()) return;
    if (id) {
      const next = projects.map(p=> p.id===id ? { ...p, ...form } : p);
      persist(next);
      addToast({ title: 'Project updated', message: `${name} saved`, type: 'info' });
    } else {
      const newP = { ...form, id: `pr_${Date.now()}`, createdAt: Date.now() };
      persist([newP, ...projects]);
      addToast({ title: 'Project created', message: `${name} added`, type: 'info' });
    }
    setForm({ id: null, name: '', url: '', toolkit: '', description: '' });
  };

  const edit = (p)=> setForm(p);
  const remove = (id)=> {
    const p = projects.find(x=>x.id===id);
    persist(projects.filter(p=>p.id!==id));
    addToast({ title: 'Project removed', message: `${p?.name || ''} deleted`, type: 'info' });
    setConfirm({ open:false, id:null });
  };

  return (
    <>
    <div className="p-4 min-h-screen flex items-start">
      <div className="card-container mt-6">
        <h2 className="text-xl font-bold">Projects</h2>
        <p className="text-sm text-white/80 mb-3">Add your GitHub projects and details.</p>

        <form onSubmit={save} className="space-y-3">
          <input name="name" value={form.name} onChange={handleChange} placeholder="Project name" className="input" />
          <input name="url" value={form.url} onChange={handleChange} placeholder="GitHub URL" className="input" />
          <input name="toolkit" value={form.toolkit} onChange={handleChange} placeholder="Toolkit (comma-separated)" className="input" />
          <textarea name="description" value={form.description} onChange={handleChange} placeholder="Short description" className="input" rows={3}></textarea>
          <div className="text-center">
            <button className="btn-primary" type="submit">Save project</button>
          </div>
        </form>

        <div className="mt-4">
          {projects.length === 0 && <div className="text-sm text-white/70">No projects yet</div>}
          <div className="feature-grid mt-3">
            {projects.map(p => (
              <div key={p.id} className="feature-card">
                <div className="card-content">
                  <div className="feature-icon"><FiBriefcase /></div>
                  <div className="text-block">
                    <h4>{p.name}</h4>
                    <p className="text-xs text-white/70">{p.toolkit}</p>
                    <p className="text-sm text-white/80">{p.description}</p>
                    {p.url && <a className="text-sm text-pink-300 underline" target="_blank" rel="noreferrer" href={p.url}>Open</a>}
                  </div>
                  <div style={{display:'flex',flexDirection:'column',gap:'0.5rem',alignItems:'flex-end'}}>
                    <button className="btn-outline" onClick={()=>edit(p)}>Edit</button>
                    <button className="btn-outline" onClick={()=>setConfirm({ open:true, id:p.id })}>Delete</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
    <ConfirmModal open={confirm.open} title="Delete project" message="Are you sure you want to delete this project?" onCancel={()=>setConfirm({ open:false, id:null })} onConfirm={()=>remove(confirm.id)} />
    </>
  );
}
import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext.jsx';
import { useToast } from '../context/ToastContext.jsx';
import ConfirmModal from '../components/ConfirmModal.jsx';
import { FiSun, FiCalendar, FiClock, FiStar } from 'react-icons/fi';

const CATEGORIES = ['daily','weekly','monthly','yearly'];

function todayISO(){ return new Date().toISOString().slice(0,10); }

export default function GoalsPage(){
  const { currentUser } = useAuth();
  const { addToast } = useToast();
  const [goals, setGoals] = useState({ daily: [], weekly: [], monthly: [], yearly: [] });
  const [category, setCategory] = useState('daily');
  const [newTitle, setNewTitle] = useState('');

  const key = currentUser ? `goals_${currentUser.email}` : null;

  useEffect(()=>{
    if (!key) return;
    try{
      const raw = localStorage.getItem(key) || '{}';
      const parsed = JSON.parse(raw);
      // Ensure categories exist
      const normalized = {};
      CATEGORIES.forEach(c=> normalized[c] = parsed[c] || []);
      setGoals(normalized);
    }catch(e){ setGoals({ daily:[],weekly:[],monthly:[],yearly:[] }); }
  },[key]);

  const persist = (next) => { setGoals(next); if (key) localStorage.setItem(key, JSON.stringify(next)); };

  const addGoal = () => {
    if (!newTitle.trim()) return;
    const item = { id: `g_${Date.now()}`, title: newTitle.trim(), dones: [] };
    const next = { ...goals, [category]: [item, ...goals[category]] };
    persist(next);
    setNewTitle('');
    addToast({ title: 'Task added', message: item.title, type: 'info' });
  };

  const toggleDone = (cat, id) => {
    const today = todayISO();
    const next = { ...goals };
    next[cat] = next[cat].map(it => {
      if (it.id !== id) return it;
      const dones = new Set(it.dones || []);
      if (dones.has(today)) dones.delete(today); else dones.add(today);
      return { ...it, dones: Array.from(dones) };
    });
    persist(next);
    addToast({ title: 'Updated', message: 'Marked for today', type: 'info' });
  };

  const remove = (cat,id)=>{
    const next = { ...goals, [cat]: goals[cat].filter(it=>it.id!==id) };
    persist(next);
    addToast({ title: 'Task removed', message: '', type: 'info' });
  };

  const [confirm, setConfirm] = useState({ open:false, cat:null, id:null });

  return (
    <>
      <div className="p-4 min-h-screen">
        <div className="card-container mt-6">
          <h2 className="text-xl font-bold">Goals</h2>
          <p className="text-sm text-white/80 mb-3">Add tasks and tick them for today. Daily ticks create posts.</p>

          <div className="mb-3">
            <select value={category} onChange={e=>setCategory(e.target.value)} className="input mb-2">
              {CATEGORIES.map(c=> <option key={c} value={c}>{c.charAt(0).toUpperCase()+c.slice(1)}</option>)}
            </select>
            <div className="flex gap-2">
              <input placeholder="Add a new task" value={newTitle} onChange={e=>setNewTitle(e.target.value)} className="input" />
              <button onClick={addGoal} className="btn-primary">Add</button>
            </div>
          </div>
        </div>

        {/* Grid of goal cards */}
        <div className="mt-6 feature-grid">
          {CATEGORIES.map(cat => (
            (goals[cat] || []).map(it => {
              const doneToday = (it.dones || []).includes(todayISO());
              return (
                <div key={it.id} className="feature-card">
                  <div className="card-content">
                    <div className="feature-icon">{
                      cat === 'daily' ? <FiSun /> : cat === 'weekly' ? <FiCalendar /> : cat === 'monthly' ? <FiClock /> : <FiStar />
                    }</div>
                    <div className="text-block">
                      <h4>{it.title}</h4>
                      <p className="text-sm text-white/70">{(it.dones||[]).length} completions</p>
                    </div>
                    <div style={{display:'flex',flexDirection:'column',gap:'0.5rem',alignItems:'flex-end'}}>
                      <label style={{display:'flex',alignItems:'center',gap:'0.5rem'}}>
                        <input type="checkbox" checked={doneToday} onChange={()=>toggleDone(cat,it.id)} />
                        <span className="text-xs">Today</span>
                      </label>
                      <button className="btn-outline" onClick={()=>setConfirm({ open:true, cat, id: it.id })}>Delete</button>
                    </div>
                  </div>
                </div>
              );
            })
          ))}
        </div>
      </div>
      <ConfirmModal open={confirm.open} title="Delete task" message="Delete this task?" onCancel={()=>setConfirm({ open:false, cat:null, id:null })} onConfirm={()=>{ remove(confirm.cat, confirm.id); }} />
    </>
  );
}
import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext.jsx';
import { useToast } from '../context/ToastContext.jsx';
import { FiUser } from 'react-icons/fi';

// Posts are stored in localStorage under 'posts' as an array
function loadPosts() {
  try { return JSON.parse(localStorage.getItem('posts') || '[]'); } catch { return []; }
}
function savePosts(posts) { localStorage.setItem('posts', JSON.stringify(posts)); }

// Utility: remove posts older than 24 hours
function cleanupOldPosts() {
  const posts = loadPosts();
  const now = Date.now();
  const filtered = posts.filter(p => (now - p.createdAt) <= 24 * 60 * 60 * 1000);
  savePosts(filtered);
  return filtered;
}


export default function PostsPage() {
  const { currentUser } = useAuth();
  const [posts, setPosts] = useState([]);

  // Generate post for user if they have ticks today
  const generateDailyPostIfNeeded = () => {
    if (!currentUser) return false;
    const postsForUserTodayKey = `lastPostDate_${currentUser.email}`;
    const lastPosted = localStorage.getItem(postsForUserTodayKey);
    const today = new Date().toISOString().slice(0,10);

    // Load user's goals
    const goalsKey = `goals_${currentUser.email}`;
    const goals = JSON.parse(localStorage.getItem(goalsKey) || '{}');

    // Count ticks for today across categories
    let tickCount = 0;
    Object.keys(goals).forEach(cat => {
      (goals[cat] || []).forEach(item => {
        const dones = item.dones || [];
        if (dones.includes(today)) tickCount++;
      });
    });

    if (tickCount > 0 && lastPosted !== today) {
      const newPost = {
        id: `p_${Date.now()}`,
        author: currentUser.username || currentUser.email,
        text: `I completed ${tickCount} item${tickCount>1?'s':''} today! ✅`,
        createdAt: Date.now()
      };
      const recent = cleanupOldPosts();
      const updated = [newPost].concat(recent);
      savePosts(updated);
      localStorage.setItem(postsForUserTodayKey, today);
      setPosts(updated);
      return true;
    }
    return false;
  };

  useEffect(() => {
    // Seed demo posts once
    if (!localStorage.getItem('sample_seeded')) {
      const sample = [
        { id: 's1', author: 'Alex', text: 'Finished 3 tasks today! Feeling productive.', createdAt: Date.now() - 2 * 60 * 60 * 1000 },
        { id: 's2', author: 'Priya', text: "Completed my weekly goal — pushed a PR.", createdAt: Date.now() - 3 * 60 * 60 * 1000 },
      ];
      const existing = loadPosts();
      savePosts(existing.concat(sample));
      localStorage.setItem('sample_seeded', '1');
      addToast({ title: 'Welcome', message: 'Demo posts seeded', type: 'info' });
    }

    // Cleanup expired posts and try generate once on load
    const recent = cleanupOldPosts();
    setPosts(recent);
    generateDailyPostIfNeeded();

    // Scheduler: run at next local 23:59 and then every 24h while tab is open
    let timer = null;
    const scheduleNext = () => {
      const now = new Date();
      const next = new Date(now);
      next.setHours(23,59,0,0);
      if (next <= now) next.setDate(next.getDate() + 1);
      const delay = next.getTime() - now.getTime();
      timer = setTimeout(()=>{
        // At scheduled time: cleanup and generate
        cleanupOldPosts();
        generateDailyPostIfNeeded();
        // Reschedule for next day
        timer = setInterval(()=>{ cleanupOldPosts(); generateDailyPostIfNeeded(); }, 24 * 60 * 60 * 1000);
      }, delay);
    };
    scheduleNext();

    return ()=>{ if (timer) { clearTimeout(timer); clearInterval(timer); } };
  }, [currentUser]);

  // Manual cleanup button for testing
  const { addToast } = useToast();
  const handleCleanup = () => { const updated = cleanupOldPosts(); setPosts(updated); addToast({ title: 'Cleanup', message: 'Removed expired posts', type: 'info' }); };

  return (
    <div className="p-4 min-h-screen">
      <div className="card-container mt-6">
        <h1 className="text-2xl font-bold mb-4">Posts</h1>
        <div className="feature-grid">
          {posts.length === 0 && <div className="text-sm">No posts yet.</div>}
          {posts.map(p => (
            <div key={p.id} className="post-card">
              <div className="card-content">
                <div className="feature-icon"><FiUser /></div>
                <div className="text-block">
                  <h4>{p.author}</h4>
                  <p>{p.text}</p>
                </div>
                <div className="meta">{new Date(p.createdAt).toLocaleString()}</div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 flex gap-3">
          <button className="btn-outline" onClick={handleCleanup}>Cleanup old posts</button>
        </div>
      </div>
    </div>
  );
}

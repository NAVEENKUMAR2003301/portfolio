import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../lib/api';

const EMPTY = {
  title: '',
  description: '',
  tech: '',
  liveUrl: '',
  githubUrl: '',
  featured: false,
  order: 0,
};

export default function Admin() {
  const [checking, setChecking] = useState(true);
  const [me, setMe] = useState(null);
  const [projects, setProjects] = useState([]);
  const [form, setForm] = useState(EMPTY);
  const [msg, setMsg] = useState('');
  const navigate = useNavigate();

  // Guard: verify session on mount
  useEffect(() => {
    (async () => {
      try {
        const user = await api.me();
        setMe(user);
        setProjects(await api.getProjects());
      } catch {
        navigate('/login');
      } finally {
        setChecking(false);
      }
    })();
  }, [navigate]);

  const refresh = async () => {
    try {
      setProjects(await api.getProjects());
    } catch (e) { setMsg(e.message); }
  };

  const submit = async (e) => {
    e.preventDefault();
    setMsg('');
    try {
      const payload = {
        ...form,
        tech: form.tech.split(',').map((s) => s.trim()).filter(Boolean),
        order: Number(form.order) || 0,
      };
      await api.createProject(payload);
      setForm(EMPTY);
      await refresh();
      setMsg('Project added ✅');
    } catch (e) { setMsg(e.message); }
  };

  const remove = async (id) => {
    if (!confirm('Delete this project?')) return;
    try {
      await api.deleteProject(id);
      await refresh();
      setMsg('Deleted');
    } catch (e) { setMsg(e.message); }
  };

  const logout = async () => {
    try { await api.logout(); } catch {}
    navigate('/login');
  };

  if (checking) return <p className="p-6 text-sm">Checking session…</p>;

  return (
    <main className="mx-auto max-w-3xl p-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Admin Panel</h1>
          <p className="text-xs text-[var(--color-muted)]">Signed in as {me?.email}</p>
        </div>
        <button onClick={logout} className="rounded-lg border border-[var(--color-border)] px-3 py-1.5 text-sm">
          Logout
        </button>
      </div>

      {msg && <p className="mt-3 text-sm text-[var(--color-accent)]">{msg}</p>}

      <form onSubmit={submit} className="mt-6 space-y-3">
        <input
          required
          placeholder="Title"
          className="w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-2 text-sm"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
        />
        <textarea
          required
          placeholder="Description"
          rows={3}
          className="w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-2 text-sm"
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
        />
        <input
          placeholder="Tech (comma separated)"
          className="w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-2 text-sm"
          value={form.tech}
          onChange={(e) => setForm({ ...form, tech: e.target.value })}
        />
        <input
          placeholder="Live URL"
          className="w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-2 text-sm"
          value={form.liveUrl}
          onChange={(e) => setForm({ ...form, liveUrl: e.target.value })}
        />
        <input
          placeholder="GitHub URL"
          className="w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-2 text-sm"
          value={form.githubUrl}
          onChange={(e) => setForm({ ...form, githubUrl: e.target.value })}
        />
        <label className="flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            checked={form.featured}
            onChange={(e) => setForm({ ...form, featured: e.target.checked })}
          />
          Featured
        </label>
        <button type="submit" className="rounded-lg bg-[var(--color-accent)] px-4 py-2 text-sm text-white">
          Add Project
        </button>
      </form>

      <ul className="mt-8 space-y-2">
        {projects.map((p) => (
          <li
            key={p._id}
            className="flex items-center justify-between rounded-lg border border-[var(--color-border)] p-3 text-sm"
          >
            <span>{p.title}</span>
            <button onClick={() => remove(p._id)} className="text-red-500">
              Delete
            </button>
          </li>
        ))}
      </ul>
    </main>
  );
}
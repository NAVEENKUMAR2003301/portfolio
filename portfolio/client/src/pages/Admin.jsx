import { useEffect, useState } from 'react';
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
  const [token, setToken] = useState(localStorage.getItem('adminToken') || '');
  const [projects, setProjects] = useState([]);
  const [form, setForm] = useState(EMPTY);
  const [msg, setMsg] = useState('');

  const load = async () => {
    try {
      setProjects(await api.getProjects());
    } catch (e) { setMsg(e.message); }
  };

  useEffect(() => { load(); }, []);

  const saveToken = () => {
    localStorage.setItem('adminToken', token);
    setMsg('Token saved');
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
      await api.createProject(payload, token);
      setForm(EMPTY);
      await load();
      setMsg('Project added ✅');
    } catch (e) { setMsg(e.message); }
  };

  const remove = async (id) => {
    if (!confirm('Delete this project?')) return;
    try {
      await api.deleteProject(id, token);
      await load();
      setMsg('Deleted');
    } catch (e) { setMsg(e.message); }
  };

  return (
    <main className="mx-auto max-w-3xl p-6">
      <h1 className="text-2xl font-bold">Admin Panel</h1>

      <div className="mt-4 flex gap-2">
        <input
          className="flex-1 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-2 text-sm"
          placeholder="Admin token"
          value={token}
          onChange={(e) => setToken(e.target.value)}
        />
        <button onClick={saveToken} className="rounded-lg bg-[var(--color-accent)] px-4 py-2 text-sm text-white">
          Save
        </button>
      </div>

      {msg && <p className="mt-2 text-sm text-[var(--color-accent)]">{msg}</p>}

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
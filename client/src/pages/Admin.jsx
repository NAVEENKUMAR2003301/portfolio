import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api, getToken } from '../lib/api';
import { withHttps } from '../lib/url';

const EMPTY = { title: '', description: '', tech: '', liveUrl: '', githubUrl: '', image: '', featured: false, order: 0 };
const PROFILE_FIELDS = [
  ['name', 'Name'], ['role', 'Role'], ['tagline', 'Tagline'], ['location', 'Location'],
  ['email', 'Email'], ['careerStartDate', 'Career start date', 'date'],
  ['github', 'GitHub link'], ['linkedin', 'LinkedIn link'],
];

// Shrinks a screenshot in the browser so it can be saved with the project
async function shrink(file) {
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, 900 / bitmap.width);
  const canvas = document.createElement('canvas');
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  canvas.getContext('2d').drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  return canvas.toDataURL('image/jpeg', 0.75);
}

function Field({ label, value, onChange, type = 'text', rows, ...rest }) {
  const Tag = rows ? 'textarea' : 'input';
  return (
    <label className="block text-sm">
      <span className="muted">{label}</span>
      <Tag className="input" type={rows ? undefined : type} rows={rows} value={value}
        onChange={(e) => onChange(e.target.value)} {...rest} />
    </label>
  );
}

export default function Admin() {
  const [me, setMe] = useState(null);
  const [tab, setTab] = useState('projects');
  const [projects, setProjects] = useState([]);
  const [profile, setProfile] = useState({});
  const [form, setForm] = useState(EMPTY);
  const [editing, setEditing] = useState(null);
  const [search, setSearch] = useState('');
  const [msg, setMsg] = useState('');
  const [busy, setBusy] = useState(false);
  const formRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    (async () => {
      try {
        setMe(await api.me());
      } catch {
        navigate('/login');
        return;
      }
      try {
        setProjects(await api.getProjects());
        const p = await api.getProfile().catch(() => ({}));
        setProfile({
          ...p,
          github: p.socials?.github || '',
          linkedin: p.socials?.linkedin || '',
          careerStartDate: p.careerStartDate?.slice(0, 10) || '',
        });
      } catch (e) {
        setMsg(e.message);
      }
    })();
  }, [navigate]);

  // Runs a save/delete, reloads the list and reports the result
  const run = async (task, done) => {
    setBusy(true);
    setMsg('');
    try {
      await task();
      setProjects(await api.getProjects());
      setMsg(done);
      return true;
    } catch (e) {
      if (!getToken()) navigate('/login');
      setMsg(e.message);
      return false;
    } finally {
      setBusy(false);
    }
  };

  const set = (key) => (value) => setForm((f) => ({ ...f, [key]: value }));
  const resetForm = () => { setForm(EMPTY); setEditing(null); };

  const startEdit = (p) => {
    setEditing(p._id);
    setForm({ ...EMPTY, ...p, tech: (p.tech || []).join(', ') });
    setMsg('');
    formRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const save = async (e) => {
    e.preventDefault();
    const payload = {
      title: form.title, description: form.description, image: form.image, featured: form.featured,
      tech: form.tech.split(',').map((s) => s.trim()).filter(Boolean),
      liveUrl: withHttps(form.liveUrl.trim()),
      githubUrl: withHttps(form.githubUrl.trim()),
      order: Number(form.order) || 0,
    };
    const ok = await run(
      () => (editing ? api.updateProject(editing, payload) : api.createProject(payload)),
      editing ? 'Project updated ✅' : 'Project added ✅'
    );
    if (ok) resetForm();
  };

  const remove = async (p) => {
    if (!window.confirm(`Delete "${p.title}"?`)) return;
    const ok = await run(() => api.deleteProject(p._id), 'Project deleted');
    if (ok && editing === p._id) resetForm();
  };

  const saveProfile = (e) => {
    e.preventDefault();
    const { name, role, tagline, location, email, bio, careerStartDate, github, linkedin } = profile;
    run(() => api.updateProfile({
      name, role, tagline, location, email, bio,
      careerStartDate: careerStartDate || null,
      socials: { ...profile.socials, github: withHttps(github), linkedin: withHttps(linkedin) },
    }), 'Profile saved ✅');
  };

  const pickImage = async (e) => {
    const file = e.target.files[0];
    e.target.value = '';
    if (!file) return;
    try { set('image')(await shrink(file)); } catch { setMsg('Could not read that image'); }
  };

  const logout = async () => { await api.logout(); navigate('/login'); };

  if (!me) return <p className="p-6 text-sm">Checking session…</p>;

  const shown = projects.filter((p) => p.title.toLowerCase().includes(search.toLowerCase()));

  return (
    <main className="mx-auto max-w-3xl p-4 pb-24">
      <div className="flex items-center justify-between gap-3">
        <div className="min-w-0">
          <h1 className="text-2xl font-bold">Admin Panel</h1>
          <p className="muted truncate text-xs">{me.email}</p>
        </div>
        <button onClick={logout} className="btn">Logout</button>
      </div>

      <div className="mt-4 flex gap-2">
        {['projects', 'profile'].map((t) => (
          <button key={t} onClick={() => setTab(t)} className={`btn capitalize ${tab === t ? 'primary' : ''}`}>{t}</button>
        ))}
      </div>

      {msg && <p role="status" className="toast">{msg}</p>}

      {tab === 'projects' ? (
        <>
          <form ref={formRef} onSubmit={save} className="card mt-4 space-y-3 p-4">
            <h2>{editing ? 'Edit project' : 'Add project'}</h2>
            <Field label="Title" value={form.title} onChange={set('title')} required />
            <Field label="Description" value={form.description} onChange={set('description')} rows={3} required />
            <Field label="Tech (comma separated)" value={form.tech} onChange={set('tech')} />
            <Field label="Live link" value={form.liveUrl} onChange={set('liveUrl')} />
            <Field label="GitHub link" value={form.githubUrl} onChange={set('githubUrl')} />
            <Field label="Order (small number shows first)" type="number" value={form.order} onChange={set('order')} />
            <label className="block text-sm">
              <span className="muted">Screenshot</span>
              <input type="file" accept="image/*" onChange={pickImage} className="input" />
            </label>
            {form.image && (
              <div>
                <img src={form.image} alt="Screenshot preview" className="max-h-40 rounded-lg" />
                <button type="button" onClick={() => set('image')('')} className="mt-1 text-sm text-red-500">Remove image</button>
              </div>
            )}
            <label className="flex items-center gap-2 text-sm">
              <input type="checkbox" checked={form.featured} onChange={(e) => set('featured')(e.target.checked)} />
              Featured
            </label>
            <div className="flex gap-2">
              <button disabled={busy} className="btn primary">{busy ? 'Saving…' : editing ? 'Update' : 'Add project'}</button>
              {editing && <button type="button" onClick={resetForm} className="btn">Cancel</button>}
            </div>
          </form>

          <input className="input mt-6" placeholder="Search projects" aria-label="Search projects"
            value={search} onChange={(e) => setSearch(e.target.value)} />
          <ul className="mt-3 space-y-2">
            {shown.map((p) => (
              <li key={p._id} className="card flex items-center justify-between gap-2 p-3 text-sm">
                <span className="min-w-0 truncate">{p.featured && '⭐ '}{p.title}</span>
                <span className="flex shrink-0 gap-2">
                  <button onClick={() => startEdit(p)} className="btn">Edit</button>
                  <button onClick={() => remove(p)} disabled={busy} className="btn text-red-500">Delete</button>
                </span>
              </li>
            ))}
            {!shown.length && <li className="muted text-sm">No projects found.</li>}
          </ul>
        </>
      ) : (
        <form onSubmit={saveProfile} className="card mt-4 space-y-3 p-4">
          <h2>Your details</h2>
          {PROFILE_FIELDS.map(([key, label, type]) => (
            <Field key={key} label={label} type={type} value={profile[key] || ''}
              onChange={(v) => setProfile((p) => ({ ...p, [key]: v }))} />
          ))}
          <Field label="About you" rows={4} value={profile.bio || ''} onChange={(v) => setProfile((p) => ({ ...p, bio: v }))} />
          <button disabled={busy} className="btn primary">{busy ? 'Saving…' : 'Save profile'}</button>
        </form>
      )}
    </main>
  );
}

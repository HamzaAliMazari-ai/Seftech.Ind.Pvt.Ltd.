import { useEffect, useState } from 'react';
import { Pencil, Plus, Trash2, Upload } from 'lucide-react';
import { apiRequest } from '../../api/client';
import { useSite } from '../../context/SiteContext';

const EMPTY_PROJECT = {
  title: '',
  category: 'POWER',
  status: 'COMPLETED',
  client: '',
  location: '',
  country: '',
  capacity: '',
  financing: '',
  summary: '',
  scopeText: '',
  coverImage: '/images/sectors/power-solar.jpg',
  featured: false,
  displayOrder: 0,
  isPublished: true,
};

export default function AdminProjectsPage() {
  const { refreshBootstrap } = useSite();
  const [projects, setProjects] = useState([]);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(EMPTY_PROJECT);
  const [uploadFile, setUploadFile] = useState(null);
  const [caption, setCaption] = useState('');
  const [msg, setMsg] = useState('');

  const load = () => {
    apiRequest('/api/admin/projects', { auth: true })
      .then((res) => {
        setProjects(res.projects || []);
        if (editing) {
          const refreshed = (res.projects || []).find((p) => p.id === editing.id);
          if (refreshed) setEditing(refreshed);
        }
      })
      .catch((err) => setMsg(err.message));
  };

  useEffect(load, []);

  const startEdit = (proj) => {
    setEditing(proj);
    setForm({
      ...proj,
      capacity: proj.capacity || '',
      financing: proj.financing || '',
      coverImage: proj.coverImage || '',
      scopeText: Array.isArray(proj.scope) ? proj.scope.join('\n') : '',
    });
    setMsg('');
  };

  const reset = () => {
    setEditing(null);
    setForm(EMPTY_PROJECT);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMsg('');
    const payload = {
      title: form.title,
      category: form.category,
      status: form.status,
      client: form.client,
      location: form.location,
      country: form.country,
      capacity: form.capacity || null,
      financing: form.financing || null,
      summary: form.summary,
      scope: form.scopeText
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean),
      coverImage: form.coverImage || null,
      featured: Boolean(form.featured),
      displayOrder: Number(form.displayOrder) || 0,
      isPublished: Boolean(form.isPublished),
    };

    try {
      if (editing) {
        await apiRequest(`/api/admin/projects/${editing.id}`, {
          method: 'PUT',
          auth: true,
          body: payload,
        });
        setMsg('Project updated.');
      } else {
        await apiRequest('/api/admin/projects', {
          method: 'POST',
          auth: true,
          body: payload,
        });
        setMsg('Project created.');
        reset();
      }
      load();
      await refreshBootstrap();
    } catch (err) {
      setMsg(err.message);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this project and its images?')) return;
    try {
      await apiRequest(`/api/admin/projects/${id}`, { method: 'DELETE', auth: true });
      if (editing?.id === id) reset();
      load();
      await refreshBootstrap();
    } catch (err) {
      setMsg(err.message);
    }
  };

  const handleUploadImage = async (e) => {
    e.preventDefault();
    if (!editing || !uploadFile) return;
    const fd = new FormData();
    fd.append('image', uploadFile);
    fd.append('caption', caption);
    try {
      await apiRequest(`/api/admin/projects/${editing.id}/images`, {
        method: 'POST',
        auth: true,
        isFormData: true,
        body: fd,
      });
      setUploadFile(null);
      setCaption('');
      setMsg('Project photograph uploaded.');
      load();
      await refreshBootstrap();
    } catch (err) {
      setMsg(err.message);
    }
  };

  const handleDeleteImage = async (imageId) => {
    try {
      await apiRequest(`/api/admin/project-images/${imageId}`, {
        method: 'DELETE',
        auth: true,
      });
      load();
      await refreshBootstrap();
    } catch (err) {
      setMsg(err.message);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      {/* Left Form */}
      <div className="lg:col-span-5 space-y-6">
        <form
          onSubmit={handleSubmit}
          className="bg-white border border-slate-200 p-5 rounded-sm space-y-3"
        >
          <div className="flex items-center justify-between pb-2 border-b border-slate-100">
            <h2 className="font-heading text-base font-bold text-navy-900">
              {editing ? 'Edit Project' : 'Add Project'}
            </h2>
            {editing && (
              <button type="button" onClick={reset} className="text-xs text-teal-700 hover:underline">
                + New Project
              </button>
            )}
          </div>

          {msg && <div className="p-2.5 text-xs bg-teal-50 text-teal-800 rounded-sm">{msg}</div>}

          <input
            type="text"
            required
            placeholder="Project Title"
            value={form.title}
            onChange={(e) => setForm({ ...form, title: e.target.value })}
            className="w-full px-3 py-2 text-sm border border-slate-300 rounded-sm"
          />

          <div className="grid grid-cols-2 gap-3">
            <select
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
              className="px-3 py-2 text-sm border border-slate-300 rounded-sm bg-white"
            >
              <option value="POWER">Power &amp; Solar</option>
              <option value="INDUSTRIAL_PLANT">Industrial &amp; Sugar</option>
              <option value="INFRASTRUCTURE">Infrastructure &amp; Rail</option>
              <option value="AGRICULTURE">Agriculture</option>
              <option value="CHEMICALS_MINING">Chemicals &amp; Mining</option>
            </select>
            <select
              value={form.status}
              onChange={(e) => setForm({ ...form, status: e.target.value })}
              className="px-3 py-2 text-sm border border-slate-300 rounded-sm bg-white"
            >
              <option value="COMPLETED">Completed</option>
              <option value="ONGOING">Ongoing</option>
              <option value="INVESTMENT">Investment</option>
            </select>
          </div>

          <input
            type="text"
            required
            placeholder="Client / Authority"
            value={form.client}
            onChange={(e) => setForm({ ...form, client: e.target.value })}
            className="w-full px-3 py-2 text-sm border border-slate-300 rounded-sm"
          />

          <div className="grid grid-cols-2 gap-3">
            <input
              type="text"
              required
              placeholder="Location (City/Region)"
              value={form.location}
              onChange={(e) => setForm({ ...form, location: e.target.value })}
              className="w-full px-3 py-2 text-sm border border-slate-300 rounded-sm"
            />
            <input
              type="text"
              required
              placeholder="Country"
              value={form.country}
              onChange={(e) => setForm({ ...form, country: e.target.value })}
              className="w-full px-3 py-2 text-sm border border-slate-300 rounded-sm"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <input
              type="text"
              placeholder="Capacity (e.g. 1250 TCD)"
              value={form.capacity}
              onChange={(e) => setForm({ ...form, capacity: e.target.value })}
              className="w-full px-3 py-2 text-sm border border-slate-300 rounded-sm"
            />
            <input
              type="text"
              placeholder="Financing / Protocol"
              value={form.financing}
              onChange={(e) => setForm({ ...form, financing: e.target.value })}
              className="w-full px-3 py-2 text-sm border border-slate-300 rounded-sm"
            />
          </div>

          <input
            type="text"
            placeholder="Cover Image URL"
            value={form.coverImage}
            onChange={(e) => setForm({ ...form, coverImage: e.target.value })}
            className="w-full px-3 py-2 text-sm border border-slate-300 rounded-sm"
          />

          <textarea
            rows={2}
            required
            placeholder="Project Summary"
            value={form.summary}
            onChange={(e) => setForm({ ...form, summary: e.target.value })}
            className="w-full px-3 py-2 text-sm border border-slate-300 rounded-sm"
          />

          <textarea
            rows={3}
            placeholder="Scope of Work items (one per line)"
            value={form.scopeText}
            onChange={(e) => setForm({ ...form, scopeText: e.target.value })}
            className="w-full px-3 py-2 text-sm border border-slate-300 rounded-sm"
          />

          <div className="flex items-center justify-between text-xs">
            <label className="inline-flex items-center gap-1.5">
              <input
                type="checkbox"
                checked={form.featured}
                onChange={(e) => setForm({ ...form, featured: e.target.checked })}
              />
              <span>Featured on Home</span>
            </label>
            <label className="inline-flex items-center gap-1.5">
              <input
                type="checkbox"
                checked={form.isPublished}
                onChange={(e) => setForm({ ...form, isPublished: e.target.checked })}
              />
              <span>Published</span>
            </label>
          </div>

          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-2 py-2.5 bg-teal-600 hover:bg-teal-700 text-white text-sm font-semibold rounded-sm"
          >
            <Plus className="h-4 w-4" />
            <span>{editing ? 'Save Changes' : 'Create Project'}</span>
          </button>
        </form>

        {/* Image Manager for Selected Project */}
        {editing && (
          <div className="bg-white border border-slate-200 p-5 rounded-sm space-y-4">
            <h3 className="font-heading text-sm font-bold text-navy-900">
              Project Photographs ({editing.images?.length || 0})
            </h3>
            <form onSubmit={handleUploadImage} className="space-y-2.5">
              <input
                type="file"
                accept="image/*"
                onChange={(e) => setUploadFile(e.target.files?.[0] || null)}
                className="w-full text-xs"
              />
              <input
                type="text"
                placeholder="Photo caption"
                value={caption}
                onChange={(e) => setCaption(e.target.value)}
                className="w-full px-3 py-1.5 text-xs border border-slate-300 rounded-sm"
              />
              <button
                type="submit"
                disabled={!uploadFile}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-navy-900 hover:bg-navy-800 disabled:opacity-50 text-white text-xs font-semibold rounded-sm"
              >
                <Upload className="h-3.5 w-3.5" />
                <span>Upload Photograph</span>
              </button>
            </form>

            <div className="grid grid-cols-2 gap-2.5">
              {(editing.images || []).map((img) => (
                <div key={img.id} className="relative border border-slate-200 rounded-sm overflow-hidden">
                  <img src={img.imageUrl} alt={img.caption || ''} className="w-full h-24 object-cover" />
                  <button
                    type="button"
                    onClick={() => handleDeleteImage(img.id)}
                    className="absolute top-1 right-1 p-1 bg-red-600 text-white rounded-sm"
                    aria-label="Remove image"
                  >
                    <Trash2 className="h-3 w-3" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Right Project List */}
      <div className="lg:col-span-7 bg-white border border-slate-200 rounded-sm overflow-hidden">
        <div className="px-5 py-3.5 border-b border-slate-200 font-heading text-sm font-bold text-navy-900">
          Projects ({projects.length})
        </div>
        <div className="divide-y divide-slate-100">
          {projects.map((p) => (
            <div key={p.id} className="p-4 flex items-start justify-between gap-4">
              <div>
                <p className="font-semibold text-sm text-navy-900">{p.title}</p>
                <p className="text-xs text-slate-500 mt-0.5">
                  {p.category} • {p.status} • {p.country}
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => startEdit(p)}
                  className="p-1.5 text-navy-700 hover:bg-slate-100 rounded-sm"
                  aria-label="Edit project"
                >
                  <Pencil className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(p.id)}
                  className="p-1.5 text-red-600 hover:bg-red-50 rounded-sm"
                  aria-label="Delete project"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

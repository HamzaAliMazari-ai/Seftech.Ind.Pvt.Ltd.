import { useEffect, useState } from 'react';
import { Pencil, Plus, Trash2 } from 'lucide-react';
import { apiRequest } from '../../api/client';
import { useSite } from '../../context/SiteContext';

const EMPTY_FORM = {
  title: '',
  shortTitle: '',
  category: 'EPC',
  summary: '',
  description: '',
  highlightsText: '',
  iconName: 'Wrench',
  imageUrl: '/images/sectors/industrial-sugar.jpg',
  displayOrder: 0,
  isPublished: true,
};

export default function AdminServicesPage() {
  const { refreshBootstrap } = useSite();
  const [services, setServices] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [msg, setMsg] = useState('');

  const load = () => {
    apiRequest('/api/admin/services', { auth: true })
      .then((res) => setServices(res.services || []))
      .catch((err) => setMsg(err.message));
  };

  useEffect(load, []);

  const startEdit = (svc) => {
    setEditingId(svc.id);
    setForm({
      ...svc,
      shortTitle: svc.shortTitle || '',
      imageUrl: svc.imageUrl || '',
      highlightsText: Array.isArray(svc.highlights) ? svc.highlights.join('\n') : '',
    });
    setMsg('');
  };

  const resetForm = () => {
    setEditingId(null);
    setForm(EMPTY_FORM);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMsg('');
    const payload = {
      title: form.title,
      shortTitle: form.shortTitle || null,
      category: form.category,
      summary: form.summary,
      description: form.description,
      highlights: form.highlightsText
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean),
      iconName: form.iconName,
      imageUrl: form.imageUrl || null,
      displayOrder: Number(form.displayOrder) || 0,
      isPublished: Boolean(form.isPublished),
    };

    try {
      if (editingId) {
        await apiRequest(`/api/admin/services/${editingId}`, {
          method: 'PUT',
          auth: true,
          body: payload,
        });
        setMsg('Service updated.');
      } else {
        await apiRequest('/api/admin/services', {
          method: 'POST',
          auth: true,
          body: payload,
        });
        setMsg('Service created.');
      }
      resetForm();
      load();
      await refreshBootstrap();
    } catch (err) {
      setMsg(err.message);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this service?')) return;
    try {
      await apiRequest(`/api/admin/services/${id}`, { method: 'DELETE', auth: true });
      if (editingId === id) resetForm();
      load();
      await refreshBootstrap();
    } catch (err) {
      setMsg(err.message);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
      <form
        onSubmit={handleSubmit}
        className="lg:col-span-5 bg-white border border-slate-200 p-5 rounded-sm space-y-3.5"
      >
        <div className="flex items-center justify-between pb-2 border-b border-slate-100">
          <h2 className="font-heading text-base font-bold text-navy-900">
            {editingId ? 'Edit Service' : 'Add New Service'}
          </h2>
          {editingId && (
            <button type="button" onClick={resetForm} className="text-xs text-teal-700 hover:underline">
              + New
            </button>
          )}
        </div>

        {msg && <div className="p-2.5 text-xs bg-teal-50 text-teal-800 rounded-sm">{msg}</div>}

        <input
          type="text"
          required
          placeholder="Service Title"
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
            <option value="EPC">EPC</option>
            <option value="POWER">POWER</option>
            <option value="INDUSTRIAL_PLANT">INDUSTRIAL_PLANT</option>
            <option value="INFRASTRUCTURE">INFRASTRUCTURE</option>
            <option value="AGRICULTURE">AGRICULTURE</option>
            <option value="CHEMICALS_MINING">CHEMICALS_MINING</option>
          </select>
          <select
            value={form.iconName}
            onChange={(e) => setForm({ ...form, iconName: e.target.value })}
            className="px-3 py-2 text-sm border border-slate-300 rounded-sm bg-white"
          >
            <option value="Compass">Compass</option>
            <option value="Zap">Zap</option>
            <option value="Factory">Factory</option>
            <option value="Building2">Building2</option>
            <option value="Sprout">Sprout</option>
            <option value="FlaskConical">FlaskConical</option>
            <option value="Wrench">Wrench</option>
          </select>
        </div>

        <input
          type="text"
          placeholder="Image URL (e.g. /images/sectors/power-solar.jpg)"
          value={form.imageUrl}
          onChange={(e) => setForm({ ...form, imageUrl: e.target.value })}
          className="w-full px-3 py-2 text-sm border border-slate-300 rounded-sm"
        />

        <textarea
          rows={2}
          required
          placeholder="Short Summary"
          value={form.summary}
          onChange={(e) => setForm({ ...form, summary: e.target.value })}
          className="w-full px-3 py-2 text-sm border border-slate-300 rounded-sm"
        />

        <textarea
          rows={3}
          required
          placeholder="Detailed Description"
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
          className="w-full px-3 py-2 text-sm border border-slate-300 rounded-sm"
        />

        <textarea
          rows={3}
          placeholder="Key Deliverables (one per line)"
          value={form.highlightsText}
          onChange={(e) => setForm({ ...form, highlightsText: e.target.value })}
          className="w-full px-3 py-2 text-sm border border-slate-300 rounded-sm"
        />

        <div className="flex items-center justify-between text-sm">
          <label className="inline-flex items-center gap-2">
            <input
              type="checkbox"
              checked={form.isPublished}
              onChange={(e) => setForm({ ...form, isPublished: e.target.checked })}
            />
            <span>Published</span>
          </label>
          <input
            type="number"
            value={form.displayOrder}
            onChange={(e) => setForm({ ...form, displayOrder: e.target.value })}
            className="w-20 px-2 py-1 border border-slate-300 rounded-sm text-xs"
            title="Display Order"
          />
        </div>

        <button
          type="submit"
          className="w-full inline-flex items-center justify-center gap-2 py-2.5 bg-teal-600 hover:bg-teal-700 text-white text-sm font-semibold rounded-sm"
        >
          <Plus className="h-4 w-4" />
          <span>{editingId ? 'Update Service' : 'Create Service'}</span>
        </button>
      </form>

      <div className="lg:col-span-7 bg-white border border-slate-200 rounded-sm overflow-hidden">
        <div className="px-5 py-3.5 border-b border-slate-200 font-heading text-sm font-bold text-navy-900">
          Services ({services.length})
        </div>
        <div className="divide-y divide-slate-100">
          {services.map((svc) => (
            <div key={svc.id} className="p-4 flex items-start justify-between gap-4">
              <div>
                <p className="font-semibold text-sm text-navy-900">{svc.title}</p>
                <p className="text-xs text-slate-500 mt-0.5">{svc.category}</p>
                <p className="text-xs text-slate-600 mt-1 line-clamp-2">{svc.summary}</p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => startEdit(svc)}
                  className="p-1.5 text-navy-700 hover:bg-slate-100 rounded-sm"
                  aria-label="Edit service"
                >
                  <Pencil className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(svc.id)}
                  className="p-1.5 text-red-600 hover:bg-red-50 rounded-sm"
                  aria-label="Delete service"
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

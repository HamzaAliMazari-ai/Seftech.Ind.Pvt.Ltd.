import { useEffect, useState } from 'react';
import { Save } from 'lucide-react';
import { apiRequest } from '../../api/client';

export default function AdminPagesPage() {
  const [pages, setPages] = useState([]);
  const [selectedSlug, setSelectedSlug] = useState('home');
  const [form, setForm] = useState(null);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState('');

  useEffect(() => {
    apiRequest('/api/admin/pages', { auth: true })
      .then((res) => {
        setPages(res.pages || []);
        const first = res.pages?.find((p) => p.slug === 'home') || res.pages?.[0];
        if (first) {
          setSelectedSlug(first.slug);
          setForm({ ...first, sectionsJson: JSON.stringify(first.sections || {}, null, 2) });
        }
      })
      .catch((err) => setMsg(err.message));
  }, []);

  const handleSelect = (slug) => {
    setSelectedSlug(slug);
    setMsg('');
    const found = pages.find((p) => p.slug === slug);
    if (found) {
      setForm({ ...found, sectionsJson: JSON.stringify(found.sections || {}, null, 2) });
    }
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMsg('');
    try {
      const parsedSections = JSON.parse(form.sectionsJson || '{}');
      const res = await apiRequest(`/api/admin/pages/${selectedSlug}`, {
        method: 'PUT',
        auth: true,
        body: {
          title: form.title,
          subtitle: form.subtitle,
          heroTitle: form.heroTitle,
          heroSubtitle: form.heroSubtitle,
          heroImage: form.heroImage,
          metaTitle: form.metaTitle,
          metaDescription: form.metaDescription,
          sections: parsedSections,
        },
      });
      setPages((prev) => prev.map((p) => (p.slug === selectedSlug ? res.page : p)));
      setMsg('Page content saved successfully.');
    } catch (err) {
      setMsg(err.message || 'Failed to save page.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-2">
        {pages.map((p) => (
          <button
            key={p.slug}
            type="button"
            onClick={() => handleSelect(p.slug)}
            className={`px-4 py-2 text-xs font-semibold uppercase tracking-wider rounded-sm border ${
              selectedSlug === p.slug
                ? 'bg-navy-900 text-white border-navy-900'
                : 'bg-white text-slate-700 border-slate-300'
            }`}
          >
            {p.title}
          </button>
        ))}
      </div>

      {msg && (
        <div className="p-3 bg-teal-50 border border-teal-200 text-teal-800 text-sm rounded-sm">
          {msg}
        </div>
      )}

      {form && (
        <form
          onSubmit={handleSave}
          className="bg-white border border-slate-200 p-6 rounded-sm space-y-4"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold uppercase text-navy-800 mb-1">
                Page Title
              </label>
              <input
                type="text"
                value={form.title || ''}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase text-navy-800 mb-1">
                Hero Image Path
              </label>
              <input
                type="text"
                value={form.heroImage || ''}
                onChange={(e) => setForm({ ...form, heroImage: e.target.value })}
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase text-navy-800 mb-1">
              Hero Headline
            </label>
            <input
              type="text"
              value={form.heroTitle || ''}
              onChange={(e) => setForm({ ...form, heroTitle: e.target.value })}
              className="w-full px-3 py-2 text-sm border border-slate-300 rounded-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase text-navy-800 mb-1">
              Hero Subtitle
            </label>
            <textarea
              rows={2}
              value={form.heroSubtitle || ''}
              onChange={(e) => setForm({ ...form, heroSubtitle: e.target.value })}
              className="w-full px-3 py-2 text-sm border border-slate-300 rounded-sm"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold uppercase text-navy-800 mb-1">
                SEO Meta Title
              </label>
              <input
                type="text"
                value={form.metaTitle || ''}
                onChange={(e) => setForm({ ...form, metaTitle: e.target.value })}
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase text-navy-800 mb-1">
                SEO Meta Description
              </label>
              <input
                type="text"
                value={form.metaDescription || ''}
                onChange={(e) => setForm({ ...form, metaDescription: e.target.value })}
                className="w-full px-3 py-2 text-sm border border-slate-300 rounded-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase text-navy-800 mb-1">
              Structured Page Content (JSON)
            </label>
            <textarea
              rows={8}
              value={form.sectionsJson}
              onChange={(e) => setForm({ ...form, sectionsJson: e.target.value })}
              className="w-full px-3 py-2 text-xs font-mono border border-slate-300 rounded-sm"
            />
          </div>

          <button
            type="submit"
            disabled={saving}
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-teal-600 hover:bg-teal-700 text-white text-sm font-semibold rounded-sm"
          >
            <Save className="h-4 w-4" />
            <span>{saving ? 'Saving...' : 'Save Page'}</span>
          </button>
        </form>
      )}
    </div>
  );
}

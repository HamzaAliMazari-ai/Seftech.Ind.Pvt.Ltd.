import { useEffect, useState } from 'react';
import { Save } from 'lucide-react';
import { apiRequest } from '../../api/client';
import { useSite } from '../../context/SiteContext';

export default function AdminSettingsPage() {
  const { refreshBootstrap } = useSite();
  const [form, setForm] = useState(null);
  const [saving, setSaving] = useState(false);
  const [msg, setMsg] = useState('');

  useEffect(() => {
    apiRequest('/api/admin/settings', { auth: true })
      .then((res) => setForm(res.settings))
      .catch((err) => setMsg(err.message));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMsg('');
    try {
      const res = await apiRequest('/api/admin/settings', {
        method: 'PUT',
        auth: true,
        body: form,
      });
      setForm(res.settings);
      await refreshBootstrap();
      setMsg('Website settings updated.');
    } catch (err) {
      setMsg(err.message);
    } finally {
      setSaving(false);
    }
  };

  if (!form) {
    return <p className="text-sm text-slate-500">{msg || 'Loading settings...'}</p>;
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-3xl bg-white border border-slate-200 p-6 rounded-sm space-y-4"
    >
      <h2 className="font-heading text-lg font-bold text-navy-900">
        Corporate &amp; Website Settings
      </h2>
      {msg && (
        <div className="p-3 bg-teal-50 border border-teal-200 text-teal-800 text-sm rounded-sm">
          {msg}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold uppercase text-navy-800 mb-1">
            Company Name
          </label>
          <input
            type="text"
            required
            value={form.companyName || ''}
            onChange={(e) => setForm({ ...form, companyName: e.target.value })}
            className="w-full px-3 py-2 text-sm border border-slate-300 rounded-sm"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold uppercase text-navy-800 mb-1">
            Incorporated Year
          </label>
          <input
            type="number"
            required
            value={form.incorporatedYear || 1975}
            onChange={(e) => setForm({ ...form, incorporatedYear: e.target.value })}
            className="w-full px-3 py-2 text-sm border border-slate-300 rounded-sm"
          />
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold uppercase text-navy-800 mb-1">
          Registered Office Address (Mumbai)
        </label>
        <input
          type="text"
          required
          value={form.address || ''}
          onChange={(e) => setForm({ ...form, address: e.target.value })}
          className="w-full px-3 py-2 text-sm border border-slate-300 rounded-sm"
        />
      </div>

      <div>
        <label className="block text-xs font-semibold uppercase text-navy-800 mb-1">
          Corporate Office Address (New Delhi)
        </label>
        <input
          type="text"
          value={form.corporateAddress || ''}
          onChange={(e) => setForm({ ...form, corporateAddress: e.target.value })}
          className="w-full px-3 py-2 text-sm border border-slate-300 rounded-sm"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold uppercase text-navy-800 mb-1">
            Primary Phone
          </label>
          <input
            type="text"
            required
            value={form.phonePrimary || ''}
            onChange={(e) => setForm({ ...form, phonePrimary: e.target.value })}
            className="w-full px-3 py-2 text-sm border border-slate-300 rounded-sm"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold uppercase text-navy-800 mb-1">
            Secondary Phone
          </label>
          <input
            type="text"
            value={form.phoneSecondary || ''}
            onChange={(e) => setForm({ ...form, phoneSecondary: e.target.value })}
            className="w-full px-3 py-2 text-sm border border-slate-300 rounded-sm"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold uppercase text-navy-800 mb-1">
            Landline
          </label>
          <input
            type="text"
            value={form.landline || ''}
            onChange={(e) => setForm({ ...form, landline: e.target.value })}
            className="w-full px-3 py-2 text-sm border border-slate-300 rounded-sm"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold uppercase text-navy-800 mb-1">
            Email
          </label>
          <input
            type="email"
            required
            value={form.email || ''}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            className="w-full px-3 py-2 text-sm border border-slate-300 rounded-sm"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold uppercase text-navy-800 mb-1">
            LinkedIn URL
          </label>
          <input
            type="text"
            value={form.linkedinUrl || ''}
            onChange={(e) => setForm({ ...form, linkedinUrl: e.target.value })}
            className="w-full px-3 py-2 text-sm border border-slate-300 rounded-sm"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold uppercase text-navy-800 mb-1">
            Google Maps URL
          </label>
          <input
            type="text"
            value={form.mapsUrl || ''}
            onChange={(e) => setForm({ ...form, mapsUrl: e.target.value })}
            className="w-full px-3 py-2 text-sm border border-slate-300 rounded-sm"
          />
        </div>
      </div>

      <div>
        <label className="block text-xs font-semibold uppercase text-navy-800 mb-1">
          Footer Overview
        </label>
        <textarea
          rows={3}
          value={form.footerAbout || ''}
          onChange={(e) => setForm({ ...form, footerAbout: e.target.value })}
          className="w-full px-3 py-2 text-sm border border-slate-300 rounded-sm"
        />
      </div>

      <button
        type="submit"
        disabled={saving}
        className="inline-flex items-center gap-2 px-5 py-2.5 bg-teal-600 hover:bg-teal-700 text-white text-sm font-semibold rounded-sm"
      >
        <Save className="h-4 w-4" />
        <span>{saving ? 'Saving...' : 'Save Settings'}</span>
      </button>
    </form>
  );
}

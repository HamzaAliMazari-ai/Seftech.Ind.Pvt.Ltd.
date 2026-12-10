import { useState } from 'react';
import { CheckCircle2, Send } from 'lucide-react';
import { apiRequest } from '../api/client';

const SECTORS = [
  'Power & Renewable Energy Project',
  'Industrial & Sugar Plant Setup',
  'Infrastructure & Railway Composite Work',
  'Agricultural & Agro-Processing Project',
  'Chemicals, Petrochemicals & Tankages',
  'Heavy Fabrication / Manufacturing Supply',
  'General EPC / Turnkey Enquiry',
];

export default function EnquiryForm({ compact = false }) {
  const [form, setForm] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    sector: SECTORS[0],
    subject: '',
    message: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setSuccessMsg('');
    setErrorMsg('');

    try {
      const res = await apiRequest('/api/public/enquiries', {
        method: 'POST',
        body: form,
      });
      setSuccessMsg(
        res.message || 'Thank you for your enquiry. Our engineering team will respond shortly.'
      );
      setForm({
        name: '',
        company: '',
        email: '',
        phone: '',
        sector: SECTORS[0],
        subject: '',
        message: '',
      });
    } catch (err) {
      setErrorMsg(
        err.details?.[0]?.message ||
          err.message ||
          'Unable to submit right now. Please email Info@Seftech.In directly.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {successMsg && (
        <div className="p-4 bg-teal-50 border border-teal-200 text-teal-800 rounded-sm text-sm flex items-start gap-2.5">
          <CheckCircle2 className="h-5 w-5 text-teal-600 shrink-0 mt-0.5" />
          <span>{successMsg}</span>
        </div>
      )}
      {errorMsg && (
        <div className="p-3.5 bg-red-50 border border-red-200 text-red-700 rounded-sm text-sm">
          {errorMsg}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-navy-800 mb-1.5">
            Full Name *
          </label>
          <input
            type="text"
            name="name"
            required
            value={form.name}
            onChange={handleChange}
            placeholder="Your full name"
            className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-sm focus:outline-none focus:border-teal-600"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-navy-800 mb-1.5">
            Organization / Ministry
          </label>
          <input
            type="text"
            name="company"
            value={form.company}
            onChange={handleChange}
            placeholder="Company or department"
            className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-sm focus:outline-none focus:border-teal-600"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-navy-800 mb-1.5">
            Email Address *
          </label>
          <input
            type="email"
            name="email"
            required
            value={form.email}
            onChange={handleChange}
            placeholder="name@company.com"
            className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-sm focus:outline-none focus:border-teal-600"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-navy-800 mb-1.5">
            Phone Number *
          </label>
          <input
            type="tel"
            name="phone"
            required
            value={form.phone}
            onChange={handleChange}
            placeholder="+91-..."
            className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-sm focus:outline-none focus:border-teal-600"
          />
        </div>
      </div>

      <div className={compact ? 'grid grid-cols-1 gap-4' : 'grid grid-cols-1 sm:grid-cols-2 gap-4'}>
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wider text-navy-800 mb-1.5">
            Project Sector *
          </label>
          <select
            name="sector"
            value={form.sector}
            onChange={handleChange}
            className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-sm bg-white focus:outline-none focus:border-teal-600"
          >
            {SECTORS.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>
        {!compact && (
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-navy-800 mb-1.5">
              Subject
            </label>
            <input
              type="text"
              name="subject"
              value={form.subject}
              onChange={handleChange}
              placeholder="Tender / Turnkey EPC / Supply enquiry"
              className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-sm focus:outline-none focus:border-teal-600"
            />
          </div>
        )}
      </div>

      <div>
        <label className="block text-xs font-semibold uppercase tracking-wider text-navy-800 mb-1.5">
          Project Scope / Requirements *
        </label>
        <textarea
          name="message"
          required
          rows={compact ? 3 : 4}
          value={form.message}
          onChange={handleChange}
          placeholder="Describe project location, sector, capacity, or inquiry details..."
          className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-sm focus:outline-none focus:border-teal-600"
        />
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-teal-600 hover:bg-teal-700 disabled:opacity-60 text-white text-sm font-semibold rounded-sm transition-colors"
      >
        <Send className="h-4 w-4" />
        <span>{submitting ? 'Submitting...' : 'Submit Project Enquiry'}</span>
      </button>
    </form>
  );
}

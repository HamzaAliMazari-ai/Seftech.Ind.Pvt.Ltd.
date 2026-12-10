import { useEffect, useState } from 'react';
import { Trash2 } from 'lucide-react';
import { apiRequest } from '../../api/client';

const STATUSES = ['ALL', 'NEW', 'IN_REVIEW', 'RESPONDED', 'ARCHIVED'];

export default function AdminEnquiriesPage() {
  const [enquiries, setEnquiries] = useState([]);
  const [filter, setFilter] = useState('ALL');
  const [msg, setMsg] = useState('');

  const load = (st = filter) => {
    apiRequest(`/api/admin/enquiries?status=${st}`, { auth: true })
      .then((res) => setEnquiries(res.enquiries || []))
      .catch((err) => setMsg(err.message));
  };

  useEffect(() => {
    load(filter);
  }, [filter]);

  const handleStatusChange = async (id, status) => {
    try {
      await apiRequest(`/api/admin/enquiries/${id}`, {
        method: 'PATCH',
        auth: true,
        body: { status },
      });
      load(filter);
    } catch (err) {
      setMsg(err.message);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this enquiry?')) return;
    try {
      await apiRequest(`/api/admin/enquiries/${id}`, { method: 'DELETE', auth: true });
      load(filter);
    } catch (err) {
      setMsg(err.message);
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-2">
        {STATUSES.map((st) => (
          <button
            key={st}
            type="button"
            onClick={() => setFilter(st)}
            className={`px-3.5 py-1.5 text-xs font-semibold rounded-sm border ${
              filter === st
                ? 'bg-navy-900 text-white border-navy-900'
                : 'bg-white text-slate-700 border-slate-300'
            }`}
          >
            {st}
          </button>
        ))}
      </div>

      {msg && <div className="p-3 bg-red-50 text-red-700 text-xs rounded-sm">{msg}</div>}

      <div className="bg-white border border-slate-200 rounded-sm divide-y divide-slate-200">
        {enquiries.map((enq) => (
          <div key={enq.id} className="p-5 space-y-2">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h3 className="font-heading font-bold text-navy-900 text-sm">
                  {enq.name} {enq.company ? `— ${enq.company}` : ''}
                </h3>
                <p className="text-xs text-slate-500">
                  {enq.email} • {enq.phone} • <strong className="text-teal-700">{enq.sector}</strong>
                </p>
              </div>
              <div className="flex items-center gap-2">
                <select
                  value={enq.status}
                  onChange={(e) => handleStatusChange(enq.id, e.target.value)}
                  className="px-2.5 py-1 text-xs border border-slate-300 rounded-sm bg-white"
                >
                  <option value="NEW">NEW</option>
                  <option value="IN_REVIEW">IN_REVIEW</option>
                  <option value="RESPONDED">RESPONDED</option>
                  <option value="ARCHIVED">ARCHIVED</option>
                </select>
                <button
                  type="button"
                  onClick={() => handleDelete(enq.id)}
                  className="p-1.5 text-red-600 hover:bg-red-50 rounded-sm"
                  aria-label="Delete enquiry"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
            {enq.subject && <p className="text-xs font-semibold text-slate-700">{enq.subject}</p>}
            <p className="text-sm text-slate-700 bg-slate-50 p-3 rounded-sm border border-slate-100">
              {enq.message}
            </p>
            <p className="text-[11px] text-slate-400">
              Submitted: {new Date(enq.createdAt).toLocaleString()}
            </p>
          </div>
        ))}
        {enquiries.length === 0 && (
          <p className="p-8 text-center text-sm text-slate-500">No enquiries in this status.</p>
        )}
      </div>
    </div>
  );
}

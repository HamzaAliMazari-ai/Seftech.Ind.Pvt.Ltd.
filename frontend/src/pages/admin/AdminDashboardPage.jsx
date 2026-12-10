import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FolderKanban, Inbox, MessageSquare, Wrench } from 'lucide-react';
import { apiRequest } from '../../api/client';

export default function AdminDashboardPage() {
  const [data, setData] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    apiRequest('/api/admin/stats', { auth: true })
      .then(setData)
      .catch((err) => setError(err.message));
  }, []);

  if (error) {
    return (
      <div className="p-4 bg-red-50 border border-red-200 text-red-700 rounded-sm text-sm">
        {error}
      </div>
    );
  }

  const stats = data?.stats || {
    servicesCount: 0,
    projectsCount: 0,
    enquiriesCount: 0,
    newEnquiriesCount: 0,
  };

  const cards = [
    { label: 'Published Services', value: stats.servicesCount, icon: Wrench, to: '/admin/services' },
    { label: 'Total Projects', value: stats.projectsCount, icon: FolderKanban, to: '/admin/projects' },
    { label: 'Total Enquiries', value: stats.enquiriesCount, icon: MessageSquare, to: '/admin/enquiries' },
    { label: 'New / Unread Enquiries', value: stats.newEnquiriesCount, icon: Inbox, to: '/admin/enquiries' },
  ];

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {cards.map((c) => {
          const Icon = c.icon;
          return (
            <Link
              key={c.label}
              to={c.to}
              className="bg-white border border-slate-200 p-5 rounded-sm hover:border-teal-500 transition-colors"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  {c.label}
                </span>
                <Icon className="h-4 w-4 text-teal-600" />
              </div>
              <p className="font-heading text-3xl font-bold text-navy-900 tabular-nums">
                {c.value}
              </p>
            </Link>
          );
        })}
      </div>

      <div className="bg-white border border-slate-200 rounded-sm overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between">
          <h2 className="font-heading text-base font-bold text-navy-900">
            Recent Contact Enquiries
          </h2>
          <Link to="/admin/enquiries" className="text-xs font-semibold text-teal-700 hover:underline">
            Manage All
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm border-collapse">
            <thead>
              <tr className="bg-slate-50 text-xs uppercase tracking-wider text-slate-500 border-b border-slate-200">
                <th className="py-3 px-4">Name</th>
                <th className="py-3 px-4">Sector</th>
                <th className="py-3 px-4">Email</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {(data?.recentEnquiries || []).map((enq) => (
                <tr key={enq.id}>
                  <td className="py-3 px-4 font-medium text-navy-900">{enq.name}</td>
                  <td className="py-3 px-4 text-slate-600">{enq.sector}</td>
                  <td className="py-3 px-4 text-slate-600">{enq.email}</td>
                  <td className="py-3 px-4">
                    <span className="px-2 py-0.5 text-xs font-semibold bg-teal-50 text-teal-700 rounded-sm">
                      {enq.status}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-xs text-slate-500 tabular-nums">
                    {new Date(enq.createdAt).toLocaleDateString()}
                  </td>
                </tr>
              ))}
              {(!data?.recentEnquiries || data.recentEnquiries.length === 0) && (
                <tr>
                  <td colSpan={5} className="py-6 text-center text-slate-500 text-sm">
                    No enquiries submitted yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

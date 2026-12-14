import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search } from 'lucide-react';
import { apiRequest } from '../api/client';
import { FALLBACK_PROJECTS, SECTOR_LABELS, STATUS_LABELS } from '../data/fallbackData';
import PageHeader from '../components/PageHeader';
import ProjectCard from '../components/ProjectCard';
import SEOHead from '../components/SEOHead';

const CATEGORY_KEYS = [
  'ALL',
  'POWER',
  'INDUSTRIAL_PLANT',
  'INFRASTRUCTURE',
  'AGRICULTURE',
  'CHEMICALS_MINING',
];

const STATUS_KEYS = ['ALL', 'COMPLETED', 'ONGOING', 'INVESTMENT'];

export default function ProjectsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const rawCat = searchParams.get('category') || 'ALL';
  const rawStatus = searchParams.get('status') || 'ALL';
  const category = CATEGORY_KEYS.includes(rawCat) ? rawCat : 'ALL';
  const status = STATUS_KEYS.includes(rawStatus) ? rawStatus : 'ALL';
  const search = searchParams.get('q') || '';
  const [projects, setProjects] = useState(FALLBACK_PROJECTS);

  useEffect(() => {
    apiRequest('/api/public/projects')
      .then((res) => {
        if (res.projects?.length) setProjects(res.projects);
      })
      .catch(() => {});
  }, []);

  const updateParams = (updates) => {
    const next = new URLSearchParams(searchParams);
    Object.entries(updates).forEach(([key, value]) => {
      if (!value || value === 'ALL') {
        next.delete(key);
      } else {
        next.set(key, value);
      }
    });
    setSearchParams(next, { replace: true });
  };

  const handleCategoryChange = (nextCat) => updateParams({ category: nextCat });
  const handleStatusChange = (nextStatus) => updateParams({ status: nextStatus });
  const handleSearchChange = (nextQuery) => updateParams({ q: nextQuery });

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return projects.filter((p) => {
      if (category !== 'ALL' && p.category !== category) return false;
      if (status !== 'ALL' && p.status !== status) return false;
      if (q) {
        const hay = `${p.title} ${p.client} ${p.location} ${p.country}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [projects, category, status, search]);

  return (
    <>
      <SEOHead
        title="Projects Portfolio"
        description="Browse SEFTECH completed, ongoing, and investment EPC projects across Power, Solar, Sugar, Cement, Railways, Agro-Processing, and Tankages."
      />
      <PageHeader
        title="Projects Portfolio"
        subtitle="Commissioned sovereign & industrial facilities, ongoing composite EPC works, and strategic investments across India and Africa."
        breadcrumbs={[{ label: 'Projects' }]}
        backgroundImage="/images/projects/seychelles-rooftop-banner.jpg"
      />

      {/* Filter Bar */}
      <section className="bg-slate-50 border-b border-slate-200 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            {/* Sector Tabs */}
            <div className="flex flex-wrap gap-2">
              {CATEGORY_KEYS.map((key) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => handleCategoryChange(key)}
                  className={`px-3.5 py-2 text-xs font-semibold rounded-sm border transition-colors ${
                    category === key
                      ? 'bg-navy-900 text-white border-navy-900'
                      : 'bg-white text-slate-700 border-slate-300 hover:border-teal-600'
                  }`}
                >
                  {SECTOR_LABELS[key]}
                </button>
              ))}
            </div>

            {/* Search Input */}
            <div className="relative w-full lg:w-72">
              <Search className="h-4 w-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={search}
                onChange={(e) => handleSearchChange(e.target.value)}
                placeholder="Search project, client, country..."
                className="w-full pl-9 pr-3.5 py-2 text-sm bg-white border border-slate-300 rounded-sm focus:outline-none focus:border-teal-600"
              />
            </div>
          </div>

          {/* Status Filter */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 mr-1">
                Status:
              </span>
              {STATUS_KEYS.map((st) => (
                <button
                  key={st}
                  type="button"
                  onClick={() => handleStatusChange(st)}
                  className={`px-3 py-1 text-xs font-medium rounded-sm border transition-colors ${
                    status === st
                      ? 'bg-teal-600 text-white border-teal-600'
                      : 'bg-white text-slate-600 border-slate-300 hover:border-teal-500'
                  }`}
                >
                  {STATUS_LABELS[st]}
                </button>
              ))}
            </div>
            <p className="text-xs text-slate-500 tabular-nums">
              Showing {filtered.length} of {projects.length} projects
            </p>
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {filtered.length === 0 ? (
            <div className="text-center py-16 border border-dashed border-slate-300 rounded-sm">
              <p className="text-slate-600 font-medium">
                No projects match the selected filters.
              </p>
              <button
                type="button"
                onClick={() => setSearchParams({}, { replace: true })}
                className="mt-3 text-sm font-semibold text-teal-700 hover:underline"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((project) => (
                <ProjectCard key={project.slug} project={project} />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}

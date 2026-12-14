import { Link, useLocation } from 'react-router-dom';
import { ArrowRight, MapPin } from 'lucide-react';
import { SECTOR_LABELS, STATUS_LABELS } from '../data/fallbackData';

const STATUS_BADGE = {
  COMPLETED: 'bg-teal-50 text-teal-700 border-teal-200',
  ONGOING: 'bg-amber-50 text-amber-800 border-amber-200',
  INVESTMENT: 'bg-navy-50 text-navy-700 border-navy-200',
};

export default function ProjectCard({ project }) {
  const { pathname, search } = useLocation();
  const linkState = pathname === '/projects' && search ? { fromProjectsSearch: search } : undefined;
  const imageSrc =
    project.coverImage || project.images?.[0]?.imageUrl || '/images/sectors/industrial-sugar.jpg';

  return (
    <article className="group bg-white border border-slate-200 rounded-sm overflow-hidden flex flex-col hover:border-teal-500/60 hover:shadow-card transition-all">
      <Link
        to={`/projects/${project.slug}`}
        state={linkState}
        className="relative aspect-[4/3] overflow-hidden bg-slate-100"
      >
        <img
          src={imageSrc}
          alt={project.title}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
        />
        <span
          className={`absolute top-3 left-3 text-[11px] font-semibold uppercase tracking-wider px-2.5 py-1 border rounded-sm ${
            STATUS_BADGE[project.status] || STATUS_BADGE.COMPLETED
          }`}
        >
          {STATUS_LABELS[project.status] || project.status}
        </span>
      </Link>

      <div className="p-5 flex-1 flex flex-col">
        <div className="flex items-center justify-between gap-2 text-xs text-teal-700 font-semibold uppercase tracking-wider mb-2">
          <span>{SECTOR_LABELS[project.category] || project.category}</span>
          {project.capacity && (
            <span className="text-slate-500 font-medium normal-case tabular-nums truncate max-w-[140px]">
              {project.capacity}
            </span>
          )}
        </div>

        <h3 className="font-heading text-lg font-semibold text-navy-900 leading-snug mb-2 group-hover:text-teal-700 transition-colors">
          <Link to={`/projects/${project.slug}`} state={linkState}>
            {project.title}
          </Link>
        </h3>

        <p className="text-sm text-slate-600 leading-relaxed line-clamp-3 mb-4 flex-1">
          {project.summary}
        </p>

        <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2 text-xs text-slate-500">
          <span className="inline-flex items-center gap-1 truncate">
            <MapPin className="h-3.5 w-3.5 text-teal-600 shrink-0" />
            <span className="truncate">{project.country}</span>
          </span>
          <Link
            to={`/projects/${project.slug}`}
            state={linkState}
            className="inline-flex items-center gap-1 font-semibold text-navy-800 hover:text-teal-600 shrink-0"
          >
            <span>Details</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}

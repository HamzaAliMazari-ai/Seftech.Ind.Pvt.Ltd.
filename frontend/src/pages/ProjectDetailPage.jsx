import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Building,
  CheckCircle2,
  Gauge,
  Landmark,
  MapPin,
} from 'lucide-react';
import { apiRequest } from '../api/client';
import { FALLBACK_PROJECTS, SECTOR_LABELS, STATUS_LABELS } from '../data/fallbackData';
import PageHeader from '../components/PageHeader';
import LightboxModal from '../components/LightboxModal';
import SEOHead from '../components/SEOHead';

export default function ProjectDetailPage() {
  const { slug } = useParams();
  const [project, setProject] = useState(() =>
    FALLBACK_PROJECTS.find((p) => p.slug === slug) || null
  );
  const [lightboxIdx, setLightboxIdx] = useState(null);

  useEffect(() => {
    const local = FALLBACK_PROJECTS.find((p) => p.slug === slug);
    if (local) setProject(local);

    apiRequest(`/api/public/projects/${slug}`)
      .then((res) => {
        if (res.project) setProject(res.project);
      })
      .catch(() => {});
  }, [slug]);

  if (!project) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-24 text-center">
        <h1 className="font-heading text-2xl font-bold text-navy-900">Project Not Found</h1>
        <Link to="/projects" className="mt-4 inline-flex items-center gap-2 text-teal-700 font-semibold">
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Projects</span>
        </Link>
      </div>
    );
  }

  const gallery =
    project.images && project.images.length > 0
      ? project.images
      : project.coverImage
      ? [{ imageUrl: project.coverImage, caption: project.title }]
      : [];

  return (
    <>
      <SEOHead
        title={project.title}
        description={project.summary}
        image={project.coverImage || gallery[0]?.imageUrl}
      />
      <PageHeader
        title={project.title}
        subtitle={project.summary}
        breadcrumbs={[
          { label: 'Projects', to: '/projects' },
          { label: project.title },
        ]}
        backgroundImage={project.coverImage || gallery[0]?.imageUrl}
      />

      <section className="py-14 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Main Scope & Gallery */}
          <div className="lg:col-span-8 space-y-8">
            {gallery.length > 0 && (
              <div className="space-y-3">
                <button
                  type="button"
                  onClick={() => setLightboxIdx(0)}
                  className="w-full aspect-[16/9] bg-slate-100 border border-slate-200 rounded-sm overflow-hidden block"
                >
                  <img
                    src={gallery[0].imageUrl}
                    alt={gallery[0].caption || project.title}
                    className="w-full h-full object-cover hover:scale-[1.02] transition-transform duration-300"
                  />
                </button>
                {gallery.length > 1 && (
                  <div className="grid grid-cols-4 gap-3">
                    {gallery.slice(1).map((img, i) => (
                      <button
                        key={img.imageUrl + i}
                        type="button"
                        onClick={() => setLightboxIdx(i + 1)}
                        className="aspect-[4/3] bg-slate-100 border border-slate-200 rounded-sm overflow-hidden"
                      >
                        <img
                          src={img.imageUrl}
                          alt={img.caption || project.title}
                          loading="lazy"
                          className="w-full h-full object-cover hover:opacity-90"
                        />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}

            <div>
              <h2 className="font-heading text-2xl font-bold text-navy-900 mb-4">
                Scope of Work &amp; Engineering Deliverables
              </h2>
              {Array.isArray(project.scope) && project.scope.length > 0 ? (
                <ul className="space-y-3">
                  {project.scope.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 p-3.5 bg-slate-50 border border-slate-200 rounded-sm text-sm text-slate-700"
                    >
                      <CheckCircle2 className="h-4 w-4 text-teal-600 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-slate-600 leading-relaxed">{project.summary}</p>
              )}
            </div>
          </div>

          {/* Specification Sidebar */}
          <aside className="lg:col-span-4 space-y-6">
            <div className="border border-slate-200 rounded-sm bg-slate-50 p-6 space-y-4">
              <h3 className="font-heading text-base font-bold text-navy-900 uppercase tracking-wider border-b border-slate-200 pb-3">
                Project Fact Sheet
              </h3>

              <div className="space-y-3.5 text-sm">
                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 block">
                    Sector
                  </span>
                  <span className="font-medium text-navy-900">
                    {SECTOR_LABELS[project.category] || project.category}
                  </span>
                </div>

                <div>
                  <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 block">
                    Execution Status
                  </span>
                  <span className="inline-block mt-1 px-2.5 py-0.5 text-xs font-semibold bg-teal-50 text-teal-700 border border-teal-200 rounded-sm">
                    {STATUS_LABELS[project.status] || project.status}
                  </span>
                </div>

                <div className="flex items-start gap-2.5">
                  <Building className="h-4 w-4 text-teal-600 shrink-0 mt-1" />
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 block">
                      Client / Authority
                    </span>
                    <span className="font-medium text-navy-900">{project.client}</span>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <MapPin className="h-4 w-4 text-teal-600 shrink-0 mt-1" />
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 block">
                      Location
                    </span>
                    <span className="font-medium text-navy-900">
                      {project.location}, {project.country}
                    </span>
                  </div>
                </div>

                {project.capacity && (
                  <div className="flex items-start gap-2.5">
                    <Gauge className="h-4 w-4 text-teal-600 shrink-0 mt-1" />
                    <div>
                      <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 block">
                        Capacity / Scale
                      </span>
                      <span className="font-medium text-navy-900 tabular-nums">
                        {project.capacity}
                      </span>
                    </div>
                  </div>
                )}

                {project.financing && (
                  <div className="flex items-start gap-2.5">
                    <Landmark className="h-4 w-4 text-teal-600 shrink-0 mt-1" />
                    <div>
                      <span className="text-xs font-semibold uppercase tracking-wider text-slate-500 block">
                        Execution / Financing
                      </span>
                      <span className="font-medium text-navy-900">{project.financing}</span>
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="bg-navy-900 text-white p-6 rounded-sm space-y-3">
              <h3 className="font-heading text-lg font-bold text-white">
                Interested in Similar Turnkey Solutions?
              </h3>
              <p className="text-sm text-slate-300">
                Discuss technical feasibility, timelines, and consortium execution with our Mumbai
                office.
              </p>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-teal-600 hover:bg-teal-500 text-white text-sm font-semibold rounded-sm"
              >
                <span>Enquire Now</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </aside>
        </div>
      </section>

      <LightboxModal
        photos={gallery}
        activeIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onNavigate={(next) => setLightboxIdx(next)}
      />
    </>
  );
}

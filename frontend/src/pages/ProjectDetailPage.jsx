import { useEffect, useMemo, useState } from 'react';
import { Link, useLocation, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  Building,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Expand,
  Gauge,
  Landmark,
  MapPin,
  Pause,
  Play,
} from 'lucide-react';
import { apiRequest } from '../api/client';
import { FALLBACK_PROJECTS, SECTOR_LABELS, STATUS_LABELS } from '../data/fallbackData';
import PageHeader from '../components/PageHeader';
import LightboxModal from '../components/LightboxModal';
import SEOHead from '../components/SEOHead';

const STATUS_BADGE = {
  COMPLETED: 'bg-teal-50 text-teal-700 border-teal-200',
  ONGOING: 'bg-amber-50 text-amber-800 border-amber-200',
  INVESTMENT: 'bg-navy-50 text-navy-700 border-navy-200',
};

export default function ProjectDetailPage() {
  const { slug } = useParams();
  const { state } = useLocation();
  const fromSearch = state?.fromProjectsSearch || '';
  const backToProjects = `/projects${fromSearch}`;
  const backStatus = new URLSearchParams(fromSearch).get('status');
  const backLabel =
    backStatus && STATUS_LABELS[backStatus]
      ? `Back to ${STATUS_LABELS[backStatus]} Projects`
      : 'Back to Projects';
  const [project, setProject] = useState(() =>
    FALLBACK_PROJECTS.find((p) => p.slug === slug) || null
  );
  const [activeSlide, setActiveSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [lightboxIdx, setLightboxIdx] = useState(null);

  useEffect(() => {
    setActiveSlide(0);
    setLightboxIdx(null);
    const local = FALLBACK_PROJECTS.find((p) => p.slug === slug);
    if (local) setProject(local);

    apiRequest(`/api/public/projects/${slug}`)
      .then((res) => {
        if (res.project) setProject(res.project);
      })
      .catch(() => {});
  }, [slug]);

  const gallery = useMemo(() => {
    if (!project) return [];
    if (project.images && project.images.length > 0) return project.images;
    if (project.coverImage) return [{ imageUrl: project.coverImage, caption: project.title }];
    return [];
  }, [project]);

  useEffect(() => {
    if (gallery.length <= 1 || isPaused || lightboxIdx !== null) return undefined;
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % gallery.length);
    }, 3500);
    return () => clearInterval(timer);
  }, [gallery.length, isPaused, lightboxIdx]);

  if (!project) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-24 text-center">
        <h1 className="font-heading text-2xl font-bold text-navy-900">Project Not Found</h1>
        <Link
          to={backToProjects}
          className="mt-4 inline-flex items-center gap-2 text-teal-700 font-semibold"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>{backLabel}</span>
        </Link>
      </div>
    );
  }

  const currentSlide = gallery[activeSlide] || gallery[0];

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
          { label: 'Projects', to: backToProjects },
          { label: project.title },
        ]}
        backgroundImage={project.coverImage || gallery[0]?.imageUrl}
      />

      <section className="py-14 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-6">
            <Link
              to={backToProjects}
              className="inline-flex items-center gap-2 text-sm font-semibold text-teal-700 hover:text-navy-900 transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>{backLabel}</span>
            </Link>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Main Showcase Slideshow + Individual Thumbnails */}
          <div className="lg:col-span-8 space-y-8">
            {gallery.length > 0 && (
              <div className="space-y-3">
                {/* Smooth Auto-Advancing Main Marquee / Carousel */}
                <div className="relative aspect-[16/9] bg-navy-950 border border-slate-200 rounded-sm overflow-hidden group">
                  {gallery.map((img, idx) => (
                    <img
                      key={img.imageUrl + idx}
                      src={img.imageUrl}
                      alt={img.caption || project.title}
                      onClick={() => setLightboxIdx(idx)}
                      className={`absolute inset-0 w-full h-full object-cover cursor-pointer transition-all duration-700 ease-in-out ${
                        idx === activeSlide
                          ? 'opacity-100 scale-100 z-10'
                          : 'opacity-0 scale-[1.02] z-0 pointer-events-none'
                      }`}
                    />
                  ))}

                  {/* Top Controls */}
                  <div className="absolute top-3 right-3 z-20 flex items-center gap-2">
                    {gallery.length > 1 && (
                      <button
                        type="button"
                        onClick={() => setIsPaused((p) => !p)}
                        className="inline-flex items-center gap-1.5 px-2.5 py-2 bg-navy-950/75 hover:bg-teal-600 text-white text-xs font-medium rounded-sm transition-colors"
                        aria-label={isPaused ? 'Play slideshow' : 'Pause slideshow'}
                        title={isPaused ? 'Resume slideshow' : 'Pause slideshow'}
                      >
                        {isPaused ? (
                          <>
                            <Play className="h-3.5 w-3.5" />
                            <span className="hidden sm:inline">Play</span>
                          </>
                        ) : (
                          <>
                            <Pause className="h-3.5 w-3.5" />
                            <span className="hidden sm:inline">Pause</span>
                          </>
                        )}
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => setLightboxIdx(activeSlide)}
                      className="inline-flex items-center gap-1.5 px-2.5 py-2 bg-navy-950/75 hover:bg-teal-600 text-white text-xs font-medium rounded-sm transition-colors"
                      aria-label="Open full view"
                    >
                      <Expand className="h-3.5 w-3.5" />
                      <span className="hidden sm:inline">Enlarge</span>
                    </button>
                  </div>

                  {/* Prev / Next Slide Arrows */}
                  {gallery.length > 1 && (
                    <>
                      <button
                        type="button"
                        onClick={() =>
                          setActiveSlide((prev) => (prev - 1 + gallery.length) % gallery.length)
                        }
                        className="absolute left-3 top-1/2 -translate-y-1/2 z-20 p-2 bg-navy-950/70 hover:bg-teal-600 text-white rounded-sm transition-colors opacity-80 group-hover:opacity-100"
                        aria-label="Previous slide"
                      >
                        <ChevronLeft className="h-5 w-5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => setActiveSlide((prev) => (prev + 1) % gallery.length)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 z-20 p-2 bg-navy-950/70 hover:bg-teal-600 text-white rounded-sm transition-colors opacity-80 group-hover:opacity-100"
                        aria-label="Next slide"
                      >
                        <ChevronRight className="h-5 w-5" />
                      </button>
                    </>
                  )}

                  {/* Caption & Slide Counter Bar */}
                  <div className="absolute inset-x-0 bottom-0 z-20 bg-gradient-to-t from-navy-950/90 via-navy-950/60 to-transparent px-4 py-3 flex items-center justify-between gap-4 text-white">
                    <p className="text-xs sm:text-sm font-medium truncate">
                      {currentSlide?.caption || project.title}
                    </p>
                    <span className="text-xs text-slate-200 tabular-nums shrink-0">
                      {activeSlide + 1} / {gallery.length}
                    </span>
                  </div>
                </div>

                {/* Individual Selectable Thumbnails (Click to Enlarge) */}
                {gallery.length > 1 && (
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs text-slate-500">
                      <span>Project Gallery ({gallery.length} photos)</span>
                      <span>Click any thumbnail to view larger</span>
                    </div>
                    <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-2.5">
                      {gallery.map((img, i) => (
                        <button
                          key={img.imageUrl + i}
                          type="button"
                          onClick={() => {
                            setActiveSlide(i);
                            setLightboxIdx(i);
                          }}
                          className={`group relative aspect-[4/3] bg-slate-100 rounded-sm overflow-hidden border transition-all ${
                            i === activeSlide
                              ? 'border-teal-600 ring-2 ring-teal-500/50'
                              : 'border-slate-200 hover:border-teal-500'
                          }`}
                        >
                          <img
                            src={img.imageUrl}
                            alt={img.caption || project.title}
                            loading="lazy"
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                        </button>
                      ))}
                    </div>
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
                  <span
                    className={`inline-block mt-1 px-2.5 py-0.5 text-xs font-semibold border rounded-sm ${
                      STATUS_BADGE[project.status] || STATUS_BADGE.COMPLETED
                    }`}
                  >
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
        </div>
      </section>

      <LightboxModal
        photos={gallery}
        activeIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onNavigate={(next) => {
          setActiveSlide(next);
          setLightboxIdx(next);
        }}
      />
    </>
  );
}

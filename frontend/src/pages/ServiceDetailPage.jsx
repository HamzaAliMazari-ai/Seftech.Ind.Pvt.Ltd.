import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react';
import { apiRequest } from '../api/client';
import { useSite } from '../context/SiteContext';
import { FALLBACK_PROJECTS } from '../data/fallbackData';
import PageHeader from '../components/PageHeader';
import ProjectCard from '../components/ProjectCard';
import SEOHead from '../components/SEOHead';

export default function ServiceDetailPage() {
  const { slug } = useParams();
  const { services } = useSite();
  const [service, setService] = useState(null);
  const [relatedProjects, setRelatedProjects] = useState([]);

  useEffect(() => {
    const localMatch = services.find((s) => s.slug === slug);
    if (localMatch) setService(localMatch);

    apiRequest(`/api/public/services/${slug}`)
      .then((res) => {
        if (res.service) setService(res.service);
      })
      .catch(() => {});
  }, [slug, services]);

  useEffect(() => {
    if (!service?.category) return;
    const cat = service.category === 'EPC' ? 'ALL' : service.category;
    setRelatedProjects(
      cat === 'ALL'
        ? FALLBACK_PROJECTS.slice(0, 3)
        : FALLBACK_PROJECTS.filter((p) => p.category === cat).slice(0, 3)
    );
    apiRequest(`/api/public/projects?category=${cat}`)
      .then((res) => {
        if (res.projects?.length) setRelatedProjects(res.projects.slice(0, 3));
      })
      .catch(() => {});
  }, [service?.category]);

  if (!service) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-24 text-center">
        <h1 className="font-heading text-2xl font-bold text-navy-900">Service Not Found</h1>
        <Link to="/services" className="mt-4 inline-flex items-center gap-2 text-teal-700 font-semibold">
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Services</span>
        </Link>
      </div>
    );
  }

  return (
    <>
      <SEOHead title={service.title} description={service.summary} image={service.imageUrl} />
      <PageHeader
        title={service.title}
        subtitle={service.summary}
        breadcrumbs={[
          { label: 'Services', to: '/services' },
          { label: service.shortTitle || service.title },
        ]}
        backgroundImage={service.imageUrl}
      />

      <section className="py-16 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7 space-y-6">
            <h2 className="font-heading text-2xl font-bold text-navy-900">
              Technical Scope &amp; Delivery Model
            </h2>
            <p className="text-slate-600 leading-relaxed whitespace-pre-line">
              {service.description}
            </p>

            {Array.isArray(service.highlights) && service.highlights.length > 0 && (
              <div className="pt-2">
                <h3 className="font-heading text-base font-bold text-navy-900 mb-3">
                  Key Deliverables
                </h3>
                <ul className="space-y-2.5">
                  {service.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 p-3 bg-slate-50 border border-slate-200 rounded-sm text-sm text-slate-700"
                    >
                      <CheckCircle2 className="h-4 w-4 text-teal-600 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <div className="lg:col-span-5 space-y-6">
            {service.imageUrl && (
              <div className="border border-slate-200 p-2 rounded-sm bg-slate-50">
                <img
                  src={service.imageUrl}
                  alt={service.title}
                  className="w-full aspect-[4/3] object-cover"
                />
              </div>
            )}
            <div className="bg-navy-900 text-white p-6 rounded-sm space-y-3">
              <h3 className="font-heading text-lg font-bold text-white">
                Planning an EPC or Supply Project?
              </h3>
              <p className="text-sm text-slate-300">
                Connect with our Mumbai engineering team to discuss technical specifications,
                consortium structuring, or tender enquiries.
              </p>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-teal-600 hover:bg-teal-500 text-white text-sm font-semibold rounded-sm"
              >
                <span>Request Proposal</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {relatedProjects.length > 0 && (
        <section className="py-16 bg-slate-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-heading text-2xl font-bold text-navy-900 mb-8">
              Related Executed &amp; Ongoing Projects
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedProjects.map((proj) => (
                <ProjectCard key={proj.slug} project={proj} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}

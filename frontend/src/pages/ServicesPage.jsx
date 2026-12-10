import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { apiRequest } from '../api/client';
import { useSite } from '../context/SiteContext';
import PageHeader from '../components/PageHeader';
import SEOHead from '../components/SEOHead';
import ServiceIcon from '../components/ServiceIcon';

const DEFAULT_WHAT_WE_DO = [
  'Conceptualize Projects',
  'Plan, Design & Engineer Projects',
  'Carry out feasibility studies, EIA, and techno-economic surveys',
  'Organise financial closures',
  'Implement projects on turn-key basis through consortium partners of global repute',
  'Support overall & industrial development of partner nations',
  'Contribute significantly to social development in operating regions',
];

const DEFAULT_SECTORS = [
  'Sugar (1,250 – 10,000+ TCD)',
  'Cement (300 – 1,250 TPD)',
  'Railways & Heavy Engineering',
  'Solar (up to 25 MW) & Power (up to 120 MW)',
  'Transmission & Distribution (400 kV – 11 kV)',
  'Agriculture & Food Processing',
  'Infrastructure & Institutional Buildings',
  'LPG & Oil Terminals / Tankages',
  'Chemicals, Petrochemicals & Fertilisers',
  'Mining & Construction Equipment',
  'SME Development',
];

export default function ServicesPage() {
  const { services } = useSite();
  const [page, setPage] = useState(null);

  useEffect(() => {
    apiRequest('/api/public/pages/services')
      .then((res) => setPage(res.page))
      .catch(() => {});
  }, []);

  const whatWeDo = page?.sections?.whatWeDo || DEFAULT_WHAT_WE_DO;
  const coreSectors = page?.sections?.coreSectors || DEFAULT_SECTORS;

  return (
    <>
      <SEOHead
        title="Services & Core Expertise"
        description={page?.metaDescription}
      />
      <PageHeader
        title={page?.heroTitle || 'Our Services & Core Expertise'}
        subtitle={
          page?.heroSubtitle ||
          'From project conceptualization and financial closure to heavy fabrication, site erection, and commissioning.'
        }
        breadcrumbs={[{ label: 'Services & Expertise' }]}
        backgroundImage="/images/projects/komenda-process-hall.jpg"
      />

      {/* Service Cards */}
      <section className="py-16 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <span className="text-xs font-bold uppercase tracking-widest text-teal-600">
              Practice Areas
            </span>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-navy-900 mt-1">
              EPC, Industrial &amp; Infrastructure Verticals
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {services.map((service) => (
              <article
                key={service.slug}
                className="border border-slate-200 rounded-sm bg-white overflow-hidden flex flex-col hover:border-teal-500/70 hover:shadow-card transition-all"
              >
                <Link to={`/services/${service.slug}`} className="aspect-[16/10] bg-slate-100 overflow-hidden">
                  <img
                    src={service.imageUrl || '/images/sectors/industrial-sugar.jpg'}
                    alt={service.title}
                    loading="lazy"
                    className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-300"
                  />
                </Link>
                <div className="p-6 flex-1 flex flex-col">
                  <div className="flex items-center gap-2.5 mb-3">
                    <span className="p-2 bg-teal-50 text-teal-700 rounded-sm">
                      <ServiceIcon name={service.iconName} className="h-4 w-4" />
                    </span>
                    <h3 className="font-heading text-lg font-bold text-navy-900">
                      <Link to={`/services/${service.slug}`} className="hover:text-teal-700">
                        {service.title}
                      </Link>
                    </h3>
                  </div>
                  <p className="text-sm text-slate-600 leading-relaxed mb-4">{service.summary}</p>
                  {Array.isArray(service.highlights) && service.highlights.length > 0 && (
                    <ul className="space-y-1.5 text-xs text-slate-600 mb-5 flex-1">
                      {service.highlights.slice(0, 3).map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <CheckCircle2 className="h-3.5 w-3.5 text-teal-600 shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                  <Link
                    to={`/services/${service.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal-700 hover:text-navy-900 pt-3 border-t border-slate-100"
                  >
                    <span>Explore Service Scope</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* What We Do & 11 Core Sectors */}
      <section className="py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-10">
          <div className="bg-white border border-slate-200 p-7 rounded-sm">
            <span className="text-xs font-bold uppercase tracking-widest text-teal-600">
              Execution Methodology
            </span>
            <h2 className="font-heading text-2xl font-bold text-navy-900 mt-1 mb-5">
              What We Do
            </h2>
            <ol className="space-y-3">
              {whatWeDo.map((step, i) => (
                <li key={step} className="flex items-start gap-3 text-sm text-slate-700">
                  <span className="w-6 h-6 rounded-sm bg-navy-900 text-white text-xs font-bold flex items-center justify-center shrink-0 tabular-nums">
                    {i + 1}
                  </span>
                  <span className="pt-0.5">{step}</span>
                </li>
              ))}
            </ol>
          </div>

          <div className="bg-white border border-slate-200 p-7 rounded-sm">
            <span className="text-xs font-bold uppercase tracking-widest text-teal-600">
              Domain Coverage
            </span>
            <h2 className="font-heading text-2xl font-bold text-navy-900 mt-1 mb-5">
              Core Industrial Strengths
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {coreSectors.map((sector) => (
                <div
                  key={sector}
                  className="flex items-center gap-2.5 p-3 bg-slate-50 border border-slate-200 rounded-sm text-sm font-medium text-navy-900"
                >
                  <CheckCircle2 className="h-4 w-4 text-teal-600 shrink-0" />
                  <span>{sector}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

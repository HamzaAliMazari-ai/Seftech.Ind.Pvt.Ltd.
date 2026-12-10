import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  FileDown,
  Layers,
  ShieldCheck,
} from 'lucide-react';
import { apiRequest } from '../api/client';
import { useSite } from '../context/SiteContext';
import {
  BROCHURE_METRICS,
  CLIENT_ROSTER,
  GALLERY_PHOTOS,
} from '../data/fallbackData';
import SEOHead from '../components/SEOHead';
import ServiceIcon from '../components/ServiceIcon';
import ProjectCard from '../components/ProjectCard';
import LightboxModal from '../components/LightboxModal';
import EnquiryForm from '../components/EnquiryForm';
import Reveal from '../components/Reveal';

const WHY_SEFTECH = [
  {
    title: 'ISO 9001:2015 Certified Execution',
    body: 'Concept-to-commissioning delivery governed by ISO 9001:2015 quality management (Cert. No. E8-1621, valid through May 2028) and rigorous safety protocols.',
  },
  {
    title: 'Recognized Sovereign & PSU Partner',
    body: 'Trusted by IRCON, Indian Railways, Bridge & Roof, IOCL, WCL, HAFED, SIFED, and national ministries across Ghana, Djibouti, Guinea-Bissau & Seychelles.',
  },
  {
    title: 'Award-Winning Project Delivery',
    body: 'Honored by Bridge & Roof Co. (India) Ltd. (01.06.2024) for achieving highest South Zone turnover in FY 2023–24 on the IOCL Lube Oil Project, Chennai.',
  },
  {
    title: 'Heavy Fabrication & Global Consortiums',
    body: 'Backed by ATV Projects India Ltd. (200,000 m² NH-2 facility) and global consortiums under EXIM Bank & Government-to-Government (G2G) protocols.',
  },
];

export default function HomePage() {
  const { settings, services, featuredProjects } = useSite();
  const [homeContent, setHomeContent] = useState(null);
  const [lightboxIdx, setLightboxIdx] = useState(null);

  useEffect(() => {
    apiRequest('/api/public/pages/home')
      .then((res) => setHomeContent(res.page))
      .catch(() => { });
  }, []);

  const heroTitle =
    homeContent?.heroTitle || 'Innovating Infrastructure, Uniting the World';
  const heroSubtitle =
    homeContent?.heroSubtitle ||
    'For 50 years since 1975, SEFTECH India Pvt. Ltd. has delivered ISO 9001:2015 certified turnkey EPC solutions across Power, Solar, Sugar & Cement Plants, Railways, T&D, and Agro-Processing in India, Africa, and Indian Ocean markets.';
  const heroImage = homeContent?.heroImage || '/images/hero/hero-solar-seychelles.jpg';
  const welcomeHeading =
    homeContent?.sections?.welcomeHeading ||
    'Building Beyond Boundaries. Engineering Beyond Expectations.';
  const welcomeBody =
    homeContent?.sections?.welcomeBody ||
    'For 50 years since our incorporation in 1975, SEFTECH India Private Limited has delivered benchmark-setting engineering, procurement, and construction solutions across global markets. From concept to commissioning, we maintain ISO 9001:2015 standards and rigorous safety protocols—executing turnkey projects across India, Ghana, Guinea-Bissau, Djibouti, and Seychelles.';
  const quote =
    homeContent?.sections?.quote ||
    'Building beyond boundaries. Engineering beyond expectations.';

  return (
    <>
      <SEOHead
        title={homeContent?.metaTitle ? undefined : 'Global EPC & Industrial Infrastructure'}
        description={homeContent?.metaDescription}
        image={heroImage}
      />

      {/* Hero Section */}
      <section className="relative bg-navy-950 text-white overflow-hidden">
        <img
          src={heroImage}
          alt="SEFTECH Solar Power Project"
          className="absolute inset-0 w-full h-full object-cover opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-950/95 via-navy-900/85 to-navy-900/55 bg-engineering-grid" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 lg:py-32">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-teal-500/15 border border-teal-400/30 rounded-sm text-xs font-semibold uppercase tracking-widest text-teal-300 mb-6">
              <span>Established {settings.incorporatedYear}</span>
              <span className="text-teal-500">•</span>
              <span>ISO 9001:2015 Certified EPC</span>
            </div>

            <h1 className="font-heading text-3xl sm:text-5xl lg:text-[3.25rem] font-bold text-white leading-[1.12] tracking-tight">
              {heroTitle}
            </h1>

            <p className="mt-6 text-base sm:text-lg text-slate-200 leading-relaxed max-w-2xl">
              {heroSubtitle}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                to="/projects"
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-teal-600 hover:bg-teal-500 text-white text-sm font-semibold rounded-sm transition-colors"
              >
                <span>Explore Projects</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-white/10 hover:bg-white/20 border border-white/25 text-white text-sm font-semibold rounded-sm transition-colors"
              >
                <span>Request Consultation</span>
              </Link>
              {settings.presentationUrl && (
                <a
                  href={settings.presentationUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-3 text-sm font-medium text-teal-300 hover:text-white transition-colors"
                >
                  <FileDown className="h-4 w-4" />
                  <span>Company Presentation</span>
                </a>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Brochure Verified Metrics Bar */}
      <section className="bg-white border-b border-slate-200">
        <Reveal className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 grid grid-cols-2 lg:grid-cols-4 gap-6">
          {BROCHURE_METRICS.map((item) => (
            <div key={item.label} className="border-l-2 border-teal-600 pl-4">
              <p className="font-heading text-2xl sm:text-3xl font-bold text-navy-900 tabular-nums">
                {item.value}
              </p>
              <h2 className="font-heading text-sm font-bold text-teal-700 mt-0.5">{item.label}</h2>
              <p className="mt-1 text-xs text-slate-600 leading-relaxed">{item.detail}</p>
            </div>
          ))}
        </Reveal>
      </section>

      {/* Company Introduction */}
      <section className="py-16 sm:py-20 bg-slate-50 bg-light-grid border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-5">
            <span className="text-xs font-bold uppercase tracking-widest text-teal-600">
              50 Years of Engineering Excellence
            </span>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-navy-900 leading-snug">
              {welcomeHeading}
            </h2>
            <p className="text-slate-600 leading-relaxed">{welcomeBody}</p>
            <blockquote className="border-l-4 border-teal-600 pl-4 py-1.5 text-sm font-medium italic text-navy-800 bg-white/90 rounded-r-sm">
              “{quote}”
            </blockquote>
            <div className="pt-2 flex flex-wrap gap-5">
              <Link
                to="/about"
                className="inline-flex items-center gap-2 text-sm font-semibold text-navy-900 hover:text-teal-600 transition-colors"
              >
                <span>Read Our Corporate Profile</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/infrastructure"
                className="inline-flex items-center gap-2 text-sm font-semibold text-teal-700 hover:text-navy-900 transition-colors"
              >
                <span>Certifications &amp; Infrastructure</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="bg-white border border-slate-200 p-2 rounded-sm shadow-subtle">
              <div className="aspect-[4/3] overflow-hidden bg-slate-100">
                <img
                  src="/images/projects/komenda-access-road.jpg"
                  alt="Komenda Sugar Factory EPC site delivered by SEFTECH"
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-4 flex items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-teal-700">
                    Turnkey Industrial Delivery
                  </p>
                  <p className="text-sm font-medium text-navy-900 mt-0.5">
                    1250 TCD Komenda Sugar Factory, Ghana
                  </p>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-teal-700 bg-teal-50 px-2.5 py-1 rounded-sm shrink-0">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  <span>ISO 9001:2015</span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-16 sm:py-20 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-teal-600">
                Industry &amp; Sector Expertise
              </span>
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-navy-900 mt-1">
                Engineering &amp; EPC Services
              </h2>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal-700 hover:text-navy-900"
            >
              <span>Explore All Services</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <Reveal className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.slice(0, 6).map((service) => (
              <Link
                key={service.slug}
                to={`/services/${service.slug}`}
                className="group border border-slate-200 rounded-sm bg-white hover:border-teal-500/70 hover:shadow-card transition-all overflow-hidden flex flex-col"
              >
                <div className="aspect-[16/9] bg-slate-100 overflow-hidden">
                  <img
                    src={service.imageUrl || '/images/sectors/industrial-sugar.jpg'}
                    alt={service.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col">
                  <div className="flex items-center gap-2.5 mb-2.5">
                    <span className="p-2 bg-teal-50 text-teal-700 rounded-sm">
                      <ServiceIcon name={service.iconName} className="h-4 w-4" />
                    </span>
                    <h3 className="font-heading text-base font-bold text-navy-900 group-hover:text-teal-700 transition-colors">
                      {service.title}
                    </h3>
                  </div>
                  <p className="text-sm text-slate-600 leading-relaxed flex-1">
                    {service.summary}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-navy-800 group-hover:text-teal-600">
                    <span>View Capabilities</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="py-16 sm:py-20 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-teal-600">
                Global Track Record
              </span>
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-navy-900 mt-1">
                Featured EPC Projects
              </h2>
            </div>
            <Link
              to="/projects"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal-700 hover:text-navy-900"
            >
              <span>View Full Portfolio</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <Reveal className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredProjects.slice(0, 6).map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </Reveal>
        </div>
      </section>

      {/* Infrastructure & Manufacturing Highlight */}
      <section className="py-16 sm:py-20 bg-navy-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-engineering-grid opacity-80" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-5">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-teal-400">
              <Layers className="h-4 w-4" />
              <span>Manufacturing &amp; Heavy Engineering Support</span>
            </span>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-white">
              Partner Fabrication Facility: ATV Projects India Limited
            </h2>
            <p className="text-slate-200 leading-relaxed">
              Backed by a 200,000 sq. meter heavy fabrication and factory complex on NH-2
              (Delhi–Agra–Bombay Highway, 160 km from Delhi, adjacent to railway siding), setup in
              collaboration with IHI of Japan and staffed by a 500+ workforce.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1 text-sm text-slate-200">
              {[
                'Sugar Plants (1,250 to 10,000+ TCD) & Cement (300–1,250 TPD)',
                'Solar PV up to 25 MW & AIS Substations (400 kV–11 kV)',
                '1000-Ton Hydraulic Press & 100 mm Plate Bending',
                'Approved by RDSO, Directorate of Boilers & L&T',
              ].map((spec) => (
                <div key={spec} className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-teal-400 shrink-0 mt-1" />
                  <span>{spec}</span>
                </div>
              ))}
            </div>
            <div className="pt-2">
              <Link
                to="/infrastructure"
                className="inline-flex items-center gap-2 px-5 py-3 bg-teal-600 hover:bg-teal-500 text-white text-sm font-semibold rounded-sm transition-colors"
              >
                <span>Explore Infrastructure &amp; Certifications</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-navy-800/80 border border-navy-700 p-5 rounded-sm">
                <p className="text-2xl sm:text-3xl font-heading font-bold text-teal-400 tabular-nums">
                  200,000 m²
                </p>
                <p className="text-xs text-slate-300 mt-1">Heavy Fabrication Plant Area</p>
              </div>
              <div className="bg-navy-800/80 border border-navy-700 p-5 rounded-sm">
                <p className="text-2xl sm:text-3xl font-heading font-bold text-teal-400 tabular-nums">
                  500+
                </p>
                <p className="text-xs text-slate-300 mt-1">Partner Manufacturing Workforce</p>
              </div>
              <div className="bg-navy-800/80 border border-navy-700 p-5 rounded-sm">
                <p className="text-2xl sm:text-3xl font-heading font-bold text-teal-400 tabular-nums">
                  21+
                </p>
                <p className="text-xs text-slate-300 mt-1">Group Sugar Plants Delivered</p>
              </div>
              <div className="bg-navy-800/80 border border-navy-700 p-5 rounded-sm">
                <p className="text-2xl sm:text-3xl font-heading font-bold text-teal-400 tabular-nums">
                  ISO 9001
                </p>
                <p className="text-xs text-slate-300 mt-1">Certified Quality (2025–2028)</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose SEFTECH + Clients & Memberships */}
      <section className="py-16 sm:py-20 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-7">
              <span className="text-xs font-bold uppercase tracking-widest text-teal-600">
                Execution Reliability
              </span>
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-navy-900 mt-1 mb-6">
                Why Partner With SEFTECH
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                {WHY_SEFTECH.map((item) => (
                  <div key={item.title} className="border border-slate-200 p-5 rounded-sm bg-slate-50/60">
                    <h3 className="font-heading text-base font-bold text-navy-900 mb-2">
                      {item.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">{item.body}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 border border-slate-200 rounded-sm p-6 bg-slate-50">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-teal-700 mb-2">
                <Award className="h-4 w-4" />
                <span>Industry Affiliations &amp; Recognition</span>
              </div>
              <h3 className="font-heading text-xl font-bold text-navy-900 mb-4">
                Memberships &amp; Quality Standing
              </h3>
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div className="bg-white border border-slate-200 p-4 rounded-sm flex flex-col items-center text-center">
                  <img
                    src="/images/brand/cii-logo.png"
                    alt="Confederation of Indian Industry (CII)"
                    loading="lazy"
                    className="h-16 w-auto object-contain mb-2.5"
                  />
                  <p className="text-xs font-semibold text-navy-900">
                    Confederation of Indian Industry (CII)
                  </p>
                </div>
                <div className="bg-white border border-slate-200 p-4 rounded-sm flex flex-col items-center text-center">
                  <img
                    src="/images/brand/phd-chamber-logo.png"
                    alt="PHD Chamber of Commerce and Industry"
                    loading="lazy"
                    className="h-16 w-auto object-contain mb-2.5"
                  />
                  <p className="text-xs font-semibold text-navy-900">
                    PHD Chamber of Commerce &amp; Industry
                  </p>
                </div>
              </div>
              <div className="bg-white border border-slate-200 p-3.5 rounded-sm text-xs text-slate-600">
                <strong className="text-navy-900 block mb-0.5">
                  Bridge &amp; Roof Co. (India) Ltd. Appreciation (01.06.2024)
                </strong>
                Recognized for achieving highest turnover in South Zone for FY 2023–24 in the
                IOCL Lube Oil Project, Chennai.
              </div>
            </div>
          </div>

          {/* Client & PSU Authorities Strip */}
          <div className="pt-8 border-t border-slate-200">
            <p className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-4 text-center">
              Trusted by Sovereign Ministries, Public Sector Undertakings &amp; Industrial Authorities
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
              {CLIENT_ROSTER.map((client) => (
                <div
                  key={client}
                  className="px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-sm text-center text-xs font-semibold text-navy-900"
                >
                  {client}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Site Photo Gallery */}
      <section className="py-16 sm:py-20 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-teal-600">
                Field Execution
              </span>
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-navy-900 mt-1">
                Project Site Gallery
              </h2>
            </div>
            <p className="text-sm text-slate-500">Click any photograph to inspect full view</p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {GALLERY_PHOTOS.map((photo, idx) => (
              <button
                key={photo.url}
                type="button"
                onClick={() => setLightboxIdx(idx)}
                className="group relative aspect-[4/3] overflow-hidden rounded-sm border border-slate-200 bg-slate-200 text-left focus:outline-none focus:ring-2 focus:ring-teal-600"
              >
                <img
                  src={photo.url}
                  alt={photo.caption}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy-950/90 via-navy-950/50 to-transparent p-3 opacity-0 group-hover:opacity-100 transition-opacity">
                  <p className="text-xs text-white font-medium line-clamp-2">{photo.caption}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA & Quick Enquiry */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-4">
            <span className="text-xs font-bold uppercase tracking-widest text-teal-600">
              Start a Discussion
            </span>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-navy-900">
              Discuss Your Turnkey EPC or Industrial Supply Requirement
            </h2>
            <p className="text-slate-600 leading-relaxed">
              Whether evaluating greenfield sugar/cement plants, solar and T&amp;D installations,
              composite railway works, or agro-processing complexes, our Mumbai and New Delhi
              teams are ready to assist.
            </p>
            <div className="pt-2 space-y-2 text-sm text-slate-700">
              <p>
                <strong className="text-navy-900">Registered Office:</strong> {settings.address}
              </p>
              {settings.corporateAddress && (
                <p>
                  <strong className="text-navy-900">Corporate Office:</strong>{' '}
                  {settings.corporateAddress}
                </p>
              )}
              <p className="tabular-nums">
                <strong className="text-navy-900">Phone:</strong> {settings.phonePrimary}
                {settings.phoneSecondary ? ` / ${settings.phoneSecondary}` : ''}
              </p>
              <p>
                <strong className="text-navy-900">Email:</strong>{' '}
                <a href={`mailto:${settings.email}`} className="text-teal-700 hover:underline">
                  {settings.email}
                </a>
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 bg-slate-50 border border-slate-200 p-6 sm:p-8 rounded-sm">
            <EnquiryForm compact />
          </div>
        </div>
      </section>

      <LightboxModal
        photos={GALLERY_PHOTOS}
        activeIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onNavigate={(nextIdx) => setLightboxIdx(nextIdx)}
      />
    </>
  );
}

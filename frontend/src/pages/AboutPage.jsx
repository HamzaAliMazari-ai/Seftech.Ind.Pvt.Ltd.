import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Compass,
  Globe2,
  HeartHandshake,
  ShieldCheck,
  Target,
} from 'lucide-react';
import { apiRequest } from '../api/client';
import { BROCHURE_METRICS } from '../data/fallbackData';
import PageHeader from '../components/PageHeader';
import SEOHead from '../components/SEOHead';

const GLOBAL_MARKETS = [
  {
    region: 'India (Pan-India)',
    focus:
      'Maharashtra, Kerala, Karnataka, Uttar Pradesh, Uttarakhand, Andhra Pradesh, West Bengal, Jharkhand & MP across railways, solar, oil terminals, and sugar plants.',
  },
  {
    region: 'Republic of Ghana',
    focus:
      'Komenda 1250 TCD Sulphurless White Sugar Plant + 3 MW Cogeneration, 50-hectare mechanized sugarcane nursery, and Foreign Service Institute (G+3) in Accra.',
  },
  {
    region: 'Republic of Guinea-Bissau',
    focus:
      '5 MW Diesel Power Plant, 132 km 30 kV Rural Electrification across 5 towns, and Mango Juice (1,000 kg/hr) & Tomato Paste (500 kg/hr) plant.',
  },
  {
    region: 'Republic of Djibouti',
    focus:
      '600 TPD Rotary Kiln Cement Plant with modern pollution control systems at Ali Sabieh plus Phase-II mining & quarry equipment.',
  },
  {
    region: 'Republic of Seychelles',
    focus:
      'Turnkey solar power projects including 1 MW (1000 kWp) ground-mounted plant at Romainville Island and Government/public rooftop PV.',
  },
  {
    region: 'Ethiopia',
    focus:
      'US$1.5 Billion Potash Mining License Initiative signed with the Ministry of Mines & Energy (December 2007).',
  },
];

export default function AboutPage() {
  const [page, setPage] = useState(null);

  useEffect(() => {
    apiRequest('/api/public/pages/about')
      .then((res) => setPage(res.page))
      .catch(() => {});
  }, []);

  const sections = page?.sections || {};
  const roles = sections.roles || [
    'EPC Contractor',
    'Project Developer',
    'Manufacturer (Partner Unit)',
    'Operation & Maintenance',
    'Technical Consultant',
    'Service Provider',
  ];

  return (
    <>
      <SEOHead
        title={page?.metaTitle ? undefined : 'About Us'}
        description={page?.metaDescription}
      />
      <PageHeader
        title={page?.heroTitle || 'About SEFTECH India Pvt. Ltd.'}
        subtitle={
          page?.heroSubtitle ||
          'ISO 9001:2015 certified global EPC partner with 50+ completed projects across India, Africa, and Indian Ocean markets.'
        }
        breadcrumbs={[{ label: 'About Us' }]}
        backgroundImage="/images/projects/komenda-access-road.jpg"
      />

      {/* Metrics Strip */}
      <section className="bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 grid grid-cols-2 lg:grid-cols-4 gap-6">
          {BROCHURE_METRICS.map((m) => (
            <div key={m.label} className="bg-white border border-slate-200 p-4 rounded-sm">
              <p className="font-heading text-2xl font-bold text-navy-900 tabular-nums">{m.value}</p>
              <p className="text-xs font-semibold uppercase tracking-wider text-teal-700 mt-1">
                {m.label}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Company Overview */}
      <section className="py-16 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-4">
            <span className="text-xs font-bold uppercase tracking-widest text-teal-600">
              50 Years of EPC Heritage (Est. 1975)
            </span>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-navy-900">
              Building Beyond Boundaries. Engineering Beyond Expectations.
            </h2>
            <p className="text-slate-600 leading-relaxed">
              {sections.overview ||
                'For 50 years, SEFTECH India Private Limited has delivered benchmark-setting engineering, procurement, and construction solutions across India and global markets. Headquartered in Mumbai with a Corporate Office in New Delhi, we pair ISO 9001:2015 quality systems with integrated project management, safety protocols, and EXIM Bank / G2G execution.'}
            </p>
            <p className="text-slate-600 leading-relaxed">
              Certified under <strong>ISO 9001:2015</strong> (Certificate No. E8-1621, valid May 10,
              2025 – May 09, 2028), SEFTECH executes complex turnkey mandates spanning Electrical Power
              &amp; Solar, Transmission Lines, Railways, Sugar &amp; Cement Plants, Oil &amp; LPG
              Terminals, Agro-Processing, and Public Infrastructure.
            </p>
          </div>
          <div className="lg:col-span-5">
            <div className="border border-slate-200 p-2 rounded-sm bg-slate-50">
              <img
                src="/images/projects/seychelles-unveiling.jpg"
                alt="SEFTECH Seychelles Project Inauguration"
                className="w-full aspect-[4/3] object-cover"
              />
              <p className="p-3 text-xs text-slate-600">
                Plaque unveiling during official handover of Indian-assisted Solar PV project in
                Seychelles.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission, Belief, Responsibility */}
      <section className="py-16 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white border border-slate-200 p-6 rounded-sm">
            <div className="p-2.5 bg-teal-50 text-teal-700 w-fit rounded-sm mb-4">
              <Target className="h-5 w-5" />
            </div>
            <h3 className="font-heading text-lg font-bold text-navy-900 mb-2">Our Mission</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              {sections.mission ||
                'To emerge as a global leader in project management and infrastructure development and to achieve excellence through best practices across every sector SEFTECH operates in.'}
            </p>
          </div>

          <div className="bg-white border border-slate-200 p-6 rounded-sm">
            <div className="p-2.5 bg-teal-50 text-teal-700 w-fit rounded-sm mb-4">
              <HeartHandshake className="h-5 w-5" />
            </div>
            <h3 className="font-heading text-lg font-bold text-navy-900 mb-2">Our Belief</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              {sections.belief ||
                'We do not succeed unless our customers do. Beginning with fabrication and advancing into multi-sector turnkey EPC execution, we foster long-term partnerships that transcend typical client relationships.'}
            </p>
          </div>

          <div className="bg-white border border-slate-200 p-6 rounded-sm">
            <div className="p-2.5 bg-teal-50 text-teal-700 w-fit rounded-sm mb-4">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <h3 className="font-heading text-lg font-bold text-navy-900 mb-2">Responsibility</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              {sections.responsibility ||
                'Our integrated project management systems and rigorous safety protocols define our work—ensuring occupational health, environmental stewardship, and infrastructure built to stand the test of time.'}
            </p>
          </div>
        </div>
      </section>

      {/* Roles We Play */}
      <section className="py-16 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <span className="text-xs font-bold uppercase tracking-widest text-teal-600">
              Multi-Disciplinary Model
            </span>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-navy-900 mt-1">
              Our Roles Across the Project Lifecycle
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {roles.map((role) => (
              <div
                key={role}
                className="flex items-center gap-3 p-4 border border-slate-200 rounded-sm bg-slate-50"
              >
                <Compass className="h-5 w-5 text-teal-600 shrink-0" />
                <span className="font-heading font-semibold text-navy-900 text-sm">{role}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Global Footprint */}
      <section className="py-16 bg-navy-900 text-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 space-y-4">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-teal-400">
              <Globe2 className="h-4 w-4" />
              <span>Global Presence</span>
            </span>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-white">
              India, Africa &amp; Indian Ocean Footprint
            </h2>
            <p className="text-sm text-slate-300 leading-relaxed">
              Working alongside consortium partners and sovereign agencies, SEFTECH bridges Indian
              engineering strength with emerging infrastructure needs across multiple continents.
            </p>
            <img
              src="/images/hero/world-map-white.png"
              alt="SEFTECH global footprint map"
              loading="lazy"
              className="w-full max-w-sm opacity-75 pt-2"
            />
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {GLOBAL_MARKETS.map((m) => (
              <div key={m.region} className="bg-navy-800/80 border border-navy-700 p-4 rounded-sm">
                <h3 className="font-heading text-base font-bold text-teal-400 flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                  <span>{m.region}</span>
                </h3>
                <p className="mt-1.5 text-xs text-slate-200 leading-relaxed">{m.focus}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Memberships */}
      <section className="py-14 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-teal-600 mb-2">
              <Award className="h-4 w-4" />
              <span>Memberships &amp; Recognition</span>
            </div>
            <h2 className="font-heading text-2xl font-bold text-navy-900">
              CII, PHD Chamber &amp; ISO 9001:2015 Standing
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Active member of the Confederation of Indian Industry (CII) and PHD Chamber of
              Commerce and Industry, and recipient of Bridge &amp; Roof’s Certificate of
              Appreciation (FY 2023–24).
            </p>
          </div>
          <div className="flex items-center gap-6">
            <img
              src="/images/brand/cii-logo.png"
              alt="CII"
              className="h-20 w-auto object-contain border border-slate-200 p-3 rounded-sm"
            />
            <img
              src="/images/brand/phd-chamber-logo.png"
              alt="PHD Chamber"
              className="h-20 w-auto object-contain border border-slate-200 p-3 rounded-sm"
            />
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="bg-slate-50 border-t border-slate-200 py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-heading font-semibold text-navy-900">
            Explore our commissioned and ongoing turnkey installations.
          </p>
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-teal-600 hover:bg-teal-700 text-white text-sm font-semibold rounded-sm"
          >
            <span>Browse Projects</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </>
  );
}

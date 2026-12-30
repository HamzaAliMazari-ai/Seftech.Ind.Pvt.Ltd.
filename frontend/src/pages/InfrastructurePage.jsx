import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Award, CheckCircle2, Factory, ShieldCheck, Wrench } from 'lucide-react';
import { apiRequest } from '../api/client';
import PageHeader from '../components/PageHeader';
import SEOHead from '../components/SEOHead';

const SUGAR_EQUIPMENT_GALLERY = [
  {
    imageUrl: '/images/infrastructure/sugar-mill-tandem.jpg',
    title: 'Cane Milling Tandem & Carrier',
    caption: 'Heavy cane preparation, milling house & overhead EOT crane bay',
  },
  {
    imageUrl: '/images/infrastructure/sugar-evaporation-house.jpg',
    title: 'Evaporation House',
    caption: 'Multi-effect insulated evaporator vessels & vapour piping',
  },
  {
    imageUrl: '/images/infrastructure/sugar-heat-exchanger.jpg',
    title: 'Heavy Process Equipment Fabrication',
    caption: 'Tubular juice heaters, pans & shop-tested pressure vessels',
  },
];

const GHANA_COMMISSIONS = [
  {
    imageUrl: '/images/infrastructure/ghana-komenda-sugar.jpg',
    title: 'Komenda Sugar Plant',
    meta: '1,250 TCD Sulphurless • 3 MW Cogeneration • Ministry of Trade & Industry',
    to: '/projects/komenda-sugar-factory-ghana',
  },
  {
    imageUrl: '/images/infrastructure/ghana-sugarcane-nursery.jpg',
    title: 'Sugarcane Nursery',
    meta: '125 Acres • Mechanised Farming Pilot',
    to: '/projects/komenda-sugar-factory-ghana',
  },
  {
    imageUrl: '/images/infrastructure/ghana-foreign-service-institute.jpg',
    title: 'Foreign Service Institute',
    meta: 'G+3 Turnkey Construction • Accra',
    to: '/projects/foreign-service-institute-accra-ghana',
  },
];

const TURNKEY_STAGES = [
  {
    stage: '01',
    title: 'Feasibility',
    detail: 'Site and technology selection, EIA, Techno-economic study.',
  },
  {
    stage: '02',
    title: 'Engineering',
    detail: 'Process design, Detailed engineering, Drawings for approval.',
  },
  {
    stage: '03',
    title: 'Manufacture',
    detail: 'In-group fabrication of critical equipment and structures.',
  },
  {
    stage: '04',
    title: 'Construction',
    detail: 'Civil, Structural, Mechanical, Electrical and Piping.',
  },
  {
    stage: '05',
    title: 'Commissioning',
    detail: 'Trials, Performance run, Training and Handover.',
  },
  {
    stage: '06',
    title: 'Aftercare',
    detail: 'Operations support, Maintenance and Spares.',
  },
];

const DEFAULT_INFRA = {
  eyebrow: 'Heavy Engineering & Fabrication',
  headline: 'We Do Not Buy Our Heavy Plant. We Make It.',
  descriptionPrimary:
    'Critical machinery and heavy equipment for our turnkey plants are engineered, fabricated, and quality-tested.',
  descriptionSecondary:
    'One group owns the drawing, the weld, shop inspection, and site commissioning. That is how project schedules hold, quality stays uncompromised, and critical spares remain supported decades after handover.',
  executionHighlight:
    'One Contractor, Concept to Commissioning — Feasibility, Detail Engineering, Heavy Equipment Fabrication, Site Erection, Testing, Commissioning & Aftercare Spares.',
  stats: [
    { value: '1978', label: 'Fabricating Since' },
    { value: '100 MT', label: 'Single-Piece Handled' },
    { value: 'ASME U', label: "National Board 'R' Standards" },
    { value: 'ISO 9001', label: 'Certified QMS (2025–2028)' },
  ],
  approvals: [
    'Toyo Engineers',
    'F.L. Schmidt',
    'Foster Wheeler',
    'Andritz Hydro',
    'Humboldt Wedag',
    'ABB Lummus',
    'Technip',
    'Larsen & Toubro',
    'Alstom Projects',
    'Directorate of Boilers',
    'Controller of Explosives',
    'Ministry of Railways (RDSO)',
    'Bureau Veritas',
    'Bax Counsel',
    'Engineers India Ltd. (EIL)',
    'BARC',
  ],
  workshopMachinery: [
    '1000-Ton Hydraulic Press',
    'Plate Bending Machine (100 mm Thick × 3 m Width)',
    'CNC Profile Cutting (up to 250 mm)',
    'Submerged Arc Welding (SAW) Machines with Rotators',
    'Horizontal Boring Machine',
    'Dedicated Heat Treatment Shop',
    'Industrial Painting & Surface Coating Shop',
  ],
  productRange: [
    'Boilers, Pressure Vessels, LPG Bullets & Horton Spheres',
    'Heavy & Medium Steel Structures and Bridges',
    'Reactors, Distillation Columns & Heat Exchangers',
    'Hydro Plant Distributors, Casings & Housings',
    'Bunkers, Stacks & Towers',
    'Tankages, LPG & Oil Terminals, and Cryogenic Vessels',
    'Electrical Distribution Towers',
    'Cement Kilns & Machinery',
    'Sugar Plant Machinery',
    'Cross-Country Fabricated Pipelines',
  ],
  certifications: [
    {
      standard: 'ISO 9001:2015 (SEFTECH India Pvt. Ltd.)',
      scope:
        'Quality Management System — Cert. No. E8-1621 (IIC / IVCB Europe), Current Issue: May 10, 2025 – May 09, 2028',
    },
    {
      standard: 'Bridge & Roof Co. (India) Ltd. — Certificate of Appreciation',
      scope:
        'Dated June 1, 2024 — Highest Turnover in South Zone for FY 2023-24 (IOCL Lube Oil Project, Chennai)',
    },
    {
      standard: "ASME 'U' & National Board 'R' / HSE Standards",
      scope:
        'Code-compliant pressure vessel fabrication alongside occupational health, safety & environmental management protocols.',
    },
  ],
};

export default function InfrastructurePage() {
  const [page, setPage] = useState(null);

  useEffect(() => {
    apiRequest('/api/public/pages/infrastructure')
      .then((res) => setPage(res.page))
      .catch(() => { });
  }, []);

  const info = { ...DEFAULT_INFRA, ...(page?.sections || {}) };

  return (
    <>
      <SEOHead
        title="Infrastructure, Heavy Engineering & Capabilities"
        description="We do not buy our Heavy Plant. We make it. Explore SEFTECH in-house heavy fabrication capabilities, workshop machinery, ASME U / ISO 9001:2015 quality, and sugar plant track record."
      />
      <PageHeader
        title={page?.heroTitle || 'Heavy Engineering, Fabrication & Quality Infrastructure'}
        subtitle={
          page?.heroSubtitle ||
          'We do not buy our Heavy Plant. We make it—backed by ISO 9001:2015 certification, a 60+ engineering workforce, and in-house heavy fabrication since 1978.'
        }
        breadcrumbs={[{ label: 'Infrastructure & Capabilities' }]}
        backgroundImage="/images/projects/komenda-evaporators.jpg"
      />

      {/* Heavy Engineering Overview */}
      <section className="py-16 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7 space-y-5">
            <span className="text-xs font-bold uppercase tracking-widest text-teal-600">
              {info.eyebrow}
            </span>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-navy-900">
              {info.headline}
            </h2>
            <p className="text-slate-600 leading-relaxed">{info.descriptionPrimary}</p>
            <p className="text-slate-600 leading-relaxed">{info.descriptionSecondary}</p>
            <div className="flex items-start gap-2.5 p-4 bg-slate-50 border border-slate-200 rounded-sm text-sm text-slate-700">
              <ShieldCheck className="h-4 w-4 text-teal-600 shrink-0 mt-1" />
              <span>{info.executionHighlight}</span>
            </div>
          </div>

          <div className="lg:col-span-5 grid grid-cols-2 gap-4">
            {(info.stats || DEFAULT_INFRA.stats).map((stat) => (
              <div
                key={stat.label}
                className="border border-slate-200 p-5 rounded-sm bg-navy-900 text-white"
              >
                <p className="text-2xl font-heading font-bold text-teal-400 tabular-nums">
                  {stat.value}
                </p>
                <p className="text-xs text-slate-300 mt-1">{stat.label}</p>
              </div>
            ))}
            <div className="col-span-2 border border-slate-200 p-5 rounded-sm bg-slate-50">
              <p className="text-xs font-bold uppercase tracking-wider text-teal-700 mb-1">
                Accountable Turnkey Execution
              </p>
              <p className="text-sm font-semibold text-navy-900">
                Design, Heavy Fabrication, Construction &amp; Aftercare Under One Roof
              </p>
              <p className="text-xs text-slate-600 mt-1">
                60+ core engineers &amp; technical specialists supporting pan-India and international
                EXIM Bank / G2G projects.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Workshop Machinery & Range of Products */}
      <section className="py-16 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white border border-slate-200 p-7 rounded-sm">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-teal-600 mb-2">
              <Wrench className="h-4 w-4" />
              <span>Fabrication of Carbon Steel, Alloy Steel &amp; Metals</span>
            </div>
            <h3 className="font-heading text-xl font-bold text-navy-900 mb-5">
              Key Workshop Machinery &amp; Facilities
            </h3>
            <ul className="space-y-3">
              {info.workshopMachinery.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm text-slate-700 pb-2.5 border-b border-slate-100 last:border-b-0"
                >
                  <CheckCircle2 className="h-4 w-4 text-teal-600 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-white border border-slate-200 p-7 rounded-sm">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-teal-600 mb-2">
              <Factory className="h-4 w-4" />
              <span>Heavy Equipment Output</span>
            </div>
            <h3 className="font-heading text-xl font-bold text-navy-900 mb-5">
              Range of Fabricated Products
            </h3>
            <ul className="space-y-3">
              {info.productRange.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm text-slate-700 pb-2.5 border-b border-slate-100 last:border-b-0"
                >
                  <CheckCircle2 className="h-4 w-4 text-teal-600 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Approvals & Certifications */}
      <section className="py-16 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-teal-600 mb-2">
              <Award className="h-4 w-4" />
              <span>Vendor Pre-Qualifications</span>
            </div>
            <h3 className="font-heading text-2xl font-bold text-navy-900 mb-5">
              Approved for Fabrication of Vessels, Tanks, Bunkers &amp; Machinery By
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {info.approvals.map((org) => (
                <div
                  key={org}
                  className="p-3 bg-slate-50 border border-slate-200 rounded-sm text-xs sm:text-sm font-semibold text-navy-900"
                >
                  {org}
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-teal-600 mb-2">
              <ShieldCheck className="h-4 w-4" />
              <span>Certifications &amp; Awards</span>
            </div>
            <h3 className="font-heading text-2xl font-bold text-navy-900 mb-5">
              Quality, Safety &amp; Appreciation Records
            </h3>
            <div className="space-y-3">
              {info.certifications.map((cert) => (
                <div
                  key={cert.standard}
                  className="p-4 border border-slate-200 rounded-sm bg-slate-50"
                >
                  <p className="font-heading font-bold text-navy-900 text-sm">{cert.standard}</p>
                  <p className="text-xs text-slate-600 mt-1 leading-relaxed">{cert.scope}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Sugar & Cogeneration + Republic of Ghana Commissions */}
      <section className="py-16 bg-slate-50 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          {/* Sugar & Cogeneration (PDF Page 4) */}
          <div className="space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
              <div className="lg:col-span-7">
                <span className="text-xs font-bold uppercase tracking-widest text-teal-600">
                  Sugar &amp; Cogeneration
                </span>
                <h2 className="font-heading text-2xl sm:text-3xl font-bold text-navy-900 mt-1">
                  Cane In. Sugar, Power and Fuel Out.
                </h2>
                <p className="mt-2.5 text-sm text-slate-600 leading-relaxed max-w-2xl">
                  A sugar plant is not one product. Bagasse fires the boilers and powers the mill.
                  Molasses becomes ethanol. Filter cake returns to the field—with 1,250 to 10,000
                  TCD greenfield and brownfield capabilities across 22 co-operative, state, and
                  sovereign complexes.
                </p>
              </div>
              <div className="lg:col-span-5 grid grid-cols-3 gap-3">
                <div className="bg-white border border-slate-200 p-3.5 rounded-sm">
                  <span className="block text-[10px] font-bold uppercase tracking-wider text-teal-700">
                    Capacity
                  </span>
                  <span className="text-sm font-heading font-bold text-navy-900 tabular-nums">
                    1,250–10,000 TCD
                  </span>
                </div>
                <div className="bg-white border border-slate-200 p-3.5 rounded-sm">
                  <span className="block text-[10px] font-bold uppercase tracking-wider text-teal-700">
                    Scope
                  </span>
                  <span className="text-sm font-heading font-bold text-navy-900">
                    Green &amp; Brownfield
                  </span>
                </div>
                <div className="bg-white border border-slate-200 p-3.5 rounded-sm">
                  <span className="block text-[10px] font-bold uppercase tracking-wider text-teal-700">
                    Integrated
                  </span>
                  <span className="text-sm font-heading font-bold text-navy-900">
                    Bagasse Cogen
                  </span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {SUGAR_EQUIPMENT_GALLERY.map((item) => (
                <div
                  key={item.title}
                  className="bg-white border border-slate-200 rounded-sm overflow-hidden group"
                >
                  <div className="aspect-[4/3] overflow-hidden bg-slate-100">
                    <img
                      src={item.imageUrl}
                      alt={item.title}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                    />
                  </div>
                  <div className="p-4">
                    <h3 className="font-heading text-sm font-bold text-navy-900">{item.title}</h3>
                    <p className="text-xs text-slate-600 mt-1">{item.caption}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Republic of Ghana: Built to Serve a Nation (PDF Page 6) */}
          <div className="pt-10 border-t border-slate-200 space-y-6">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-widest text-teal-600">
                  Republic of Ghana
                </span>
                <h2 className="font-heading text-2xl sm:text-3xl font-bold text-navy-900 mt-1">
                  Built to Serve a Nation
                </h2>
              </div>
              <p className="text-sm text-slate-600 max-w-md leading-relaxed">
                Three commissions for the Government of Ghana: a turnkey Sugar complex, its
                mechanised Cane nursery, and a Diplomatic institute in Accra.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {GHANA_COMMISSIONS.map((card) => (
                <Link
                  key={card.title}
                  to={card.to}
                  className="group relative aspect-[4/3] bg-navy-950 rounded-sm overflow-hidden border border-slate-200"
                >
                  <img
                    src={card.imageUrl}
                    alt={card.title}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-950/90 via-navy-950/35 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-heading text-lg font-bold text-white">{card.title}</h3>
                      <ArrowUpRight className="h-4 w-4 text-teal-400 shrink-0 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </div>
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-teal-300 mt-1 leading-relaxed">
                      {card.meta}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Turnkey Solutions (PDF Page 10) */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-teal-600">
                End-to-End Delivery
              </span>
              <h2 className="font-heading text-2xl sm:text-3xl font-bold text-navy-900 mt-1">
                Turnkey Solutions
              </h2>
            </div>
            <p className="text-sm text-slate-600 max-w-md leading-relaxed">
              Six stages, one contract, one party answerable for the result. No handoffs between
              vendors, and no gaps to fall through.
            </p>
          </div>

          <div className="aspect-[21/9] w-full bg-slate-100 border border-slate-200 rounded-sm overflow-hidden">
            <img
              src="/images/infrastructure/turnkey-komenda-panorama.jpg"
              alt="Turnkey Sugar Complex Execution — Komenda, Ghana"
              loading="lazy"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-6 pt-2">
            {TURNKEY_STAGES.map((item) => (
              <div key={item.title} className="border-t-2 border-teal-600 pt-3.5 space-y-1.5">
                <span className="text-[11px] font-bold uppercase tracking-widest text-teal-600 tabular-nums">
                  Stage {item.stage}
                </span>
                <h3 className="font-heading text-base font-bold text-navy-900">{item.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

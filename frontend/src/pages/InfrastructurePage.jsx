import { useEffect, useState } from 'react';
import { Award, CheckCircle2, Factory, ShieldCheck, Wrench } from 'lucide-react';
import { apiRequest } from '../api/client';
import { FALLBACK_SUGAR_PLANTS } from '../data/fallbackData';
import PageHeader from '../components/PageHeader';
import SEOHead from '../components/SEOHead';

const DEFAULT_INFRA = {
  eyebrow: 'Heavy Engineering & Fabrication',
  headline: 'We Do Not Buy Our Heavy Plant. We Make It.',
  descriptionPrimary:
    'Critical machinery and heavy equipment for our turnkey plants are engineered, fabricated, and quality-tested in-house under SEFTECH—not brokered from a third party’s order book.',
  descriptionSecondary:
    'One team owns the drawing, the weld, shop inspection, and site commissioning. That is how delivery schedules hold, quality stays uncompromised, and critical spares remain supported decades after handover.',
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
  const [sugarPlants, setSugarPlants] = useState(FALLBACK_SUGAR_PLANTS);

  useEffect(() => {
    apiRequest('/api/public/pages/infrastructure')
      .then((res) => setPage(res.page))
      .catch(() => {});
    apiRequest('/api/public/sugar-plants')
      .then((res) => {
        if (res.records?.length) setSugarPlants(res.records);
      })
      .catch(() => {});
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

      {/* Sugar Plants by the Group */}
      <section className="py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-8">
            <span className="text-xs font-bold uppercase tracking-widest text-teal-600">
              Sugar Industry Experience
            </span>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-navy-900 mt-1">
              Sugar Plants Delivered by the Group
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Complete turnkey and machinery execution across cooperative, state, and sovereign
              sugar plants (1,250 TCD to 10,000+ TCD capabilities).
            </p>
          </div>

          <div className="bg-white border border-slate-200 rounded-sm overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-navy-900 text-white text-xs uppercase tracking-wider">
                  <th className="py-3.5 px-4 font-semibold w-16">Sr.</th>
                  <th className="py-3.5 px-4 font-semibold">Sugar Plant / Authority</th>
                  <th className="py-3.5 px-4 font-semibold">State / Country</th>
                  <th className="py-3.5 px-4 font-semibold text-right">Capacity</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {sugarPlants.map((row) => (
                  <tr key={row.srNo} className="hover:bg-slate-50">
                    <td className="py-3 px-4 text-slate-500 tabular-nums">{row.srNo}.</td>
                    <td className="py-3 px-4 font-medium text-navy-900">{row.plantName}</td>
                    <td className="py-3 px-4 text-slate-600">{row.location}</td>
                    <td className="py-3 px-4 text-right font-semibold text-teal-700 tabular-nums">
                      {row.capacity}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </>
  );
}

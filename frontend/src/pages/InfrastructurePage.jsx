import { useEffect, useState } from 'react';
import { Award, CheckCircle2, Factory, MapPin, ShieldCheck, Wrench } from 'lucide-react';
import { apiRequest } from '../api/client';
import { FALLBACK_SUGAR_PLANTS } from '../data/fallbackData';
import PageHeader from '../components/PageHeader';
import SEOHead from '../components/SEOHead';

const DEFAULT_INFRA = {
  facilityName: 'ATV Projects India Limited',
  facilityLocation:
    'Main National Highway (NH-2) connecting Delhi – Agra – Bombay, Mathura, UP (160 km from Delhi, adjacent to railway siding)',
  area: 'Approx. 200,000 sq. meters',
  workforce: '500+ Workforce (Partner Unit) | 60+ SEFTECH Core Specialists',
  primaryCollaborator: 'Setup in collaboration with IHI of Japan',
  otherCollaborators: ['SEMT Pielstick, France', 'M Dedini, Brazil'],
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
    'Industrial Painting Shop',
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
      standard: 'OHSAS 18001:2007 & ISO 14001:2004 (Partner Facility)',
      scope: 'Occupational Health, Safety & Environmental Management at ATV Projects India Ltd.',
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
        title="Infrastructure, Certifications & Capabilities"
        description="SEFTECH ISO 9001:2015 certification, Bridge & Roof appreciation, heavy fabrication facility, workshop machinery, and sugar plant track record."
      />
      <PageHeader
        title={page?.heroTitle || 'Manufacturing, Quality & Technical Infrastructure'}
        subtitle={
          page?.heroSubtitle ||
          'Backed by ISO 9001:2015 certification, a 60+ skilled engineering workforce, and a 200,000 sq. m. heavy fabrication facility on NH-2 (Mathura).'
        }
        breadcrumbs={[{ label: 'Infrastructure & Capabilities' }]}
        backgroundImage="/images/projects/komenda-evaporators.jpg"
      />

      {/* Facility Overview */}
      <section className="py-16 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7 space-y-5">
            <span className="text-xs font-bold uppercase tracking-widest text-teal-600">
              Partner Manufacturing Unit
            </span>
            <h2 className="font-heading text-2xl sm:text-3xl font-bold text-navy-900">
              {info.facilityName}
            </h2>
            <p className="text-slate-600 leading-relaxed">
              SEFTECH’s EPC project delivery is backed by heavy machinery and allied material
              fabrication capabilities through {info.facilityName}. Strategically positioned on
              National Highway 2 with an adjacent railway siding, the complex supports heavy
              over-dimensional cargo (ODC) dispatch across India and export ports.
            </p>
            <div className="flex items-start gap-2.5 p-4 bg-slate-50 border border-slate-200 rounded-sm text-sm text-slate-700">
              <MapPin className="h-4 w-4 text-teal-600 shrink-0 mt-1" />
              <span>{info.facilityLocation}</span>
            </div>
          </div>

          <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="border border-slate-200 p-5 rounded-sm bg-navy-900 text-white">
              <p className="text-2xl font-heading font-bold text-teal-400 tabular-nums">
                {info.area}
              </p>
              <p className="text-xs text-slate-300 mt-1">Total Plant Area</p>
            </div>
            <div className="border border-slate-200 p-5 rounded-sm bg-navy-900 text-white">
              <p className="text-2xl font-heading font-bold text-teal-400 tabular-nums">
                500+ / 60+
              </p>
              <p className="text-xs text-slate-300 mt-1">Partner Shop Floor / SEFTECH Specialists</p>
            </div>
            <div className="sm:col-span-2 border border-slate-200 p-5 rounded-sm bg-slate-50">
              <p className="text-xs font-bold uppercase tracking-wider text-teal-700 mb-1">
                Technical Collaborations
              </p>
              <p className="text-sm font-semibold text-navy-900">{info.primaryCollaborator}</p>
              <p className="text-xs text-slate-600 mt-1">
                Other Collaborators: {(info.otherCollaborators || []).join(' • ')}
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

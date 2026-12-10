import { ArrowUpRight, Building2, Mail, MapPin, Phone, Printer } from 'lucide-react';
import { useSite } from '../context/SiteContext';
import PageHeader from '../components/PageHeader';
import EnquiryForm from '../components/EnquiryForm';
import SEOHead from '../components/SEOHead';

export default function ContactPage() {
  const { settings } = useSite();

  return (
    <>
      <SEOHead
        title="Contact Us"
        description="Contact SEFTECH India Pvt. Ltd. at our Registered Office in Mumbai or Corporate Office in Nehru Place, New Delhi."
      />
      <PageHeader
        title="Contact SEFTECH India Pvt. Ltd."
        subtitle="Connect with our Registered Office in Mumbai or Corporate Office in New Delhi for EPC proposals, tender collaborations, and industrial supply mandates."
        breadcrumbs={[{ label: 'Contact Us' }]}
        backgroundImage="/images/projects/seychelles-govt-rooftop.jpg"
      />

      <section className="py-16 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Contact Cards */}
          <div className="lg:col-span-5 space-y-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-teal-600">
                Office Locations
              </span>
              <h2 className="font-heading text-2xl font-bold text-navy-900 mt-1">
                Mumbai &amp; New Delhi Offices
              </h2>
            </div>

            <div className="p-5 bg-slate-50 border border-slate-200 rounded-sm flex items-start gap-3.5">
              <MapPin className="h-5 w-5 text-teal-600 shrink-0 mt-0.5" />
              <div>
                <h3 className="font-heading text-sm font-bold text-navy-900">
                  Registered Office (Mumbai)
                </h3>
                <p className="mt-1 text-sm text-slate-600 leading-relaxed">{settings.address}</p>
                {settings.mapsUrl && (
                  <a
                    href={settings.mapsUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-teal-700 hover:underline"
                  >
                    <span>Open in Google Maps</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>
            </div>

            {settings.corporateAddress && (
              <div className="p-5 bg-slate-50 border border-slate-200 rounded-sm flex items-start gap-3.5">
                <Building2 className="h-5 w-5 text-teal-600 shrink-0 mt-0.5" />
                <div>
                  <h3 className="font-heading text-sm font-bold text-navy-900">
                    Corporate Office (New Delhi)
                  </h3>
                  <p className="mt-1 text-sm text-slate-600 leading-relaxed">
                    {settings.corporateAddress}
                  </p>
                </div>
              </div>
            )}

            <div className="p-5 bg-slate-50 border border-slate-200 rounded-sm flex items-start gap-3.5">
              <Phone className="h-5 w-5 text-teal-600 shrink-0 mt-0.5" />
              <div className="space-y-1 text-sm">
                <h3 className="font-heading text-sm font-bold text-navy-900">Telephone</h3>
                <p className="text-slate-700 tabular-nums">
                  Mobile: {settings.phonePrimary}
                  {settings.phoneSecondary ? `, ${settings.phoneSecondary}` : ''}
                </p>
                {settings.landline && (
                  <p className="text-slate-600 tabular-nums">Landline: {settings.landline}</p>
                )}
              </div>
            </div>

            {settings.fax && (
              <div className="p-5 bg-slate-50 border border-slate-200 rounded-sm flex items-start gap-3.5">
                <Printer className="h-5 w-5 text-teal-600 shrink-0 mt-0.5" />
                <div className="text-sm">
                  <h3 className="font-heading text-sm font-bold text-navy-900">Fax</h3>
                  <p className="text-slate-600 tabular-nums mt-0.5">{settings.fax}</p>
                </div>
              </div>
            )}

            <div className="p-5 bg-slate-50 border border-slate-200 rounded-sm flex items-start gap-3.5">
              <Mail className="h-5 w-5 text-teal-600 shrink-0 mt-0.5" />
              <div className="text-sm">
                <h3 className="font-heading text-sm font-bold text-navy-900">Email</h3>
                <a
                  href={`mailto:${settings.email}`}
                  className="text-teal-700 font-medium hover:underline mt-0.5 inline-block"
                >
                  {settings.email}
                </a>
              </div>
            </div>
          </div>

          {/* Enquiry Form */}
          <div className="lg:col-span-7 bg-slate-50 border border-slate-200 p-6 sm:p-8 rounded-sm">
            <h2 className="font-heading text-2xl font-bold text-navy-900 mb-2">
              Project Enquiry Form
            </h2>
            <p className="text-sm text-slate-600 mb-6">
              Submit your project requirements and our engineering team will review and respond.
            </p>
            <EnquiryForm />
          </div>
        </div>
      </section>

      {/* Embedded Map */}
      <section className="bg-slate-100 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-heading text-lg font-bold text-navy-900">
              Location — Registered Office, Andheri East, Mumbai
            </h2>
            {settings.mapsUrl && (
              <a
                href={settings.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="text-xs font-semibold text-teal-700 hover:underline inline-flex items-center gap-1"
              >
                <span>View Larger Map</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            )}
          </div>
          <div className="w-full h-80 border border-slate-300 rounded-sm overflow-hidden bg-slate-200">
            <iframe
              title="SEFTECH India Pvt. Ltd. Mumbai Office Location"
              src="https://www.google.com/maps?q=Keytuo%20Chemicals%20Compound,%20Kondivita,%20Andheri%20Kurla%20Road,%20Mumbai%20400059&output=embed"
              className="w-full h-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </>
  );
}

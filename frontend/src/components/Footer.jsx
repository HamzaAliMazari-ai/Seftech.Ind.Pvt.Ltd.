import { Link, useLocation } from 'react-router-dom';
import { ArrowUpRight, FileDown, Linkedin, Mail, MapPin, Phone } from 'lucide-react';
import { useSite } from '../context/SiteContext';
import { useSmoothScroll } from '../context/SmoothScrollContext';

export default function Footer() {
  const { settings } = useSite();
  const { pathname } = useLocation();
  const { scrollToTop } = useSmoothScroll();
  const year = new Date().getFullYear();

  const handleHomeClick = () => {
    if (pathname === '/') {
      scrollToTop({ smooth: true });
    }
  };

  return (
    <footer className="bg-navy-950 text-slate-300 border-t border-navy-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Column 1: Brand & Overview */}
        <div className="space-y-4">
          <Link
            to="/"
            onClick={handleHomeClick}
            className="inline-block bg-white px-3 py-1.5 rounded-sm hover:opacity-95 transition-opacity"
          >
            <img
              src="/images/brand/logo.png"
              alt="SEFTECH India Pvt. Ltd."
              className="h-8 w-auto object-contain"
            />
          </Link>
          <p className="text-xs font-semibold uppercase tracking-wider text-teal-400">
            {settings.tagline}
          </p>
          <p className="text-sm leading-relaxed text-slate-300">{settings.footerAbout}</p>
          <div className="flex items-center gap-3 pt-1">
            {settings.linkedinUrl && (
              <a
                href={settings.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-teal-400 hover:text-white border border-navy-700 px-3 py-1.5 rounded-sm transition-colors"
              >
                <Linkedin className="h-3.5 w-3.5" />
                <span>LinkedIn</span>
              </a>
            )}
            {settings.presentationUrl && (
              <a
                href={settings.presentationUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-200 hover:text-teal-400 border border-navy-700 px-3 py-1.5 rounded-sm transition-colors"
              >
                <FileDown className="h-3.5 w-3.5" />
                <span>Profile PDF</span>
              </a>
            )}
          </div>
        </div>

        {/* Column 2: Quick Links */}
        <div>
          <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-white mb-4">
            Navigation
          </h3>
          <ul className="space-y-2.5 text-sm">
            {[
              { label: 'Home', to: '/' },
              { label: 'About Us', to: '/about' },
              { label: 'Services & Core Expertise', to: '/services' },
              { label: 'Projects Portfolio', to: '/projects' },
              { label: 'Infrastructure & Certifications', to: '/infrastructure' },
              { label: 'Contact Us', to: '/contact' },
            ].map((item) => (
              <li key={item.to}>
                <Link
                  to={item.to}
                  onClick={item.to === '/' ? handleHomeClick : undefined}
                  className="text-slate-300 hover:text-teal-400 transition-colors"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 3: Project Sectors */}
        <div>
          <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-white mb-4">
            Core Sectors
          </h3>
          <ul className="space-y-2.5 text-sm">
            {[
              { label: 'Power, T&D & Solar', to: '/projects?category=POWER' },
              { label: 'Sugar & Cement Plants', to: '/projects?category=INDUSTRIAL_PLANT' },
              { label: 'Railways & Infrastructure', to: '/projects?category=INFRASTRUCTURE' },
              { label: 'Agriculture & Food Processing', to: '/projects?category=AGRICULTURE' },
              { label: 'Terminals, Tankages & Mining', to: '/projects?category=CHEMICALS_MINING' },
            ].map((item) => (
              <li key={item.to}>
                <Link
                  to={item.to}
                  onClick={item.to === '/' ? handleHomeClick : undefined}
                  className="text-slate-300 hover:text-teal-400 transition-colors"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Column 4: Registered & Corporate Offices */}
        <div>
          <h3 className="font-heading text-sm font-semibold uppercase tracking-wider text-white mb-4">
            Our Offices
          </h3>
          <ul className="space-y-3 text-sm">
            <li className="flex items-start gap-2.5">
              <MapPin className="h-4 w-4 text-teal-400 shrink-0 mt-0.5" />
              <div>
                <span className="block text-[11px] font-semibold uppercase tracking-wider text-teal-400">
                  Registered Office (Mumbai)
                </span>
                <span className="text-xs leading-relaxed text-slate-300">{settings.address}</span>
              </div>
            </li>
            {settings.corporateAddress && (
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-teal-400 shrink-0 mt-0.5" />
                <div>
                  <span className="block text-[11px] font-semibold uppercase tracking-wider text-teal-400">
                    Corporate Office (New Delhi)
                  </span>
                  <span className="text-xs leading-relaxed text-slate-300">
                    {settings.corporateAddress}
                  </span>
                </div>
              </li>
            )}
            <li className="flex items-start gap-2.5">
              <Phone className="h-4 w-4 text-teal-400 shrink-0 mt-0.5" />
              <div className="space-y-0.5 tabular-nums">
                <a href={`tel:${settings.phonePrimary}`} className="block hover:text-teal-400">
                  {settings.phonePrimary}
                  {settings.phoneSecondary ? ` / ${settings.phoneSecondary}` : ''}
                </a>
                {settings.landline && (
                  <p className="text-xs text-slate-400">Tel: {settings.landline}</p>
                )}
              </div>
            </li>
            <li className="flex items-center gap-2.5">
              <Mail className="h-4 w-4 text-teal-400 shrink-0" />
              <a href={`mailto:${settings.email}`} className="hover:text-teal-400">
                {settings.email}
              </a>
            </li>
            {settings.mapsUrl && (
              <li className="pt-1">
                <a
                  href={settings.mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-teal-400 hover:text-white uppercase tracking-wider"
                >
                  <span>Mumbai Office Directions</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </li>
            )}
          </ul>
        </div>
      </div>

      <div className="border-t border-navy-800/80 bg-navy-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-400">
          <p>
            &copy; {year} {settings.companyName} All rights reserved.
          </p>
          <p>
            Est. {settings.incorporatedYear} • ISO 9001:2015 Certified EPC Company
          </p>
        </div>
      </div>
    </footer>
  );
}

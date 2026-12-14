import { useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import {
  ChevronDown,
  FileDown,
  Linkedin,
  Mail,
  Menu,
  Phone,
  X,
} from 'lucide-react';
import { useSite } from '../context/SiteContext';
import { useSmoothScroll } from '../context/SmoothScrollContext';

const PROJECT_SUBLINKS = [
  { label: 'All Projects', to: '/projects' },
  { label: 'Power & Renewable Energy', to: '/projects?category=POWER' },
  { label: 'Industrial & Sugar Plants', to: '/projects?category=INDUSTRIAL_PLANT' },
  { label: 'Infrastructure & Railways', to: '/projects?category=INFRASTRUCTURE' },
  { label: 'Agriculture & Agro-Processing', to: '/projects?category=AGRICULTURE' },
  { label: 'Chemicals, Tankages & Mining', to: '/projects?category=CHEMICALS_MINING' },
];

export default function Navbar() {
  const { settings } = useSite();
  const { pathname } = useLocation();
  const { scrollToTop } = useSmoothScroll();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [projectsOpen, setProjectsOpen] = useState(false);

  const handleHomeClick = () => {
    setMobileOpen(false);
    if (pathname === '/') {
      scrollToTop({ smooth: true });
    }
  };

  const navLinkClass = ({ isActive }) =>
    `text-sm font-medium transition-colors py-2 ${
      isActive ? 'text-teal-600' : 'text-navy-900 hover:text-teal-600'
    }`;

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-slate-200">
      {/* Top Corporate Utility Bar */}
      <div className="bg-navy-900 text-slate-200 text-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4 sm:gap-6 truncate">
            <a
              href={`tel:${settings.phonePrimary}`}
              className="inline-flex items-center gap-1.5 hover:text-teal-400 transition-colors"
            >
              <Phone className="h-3.5 w-3.5 text-teal-400 shrink-0" />
              <span className="tabular-nums">{settings.phonePrimary}</span>
              {settings.phoneSecondary && (
                <span className="hidden md:inline tabular-nums">/ {settings.phoneSecondary}</span>
              )}
            </a>
            <a
              href={`mailto:${settings.email}`}
              className="hidden sm:inline-flex items-center gap-1.5 hover:text-teal-400 transition-colors"
            >
              <Mail className="h-3.5 w-3.5 text-teal-400 shrink-0" />
              <span>{settings.email}</span>
            </a>
          </div>
          <div className="flex items-center gap-4 shrink-0">
            <span className="hidden lg:inline text-slate-400">
              Incorporated {settings.incorporatedYear} • Mumbai, India
            </span>
            {settings.presentationUrl && (
              <a
                href={settings.presentationUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 text-teal-400 hover:text-white transition-colors font-medium"
              >
                <FileDown className="h-3.5 w-3.5" />
                <span>Corporate Presentation</span>
              </a>
            )}
            {settings.linkedinUrl && (
              <a
                href={settings.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="SEFTECH LinkedIn"
                className="hover:text-teal-400 transition-colors"
              >
                <Linkedin className="h-3.5 w-3.5" />
              </a>
            )}
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-3 shrink-0" onClick={handleHomeClick}>
          <img
            src="/images/brand/logo.png"
            alt="SEFTECH India Pvt. Ltd."
            className="h-10 w-auto object-contain"
          />
        </Link>

        {/* Desktop Links */}
        <nav className="hidden lg:flex items-center gap-7" aria-label="Primary Navigation">
          <NavLink to="/" end className={navLinkClass} onClick={handleHomeClick}>
            Home
          </NavLink>
          <NavLink to="/about" className={navLinkClass}>
            About Us
          </NavLink>
          <NavLink to="/services" className={navLinkClass}>
            Services &amp; Expertise
          </NavLink>

          <div
            className="relative group"
            onMouseEnter={() => setProjectsOpen(true)}
            onMouseLeave={() => setProjectsOpen(false)}
          >
            <NavLink
              to="/projects"
              className={({ isActive }) =>
                `inline-flex items-center gap-1 text-sm font-medium py-2 transition-colors ${
                  isActive ? 'text-teal-600' : 'text-navy-900 hover:text-teal-600'
                }`
              }
            >
              <span>Projects</span>
              <ChevronDown className="h-3.5 w-3.5" />
            </NavLink>
            {projectsOpen && (
              <div className="absolute left-0 top-full w-64 bg-white border border-slate-200 shadow-card rounded-sm py-1.5 z-50">
                {PROJECT_SUBLINKS.map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    onClick={() => setProjectsOpen(false)}
                    className="block px-4 py-2 text-sm text-slate-700 hover:bg-navy-50 hover:text-teal-700 transition-colors"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <NavLink to="/infrastructure" className={navLinkClass}>
            Infrastructure
          </NavLink>
          <NavLink to="/contact" className={navLinkClass}>
            Contact Us
          </NavLink>
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <Link
            to="/contact"
            className="inline-flex items-center justify-center px-4 py-2 text-sm font-semibold text-white bg-teal-600 hover:bg-teal-700 rounded-sm transition-colors"
          >
            Enquiry Now
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="lg:hidden p-2 text-navy-900 hover:bg-slate-100 rounded-sm"
          aria-label="Toggle Menu"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white px-4 py-4 space-y-1">
          {[
            { label: 'Home', to: '/' },
            { label: 'About Us', to: '/about' },
            { label: 'Services & Expertise', to: '/services' },
            { label: 'Projects Portfolio', to: '/projects' },
            { label: 'Infrastructure & Capabilities', to: '/infrastructure' },
            { label: 'Contact Us', to: '/contact' },
          ].map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              onClick={() => (item.to === '/' ? handleHomeClick() : setMobileOpen(false))}
              className={({ isActive }) =>
                `block px-3 py-2.5 text-sm font-medium rounded-sm ${
                  isActive ? 'bg-teal-50 text-teal-700' : 'text-navy-900 hover:bg-slate-50'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
          <div className="pt-3 border-t border-slate-100">
            <Link
              to="/contact"
              onClick={() => (item.to === '/' ? handleHomeClick() : setMobileOpen(false))}
              className="block w-full text-center px-4 py-2.5 text-sm font-semibold text-white bg-teal-600 hover:bg-teal-700 rounded-sm"
            >
              Enquiry Now
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

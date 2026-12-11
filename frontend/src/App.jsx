import { lazy, Suspense, useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { HelmetProvider } from 'react-helmet-async';
import { SiteProvider } from './context/SiteContext';
import { AuthProvider } from './context/AuthContext';
import { SmoothScrollProvider, useSmoothScroll } from './context/SmoothScrollContext';
import PublicLayout from './components/PublicLayout';
import AdminLayout from './components/AdminLayout';
import ProtectedRoute from './components/ProtectedRoute';

const HomePage = lazy(() => import('./pages/HomePage'));
const AboutPage = lazy(() => import('./pages/AboutPage'));
const ServicesPage = lazy(() => import('./pages/ServicesPage'));
const ServiceDetailPage = lazy(() => import('./pages/ServiceDetailPage'));
const ProjectsPage = lazy(() => import('./pages/ProjectsPage'));
const ProjectDetailPage = lazy(() => import('./pages/ProjectDetailPage'));
const InfrastructurePage = lazy(() => import('./pages/InfrastructurePage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));

const AdminLoginPage = lazy(() => import('./pages/admin/AdminLoginPage'));
const AdminDashboardPage = lazy(() => import('./pages/admin/AdminDashboardPage'));
const AdminPagesPage = lazy(() => import('./pages/admin/AdminPagesPage'));
const AdminServicesPage = lazy(() => import('./pages/admin/AdminServicesPage'));
const AdminProjectsPage = lazy(() => import('./pages/admin/AdminProjectsPage'));
const AdminEnquiriesPage = lazy(() => import('./pages/admin/AdminEnquiriesPage'));
const AdminSettingsPage = lazy(() => import('./pages/admin/AdminSettingsPage'));

function ScrollToTop() {
  const { pathname } = useLocation();
  const { scrollToTop } = useSmoothScroll();
  useEffect(() => {
    scrollToTop();
  }, [pathname, scrollToTop]);
  return null;
}

function Loader() {
  return (
    <div className="min-h-[50vh] flex items-center justify-center text-sm text-slate-500">
      Loading...
    </div>
  );
}

export default function App() {
  return (
    <HelmetProvider>
      <AuthProvider>
        <SiteProvider>
          <SmoothScrollProvider>
            <BrowserRouter>
              <ScrollToTop />
              <Suspense fallback={<Loader />}>
                <Routes>
                  <Route element={<PublicLayout />}>
                    <Route path="/" element={<HomePage />} />
                    <Route path="/about" element={<AboutPage />} />
                    <Route path="/services" element={<ServicesPage />} />
                    <Route path="/services/:slug" element={<ServiceDetailPage />} />
                    <Route path="/projects" element={<ProjectsPage />} />
                    <Route path="/projects/:slug" element={<ProjectDetailPage />} />
                    <Route path="/infrastructure" element={<InfrastructurePage />} />
                    <Route path="/contact" element={<ContactPage />} />
                  </Route>

                  <Route path="/admin/login" element={<AdminLoginPage />} />
                  <Route
                    path="/admin"
                    element={
                      <ProtectedRoute>
                        <AdminLayout />
                      </ProtectedRoute>
                    }
                  >
                    <Route index element={<AdminDashboardPage />} />
                    <Route path="pages" element={<AdminPagesPage />} />
                    <Route path="services" element={<AdminServicesPage />} />
                    <Route path="projects" element={<AdminProjectsPage />} />
                    <Route path="enquiries" element={<AdminEnquiriesPage />} />
                    <Route path="settings" element={<AdminSettingsPage />} />
                  </Route>
                </Routes>
              </Suspense>
            </BrowserRouter>
          </SmoothScrollProvider>
        </SiteProvider>
      </AuthProvider>
    </HelmetProvider>
  );
}

import { Suspense, lazy, useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { ErrorBoundary } from './components/ErrorBoundary';
import { SiteHeader } from './components/SiteHeader';
import { SiteFooter } from './components/SiteFooter';
import { SiteProvider } from './context/SiteContext';

// Lazy-loaded independent route modules for fast initial load & low-bandwidth friendliness
const HomePage = lazy(() => import('./pages/HomePage').then((m) => ({ default: m.HomePage })));
const AboutPage = lazy(() => import('./pages/AboutPage').then((m) => ({ default: m.AboutPage })));
const OurStoryPage = lazy(() => import('./pages/about/OurStoryPage').then((m) => ({ default: m.OurStoryPage })));
const MissionVisionPage = lazy(() => import('./pages/about/MissionVisionPage').then((m) => ({ default: m.MissionVisionPage })));
const LeadershipPage = lazy(() => import('./pages/about/LeadershipPage').then((m) => ({ default: m.LeadershipPage })));
const GovernancePage = lazy(() => import('./pages/about/GovernancePage').then((m) => ({ default: m.GovernancePage })));
const LocationsPage = lazy(() => import('./pages/about/LocationsPage').then((m) => ({ default: m.LocationsPage })));

const ProgrammesPage = lazy(() => import('./pages/ProgrammesPage').then((m) => ({ default: m.ProgrammesPage })));
const ProgrammeDetailPage = lazy(() => import('./pages/ProgrammeDetailPage').then((m) => ({ default: m.ProgrammeDetailPage })));

const ImpactPage = lazy(() => import('./pages/ImpactPage').then((m) => ({ default: m.ImpactPage })));
const NewsPage = lazy(() => import('./pages/NewsPage').then((m) => ({ default: m.NewsPage })));
const NewsDetailPage = lazy(() => import('./pages/NewsDetailPage').then((m) => ({ default: m.NewsDetailPage })));
const EventsPage = lazy(() => import('./pages/EventsPage').then((m) => ({ default: m.EventsPage })));
const EventDetailPage = lazy(() => import('./pages/EventDetailPage').then((m) => ({ default: m.EventDetailPage })));
const ContactPage = lazy(() => import('./pages/ContactPage').then((m) => ({ default: m.ContactPage })));

const DonatePage = lazy(() => import('./pages/involved/DonatePage').then((m) => ({ default: m.DonatePage })));
const VolunteerPage = lazy(() => import('./pages/involved/VolunteerPage').then((m) => ({ default: m.VolunteerPage })));
const PartnersPage = lazy(() => import('./pages/involved/PartnersPage').then((m) => ({ default: m.PartnersPage })));
const SponsorPage = lazy(() => import('./pages/involved/SponsorPage').then((m) => ({ default: m.SponsorPage })));
const CareersPage = lazy(() => import('./pages/involved/CareersPage').then((m) => ({ default: m.CareersPage })));
const GetInvolvedPage = lazy(() => import('./pages/GetInvolvedPage').then((m) => ({ default: m.GetInvolvedPage })));

const ResourcesPage = lazy(() => import('./pages/ResourcesPage').then((m) => ({ default: m.ResourcesPage })));
const AnnualReportsPage = lazy(() => import('./pages/resources/AnnualReportsPage').then((m) => ({ default: m.AnnualReportsPage })));
const PublicationsPage = lazy(() => import('./pages/resources/PublicationsPage').then((m) => ({ default: m.PublicationsPage })));

const PoliciesPage = lazy(() => import('./pages/accountability/PoliciesPage').then((m) => ({ default: m.PoliciesPage })));
const PrivacyPolicyPage = lazy(() => import('./pages/accountability/PrivacyPolicyPage').then((m) => ({ default: m.PrivacyPolicyPage })));
const SafeguardingPage = lazy(() => import('./pages/accountability/SafeguardingPage').then((m) => ({ default: m.SafeguardingPage })));
const ReportConcernPage = lazy(() => import('./pages/accountability/ReportConcernPage').then((m) => ({ default: m.ReportConcernPage })));
const AccountabilityPage = lazy(() => import('./pages/AccountabilityPage').then((m) => ({ default: m.AccountabilityPage })));

const LoginPage = lazy(() => import('./pages/LoginPage').then((m) => ({ default: m.LoginPage })));
const AdminPage = lazy(() => import('./pages/AdminPage').then((m) => ({ default: m.AdminPage })));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage })));

function ScrollManager() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function PageFallback() {
  return (
    <div className="min-h-[50vh] flex items-center justify-center bg-[#F5F7FA] text-sm text-slate-500">
      Loading page...
    </div>
  );
}

function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col bg-[#F5F7FA] text-[#102B46]">
      <SiteHeader />
      <main id="main-content" className="flex-1">
        <Suspense fallback={<PageFallback />}>{children}</Suspense>
      </main>
      <SiteFooter />
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <SiteProvider>
        <BrowserRouter>
          <ScrollManager />
          <Routes>
            {/* Main pages */}
            <Route path="/" element={<PublicLayout><HomePage /></PublicLayout>} />
            <Route path="/about" element={<PublicLayout><AboutPage /></PublicLayout>} />
            <Route path="/programmes" element={<PublicLayout><ProgrammesPage /></PublicLayout>} />
            <Route path="/impact" element={<PublicLayout><ImpactPage /></PublicLayout>} />
            <Route path="/news" element={<PublicLayout><NewsPage /></PublicLayout>} />
            <Route path="/news/:slug" element={<PublicLayout><NewsDetailPage /></PublicLayout>} />
            <Route path="/events" element={<PublicLayout><EventsPage /></PublicLayout>} />
            <Route path="/events/:id" element={<PublicLayout><EventDetailPage /></PublicLayout>} />
            <Route path="/contact" element={<PublicLayout><ContactPage /></PublicLayout>} />

            {/* About Us subpages */}
            <Route path="/about/our-story" element={<PublicLayout><OurStoryPage /></PublicLayout>} />
            <Route path="/about/mission-vision" element={<PublicLayout><MissionVisionPage /></PublicLayout>} />
            <Route path="/about/leadership" element={<PublicLayout><LeadershipPage /></PublicLayout>} />
            <Route path="/about/governance" element={<PublicLayout><GovernancePage /></PublicLayout>} />
            <Route path="/about/locations" element={<PublicLayout><LocationsPage /></PublicLayout>} />

            {/* Programme subpages (dynamic + exact required slugs) */}
            <Route path="/programmes/:slug" element={<PublicLayout><ProgrammeDetailPage /></PublicLayout>} />

            {/* Get Involved dedicated pages */}
            <Route path="/donate" element={<PublicLayout><DonatePage /></PublicLayout>} />
            <Route path="/volunteer" element={<PublicLayout><VolunteerPage /></PublicLayout>} />
            <Route path="/partners" element={<PublicLayout><PartnersPage /></PublicLayout>} />
            <Route path="/sponsor" element={<PublicLayout><SponsorPage /></PublicLayout>} />
            <Route path="/careers" element={<PublicLayout><CareersPage /></PublicLayout>} />
            <Route path="/get-involved" element={<PublicLayout><GetInvolvedPage /></PublicLayout>} />

            {/* Resources & Accountability */}
            <Route path="/resources" element={<PublicLayout><ResourcesPage /></PublicLayout>} />
            <Route path="/resources/annual-reports" element={<PublicLayout><AnnualReportsPage /></PublicLayout>} />
            <Route path="/resources/publications" element={<PublicLayout><PublicationsPage /></PublicLayout>} />
            <Route path="/policies" element={<PublicLayout><PoliciesPage /></PublicLayout>} />
            <Route path="/privacy-policy" element={<PublicLayout><PrivacyPolicyPage /></PublicLayout>} />
            <Route path="/safeguarding" element={<PublicLayout><SafeguardingPage /></PublicLayout>} />
            <Route path="/report-concern" element={<PublicLayout><ReportConcernPage /></PublicLayout>} />
            <Route path="/accountability" element={<PublicLayout><AccountabilityPage /></PublicLayout>} />

            {/* Administration */}
            <Route
              path="/login"
              element={
                <Suspense fallback={<PageFallback />}>
                  <LoginPage />
                </Suspense>
              }
            />
            <Route
              path="/admin"
              element={
                <Suspense fallback={<PageFallback />}>
                  <AdminPage />
                </Suspense>
              }
            />

            {/* Custom 404 */}
            <Route path="*" element={<PublicLayout><NotFoundPage /></PublicLayout>} />
          </Routes>
        </BrowserRouter>
      </SiteProvider>
    </ErrorBoundary>
  );
}

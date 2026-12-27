import { lazy, Suspense } from 'react';
import { Navigate, Route, Routes, useParams } from 'react-router-dom';
import Footer from './components/Footer';
import Navbar from './components/navbar/Navbar';
import QuickContact from './components/QuickContact';
import RouteEffects from './components/RouteEffects';
import { ROUTES } from './lib/routes';
import HomePage from './pages/HomePage';

const AboutPage = lazy(() => import('./pages/AboutPage'));
const AdvisorPage = lazy(() => import('./pages/AdvisorPage'));
const BlogPostPage = lazy(() => import('./pages/BlogPostPage'));
const BlogsPage = lazy(() => import('./pages/BlogsPage'));
const ChallengesPage = lazy(() => import('./pages/ChallengesPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
const FaqPage = lazy(() => import('./pages/FaqPage'));
const FreeLearningPage = lazy(() => import('./pages/FreeLearningPage'));
const MasterClassPage = lazy(() => import('./pages/MasterClassPage'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));
const ProgramsPage = lazy(() => import('./pages/ProgramsPage'));
const SignInPage = lazy(() => import('./pages/SignInPage'));
const StoriesPage = lazy(() => import('./pages/StoriesPage'));
const WhyPage = lazy(() => import('./pages/WhyPage'));

/** Course addresses from the previous site now open the matching card on the programs page. */
function OldCourseRedirect() {
  const { slug } = useParams();
  return <Navigate to={`${ROUTES.programs}#${slug}`} replace />;
}

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <RouteEffects />
      <Navbar />
      <main id="main" tabIndex={-1}>
        <Suspense fallback={<div className="route-loading" role="status"><span className="sr-only">Loading page</span></div>}>
          <Routes>
            <Route path={ROUTES.home} element={<HomePage />} />
            <Route path={ROUTES.about} element={<AboutPage />} />
            <Route path={ROUTES.contact} element={<ContactPage />} />
            <Route path={ROUTES.blogs} element={<BlogsPage />} />
            <Route path={`${ROUTES.blogs}/:slug`} element={<BlogPostPage />} />
            <Route path={ROUTES.faq} element={<FaqPage />} />
            <Route path={ROUTES.freeLearning} element={<FreeLearningPage />} />
            <Route path={ROUTES.masterClass} element={<MasterClassPage />} />
            <Route path={ROUTES.challenges} element={<ChallengesPage />} />
            <Route path={ROUTES.programs} element={<ProgramsPage />} />
            <Route path={ROUTES.stories} element={<StoriesPage />} />
            <Route path={ROUTES.why} element={<WhyPage />} />
            <Route path={ROUTES.signIn} element={<SignInPage />} />
            <Route path={ROUTES.advisor} element={<AdvisorPage />} />
            <Route path="/courses" element={<Navigate to={ROUTES.programs} replace />} />
            <Route path="/courses/:slug" element={<OldCourseRedirect />} />
            <Route path="/learn/*" element={<Navigate to={ROUTES.freeLearning} replace />} />
            <Route path="/placements" element={<Navigate to={ROUTES.stories} replace />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
      <QuickContact />
    </>
  );
}

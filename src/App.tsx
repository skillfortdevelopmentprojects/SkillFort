import { lazy } from 'react';
import { Navigate, Route, Routes, useParams } from 'react-router-dom';
import SiteLayout from './components/SiteLayout';
import { courseHref, ROUTES } from './lib/routes';
import HomePage from './pages/HomePage';

const AboutPage = lazy(() => import('./pages/AboutPage'));
const AdvisorPage = lazy(() => import('./pages/AdvisorPage'));
const BlogPostPage = lazy(() => import('./pages/BlogPostPage'));
const BlogsPage = lazy(() => import('./pages/BlogsPage'));
const CartPage = lazy(() => import('./pages/CartPage'));
const CheckoutPage = lazy(() => import('./pages/CheckoutPage'));
const ChallengesPage = lazy(() => import('./pages/ChallengesPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
const CourseDetailPage = lazy(() => import('./pages/CourseDetailPage'));
const FaqPage = lazy(() => import('./pages/FaqPage'));
const FreeLearningPage = lazy(() => import('./pages/FreeLearningPage'));
const MasterClassPage = lazy(() => import('./pages/MasterClassPage'));
const NotFoundPage = lazy(() => import('./pages/NotFoundPage'));
const ProgramsPage = lazy(() => import('./pages/ProgramsPage'));
const SignInPage = lazy(() => import('./pages/SignInPage'));
const StoriesPage = lazy(() => import('./pages/StoriesPage'));
const WhyPage = lazy(() => import('./pages/WhyPage'));

/** Course addresses from the previous site. */
function OldCourseRedirect() {
  const { slug } = useParams();
  return <Navigate to={courseHref(slug!)} replace />;
}

export default function App() {
  return (
    <Routes>
      <Route element={<SiteLayout />}>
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
        {/* Each address opens on its own. They share a component, so moving between them can be animated. */}
        <Route path={ROUTES.signIn} element={<SignInPage />} />
        <Route path={ROUTES.signUp} element={<SignInPage />} />
        <Route path={ROUTES.forgotPassword} element={<SignInPage />} />
        <Route path={ROUTES.resetPassword} element={<SignInPage />} />
        <Route path={ROUTES.advisor} element={<AdvisorPage />} />
        <Route path={`${ROUTES.programs}/:slug`} element={<CourseDetailPage />} />
        <Route path={ROUTES.cart} element={<CartPage />} />
        <Route path={ROUTES.checkout} element={<CheckoutPage />} />
        <Route path="/courses" element={<Navigate to={ROUTES.programs} replace />} />
        <Route path="/courses/:slug" element={<OldCourseRedirect />} />
        <Route path="/learn/*" element={<Navigate to={ROUTES.freeLearning} replace />} />
        <Route path="/placements" element={<Navigate to={ROUTES.stories} replace />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  );
}

import { Suspense } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Branches from './branches/Branches';
import Footer from './Footer';
import Navbar from './navbar/Navbar';
import QuickContact from './QuickContact';
import RouteEffects from './RouteEffects';
import Toasts from './Toasts';

/** What every page shares: the header, the branch map and the footer around the page itself. */
export default function SiteLayout() {
  const { pathname } = useLocation();
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <RouteEffects />
      <Navbar />
      <Toasts />
      <main id="main" tabIndex={-1}>
        <Suspense fallback={<div className="route-loading" role="status"><span className="sr-only">Loading page</span></div>}>
          <Outlet />
          {/* Waits with the page, so the map is not fetched while the page above it is still empty. Each page starts with a fresh one. */}
          <Branches key={pathname} />
        </Suspense>
      </main>
      <Footer />
      <QuickContact />
    </>
  );
}

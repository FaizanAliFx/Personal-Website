/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Suspense, lazy } from "react";
import { CmsProvider } from "./lib/cmsStore";
import { RouterProvider, usePathname } from "./lib/router";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { WhatsAppFloat } from "./components/WhatsAppFloat";
import { HomePage } from "./pages/HomePage";

// Lazy-load secondary routes so mobile 3G/4G visitors on "/" download only the homepage bundle
const PortfolioPage = lazy(() =>
  import("./pages/PortfolioPage").then((m) => ({ default: m.PortfolioPage }))
);
const CaseStudiesPage = lazy(() =>
  import("./pages/CaseStudiesPage").then((m) => ({ default: m.CaseStudiesPage }))
);
const AboutPage = lazy(() =>
  import("./pages/AboutPage").then((m) => ({ default: m.AboutPage }))
);
const CertificatesPage = lazy(() =>
  import("./pages/CertificatesPage").then((m) => ({ default: m.CertificatesPage }))
);
const ChargesPage = lazy(() =>
  import("./pages/ChargesPage").then((m) => ({ default: m.ChargesPage }))
);
const ContactPage = lazy(() =>
  import("./pages/ContactPage").then((m) => ({ default: m.ContactPage }))
);
const WorkspacePage = lazy(() =>
  import("./pages/WorkspacePage").then((m) => ({ default: m.WorkspacePage }))
);
const AiToolsPage = lazy(() =>
  import("./pages/AiToolsPage").then((m) => ({ default: m.AiToolsPage }))
);

function RouteFallback() {
  return (
    <div
      className="min-h-[55vh] flex items-center justify-center bg-white"
      aria-busy="true"
      aria-label="Loading page"
    >
      <span className="w-8 h-8 rounded-full border-3 border-blue-100 border-t-brand-accent animate-spin" />
    </div>
  );
}

function AppShell() {
  const pathname = usePathname();

  let page = <HomePage />;
  if (pathname === "/portfolio") page = <PortfolioPage />;
  else if (pathname === "/case-studies") page = <CaseStudiesPage />;
  else if (pathname === "/about") page = <AboutPage />;
  else if (pathname === "/certificates") page = <CertificatesPage />;
  else if (pathname === "/charges") page = <ChargesPage />;
  else if (pathname === "/contact") page = <ContactPage />;
  else if (pathname === "/workspace") page = <WorkspacePage />;
  else if (pathname === "/ai-tools") page = <AiToolsPage />;

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Navbar />
      <div className="flex-1">
        <Suspense fallback={<RouteFallback />}>{page}</Suspense>
      </div>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}

export default function App() {
  return (
    <CmsProvider>
      <RouterProvider>
        <AppShell />
      </RouterProvider>
    </CmsProvider>
  );
}

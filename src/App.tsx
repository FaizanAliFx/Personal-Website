/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { CmsProvider } from "./lib/cmsStore";
import { RouterProvider, usePathname } from "./lib/router";
import { Navbar } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { WhatsAppFloat } from "./components/WhatsAppFloat";
import { HomePage } from "./pages/HomePage";
import { PortfolioPage } from "./pages/PortfolioPage";
import { CaseStudiesPage } from "./pages/CaseStudiesPage";
import { AboutPage } from "./pages/AboutPage";
import { CertificatesPage } from "./pages/CertificatesPage";
import { ChargesPage } from "./pages/ChargesPage";
import { ContactPage } from "./pages/ContactPage";

function AppShell() {
  const pathname = usePathname();

  let page = <HomePage />;
  if (pathname === "/portfolio") page = <PortfolioPage />;
  else if (pathname === "/case-studies") page = <CaseStudiesPage />;
  else if (pathname === "/about") page = <AboutPage />;
  else if (pathname === "/certificates") page = <CertificatesPage />;
  else if (pathname === "/charges") page = <ChargesPage />;
  else if (pathname === "/contact") page = <ContactPage />;

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <div className="flex-1">{page}</div>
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

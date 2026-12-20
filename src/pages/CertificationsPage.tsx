import { useEffect } from "react";
import { useLang } from "../i18n/LanguageContext";
import { profile } from "../i18n/content";
import { pathFor } from "../lib/route";
import { LanguageToggle } from "../components/LanguageToggle";
import { Cursor } from "../components/Cursor";
import { CertificationsDossier } from "../components/certifications/CertificationsDossier";
import { Footer } from "../sections/Footer";

export function CertificationsPage() {
  const { locale } = useLang();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="grain relative min-h-screen">
      <Cursor />
      <header className="relative z-20">
        <nav className="container-x flex items-center justify-between py-4">
          <a href={pathFor("home", locale)} className="group flex items-center gap-2.5 font-display text-lg font-semibold tracking-tight">
            <span aria-hidden="true" className="brand-orb" />
            {profile.navbarBrand}<span className="text-accent">.</span>
          </a>
          <LanguageToggle />
        </nav>
      </header>
      <main className="relative z-10 pt-4 md:pt-10">
        <a href={pathFor("home", locale)} className="container-x link-underline inline-block text-sm text-muted">
          <span className="text-accent">←</span> {locale === "en" ? "Back to portfolio" : "पोर्टफोलियो पर लौटें"}
        </a>
        <CertificationsDossier />
      </main>
      <Footer />
    </div>
  );
}

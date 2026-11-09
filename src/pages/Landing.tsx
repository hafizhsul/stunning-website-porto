import { LazyMotion, MotionConfig, domMax } from "framer-motion";
import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router";
import { About } from "@/components/site/about";
import { SiteBackground } from "@/components/site/background";
import { Contact } from "@/components/site/contact";
import { Experience } from "@/components/site/experience";
import { Footer } from "@/components/site/footer";
import { Hero } from "@/components/site/hero";
import { Navbar } from "@/components/site/navbar";
import { Projects } from "@/components/site/projects";
import { Skills } from "@/components/site/skills";
import { SkipLink } from "@/components/site/shared";
import { TechMarquee } from "@/components/site/tech-marquee";
import { WhatsAppCta } from "@/components/site/whatsapp-cta";
import { I18nProvider } from "@/context/i18n";
import type { Lang } from "@/data/content";

export default function Landing() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const lang: Lang = pathname === "/id" ? "id" : "en";

  // One-time courtesy redirect for Indonesian browsers that never chose a
  // language. Crawlers and explicit choices always see the requested path.
  useEffect(() => {
    if (lang === "id") return;
    let saved: string | null = null;
    try {
      saved = localStorage.getItem("lang");
    } catch {
      // storage unavailable: fall through to the browser hint
    }
    if (saved) return;
    if (navigator.language?.toLowerCase().startsWith("id")) {
      navigate("/id", { replace: true });
    }
  }, [lang, navigate]);

  return (
    <I18nProvider lang={lang}>
      <MotionConfig reducedMotion="user">
        <LazyMotion features={domMax} strict>
          <div className="isolate min-h-dvh text-foreground antialiased">
            <SkipLink />
            <SiteBackground />
            <Navbar />
            <main id="content" tabIndex={-1}>
              <Hero />
              <TechMarquee />
              <Projects />
              <About />
              <Experience />
              <Skills />
              <Contact />
            </main>
            <Footer />
            <WhatsAppCta />
          </div>
        </LazyMotion>
      </MotionConfig>
    </I18nProvider>
  );
}
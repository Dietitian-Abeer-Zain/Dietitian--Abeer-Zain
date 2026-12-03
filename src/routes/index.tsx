import { useLayoutEffect } from "react";
import { createFileRoute } from "@tanstack/react-router";
import { Navbar } from "@/components/site/Navbar";
import { Hero } from "@/components/site/Hero";
import { Marquee } from "@/components/site/Marquee";
import { About } from "@/components/site/About";
import { Journey } from "@/components/site/Journey";
import { Services } from "@/components/site/Services";
import { Certificates } from "@/components/site/Certificates";
import { Reviews } from "@/components/site/Reviews";
import { Contact, Footer } from "@/components/site/Contact";
import { PROFILE_NAME } from "@/lib/profile";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: PROFILE_NAME },
      {
        name: "description",
        content:
          "د. عبير زين، أخصائية تغذية علاجية خريجة جامعة المنصورة بامتياز مع مرتبة الشرف. خطط غذائية مخصصة ومتابعة أونلاين.",
      },
      { property: "og:title", content: PROFILE_NAME },
      {
        property: "og:description",
        content: "خطة غذائية على مقاسك ومتابعة حقيقية وأنت في مكانك — احجز استشارتك على انستجرام.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  useLayoutEffect(() => {
    const mobileViewport = window.matchMedia("(max-width: 767px)");
    const scrollToTop = () => {
      if (window.location.hash) {
        window.history.replaceState(
          window.history.state,
          "",
          `${window.location.pathname}${window.location.search}`,
        );
      }
      window.scrollTo(0, 0);
    };
    const onViewportChange = (event: MediaQueryListEvent) => {
      if (event.matches) scrollToTop();
    };

    window.history.scrollRestoration = "manual";
    scrollToTop();
    mobileViewport.addEventListener("change", onViewportChange);
    return () => mobileViewport.removeEventListener("change", onViewportChange);
  }, []);

  return (
    <div className="min-h-screen overflow-x-hidden">
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <About />
        <Journey />
        <Services />
        <Certificates />
        <Reviews />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

import SiteHeader from "./sections/SiteHeader";
import HeroSection from "./sections/HeroSection";
import WorkGallery from "./sections/WorkGallery";
import AboutSection from "./sections/AboutSection";
import FaqSection from "./sections/FaqSection";
import ContactSection from "./sections/ContactSection";
import FooterSection from "./sections/FooterSection";
import Cursor from "./ui/Cursor";

export default function PortfolioPage() {
  return (
    <>
      {/* The case study renders outside this wrapper and makes it inert while open. */}
      <div id="site-content">
        <SiteHeader />
        <main id="top">
          <HeroSection />
          <WorkGallery />
          <AboutSection />
          <FaqSection />
          <ContactSection />
        </main>
        <FooterSection />
      </div>
      <Cursor />
    </>
  );
}

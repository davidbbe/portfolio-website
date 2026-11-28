import Loader from "./sections/Loader";
import TopBar from "./sections/TopBar";
import HeroSection from "./sections/HeroSection";
import AboutSection from "./sections/AboutSection";
import WorkIndex from "./sections/WorkIndex";
import StackMarquee from "./sections/StackMarquee";
import FaqSection from "./sections/FaqSection";
import ContactSection from "./sections/ContactSection";
import Cursor from "./ui/Cursor";

export default function PortfolioPage() {
  return (
    <>
      <Loader />
      <TopBar />
      <main id="top">
        <HeroSection />
        <AboutSection />
        <WorkIndex />
        <StackMarquee />
        <FaqSection />
        <ContactSection />
      </main>
      <Cursor />
    </>
  );
}

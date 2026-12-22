import Meta from "components/common/meta";
import AboutSection from "components/home/AboutSection";
import ContactSection from "components/home/ContactSection";
import GetInvolvedSection from "components/home/GetInvolvedSection";
import HeroSection from "components/home/HeroSection";
import ImpactAndStoriesSection from "components/home/ImpactAndStoriesSection";
import ProgramsSection from "components/home/ProgramsSection";
import LifeJourneySection from "components/home/LifeJourneySection";

export default function Home() {
  return (
    <>
      <Meta
        title="Home"
        desc="Supporting Every Season of Life — Caring for the whole person spiritually, emotionally, physically and practically, at every stage of life."
      />
      <HeroSection />
      <AboutSection />
      <LifeJourneySection />
      <ProgramsSection />
      <ImpactAndStoriesSection />
      <GetInvolvedSection />
      <ContactSection />
    </>
  );
}

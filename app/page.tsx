import { Countdown } from "@/components/Countdown";
import { Header, Hero, Marquee } from "@/components/Hero";
import { Motion } from "@/components/Motion";
import { Project, Route } from "@/components/Project";
import { Footer, Instagram, JournalSection, Museum, Participants, Partners, ProgrammeSection } from "@/components/Sections";

export default function Home() {
  return (
    <>
      <Header />
      <div id="progress" aria-hidden="true" />
      <div id="glow" aria-hidden="true" />
      <main id="top">
        <Hero />
        <Marquee />
        <Countdown />
        <Project />
        <Route />
        <ProgrammeSection />
        <Museum />
        <Partners />
        <JournalSection />
        <Instagram />
        <Participants />
      </main>
      <Footer />
      <Motion />
    </>
  );
}

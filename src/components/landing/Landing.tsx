import { Header } from "./Header";
import { Hero } from "./Hero";
import { CountdownSection } from "./CountdownSection";
import { PainSection } from "./PainSection";
import { ValueCalculator } from "./ValueCalculator";
import { WhatYoullBuild } from "./WhatYoullBuild";
import { ProgramTimeline } from "./ProgramTimeline";
import { AboutSection } from "./AboutSection";
import { BeforeAfter } from "./BeforeAfter";
import { SpeedValue } from "./SpeedValue";
import { FaqSection } from "./FaqSection";
import { FinalCta } from "./FinalCta";
import { Footer } from "./Footer";

export function Landing() {
  return (
    <main className="min-h-screen bg-[#050505] text-white antialiased">
      <Header />
      <Hero />
      <CountdownSection />
      <PainSection />
      <ValueCalculator />
      <WhatYoullBuild />
      <ProgramTimeline />
      <AboutSection />
      <BeforeAfter />
      <SpeedValue />
      <FaqSection />
      <FinalCta />
      <Footer />
    </main>
  );
}

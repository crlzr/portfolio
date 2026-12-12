import { AboutSection } from "./components/AboutSection";
import { ContactSection } from "./components/ContactSection";
import { Header } from "./components/Header";
import { HeroSection } from "./components/HeroSection";
import { TechStackSection } from "./components/TechStackSection";
import { WorkSection } from "./components/WorkSection";

function App() {
  return (
    <main id="top" className="min-h-screen bg-linen px-3 py-8 sm:px-6 md:py-16">
      <div className="mx-auto max-w-[90rem]">
        <Header />
        <div className="px-5 sm:px-8 md:px-12">
          <HeroSection />
        </div>
        <WorkSection />
        <AboutSection />
        <TechStackSection />
        <ContactSection />
      </div>
    </main>
  );
}

export default App;

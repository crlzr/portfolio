import { AboutSection } from "./components/AboutSection";
import { ContactSection } from "./components/ContactSection";
import { Header } from "./components/Header";
import { HeroSection } from "./components/HeroSection";
import { TechStackSection } from "./components/TechStackSection";
import { WorkSection } from "./components/WorkSection";

function App() {
  return (
    <div id="top" className="min-h-screen bg-linen px-3 py-8 sm:px-6 md:py-16">
      <div className="mx-auto max-w-[90rem]">
        <Header />
        <main>
          <div className="px-5 sm:px-8 md:px-12">
            <HeroSection />
          </div>
          <WorkSection />
          <AboutSection />
          <TechStackSection />
          <ContactSection />
        </main>
        <footer className="mx-5 mt-8 border-t border-navy pt-5 font-label text-sm sm:mx-8 md:mx-12">
          Designed &amp; built by Carole ZR.
        </footer>
      </div>
    </div>
  );
}

export default App;

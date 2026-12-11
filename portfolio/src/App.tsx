import { Header } from "./components/Header";
import { HeroSection } from "./components/HeroSection";
import { WorkSection } from "./components/WorkSection";

function App() {
  return (
    <main className="min-h-screen bg-linen px-6 py-16">
      <div className="px-8 md:px-12">
        <Header />
        <HeroSection />
      </div>
      <WorkSection />
    </main>
  );
}

export default App;

import { Navigation } from "@/components/Navigation";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Resume } from "@/components/Resume";
import { Projects } from "@/components/Projects";
import { Contact } from "@/components/Contact";
import { FOOTER_CONSTANTS } from "@/components/Constants";

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <main>
        <Hero />
        <About />
        <Resume />
        <Projects />
        <Contact />
      </main>

      <footer className="bg-muted border-t border-border py-8">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <p className="text-text-secondary">
            {FOOTER_CONSTANTS.copyright}
          </p>
        </div>
      </footer>
    </div>
  );
}

'use client';

import { HERO_CONSTANTS } from './Constants';

export function Hero() {
  const scrollToSection = (sectionId: string) => {
    const element = document.querySelector(sectionId);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="min-h-screen flex items-center bg-background">
      <div className="max-w-5xl mx-auto px-6 w-full">
        <div className="space-y-10">
          <div className="space-y-5">
            <p className="text-sm uppercase tracking-[0.24em] text-text-secondary">
              {HERO_CONSTANTS.eyebrow}
            </p>
            <h1 className="text-5xl md:text-7xl font-semibold text-foreground leading-tight">
              {HERO_CONSTANTS.name}
            </h1>
            <p className="text-lg md:text-xl text-text-secondary max-w-3xl leading-relaxed">
              {HERO_CONSTANTS.subtitle}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 items-start">
            <button
              onClick={() => scrollToSection('#contact')}
              className="px-7 py-3 bg-accent text-white rounded-md hover:bg-accent/90 transition-colors duration-200"
            >
              {HERO_CONSTANTS.ctaButtons.primary}
            </button>
            <button
              onClick={() => scrollToSection('#resume')}
              className="px-7 py-3 border border-border text-foreground rounded-md hover:bg-muted transition-colors duration-200"
            >
              {HERO_CONSTANTS.ctaButtons.secondary}
            </button>
          </div>

          <div className="pt-2 border-t border-border">
            <p className="text-text-secondary text-sm leading-relaxed max-w-3xl pt-6">
              {HERO_CONSTANTS.supportingLine}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

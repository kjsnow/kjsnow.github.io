'use client';

import { HERO_CONSTANTS } from './Constants';

export function Hero() {
  const scrollToSection = (sectionId: string) => {
    const element = document.querySelector(sectionId);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="min-h-screen flex items-center justify-center bg-background">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <div className="space-y-8">
          <h1 className="text-5xl md:text-7xl font-bold text-foreground leading-tight">
            {HERO_CONSTANTS.title}{' '}
            <span className="bg-gradient-to-r from-accent to-purple-600 bg-clip-text text-transparent">
              {HERO_CONSTANTS.highlightedWord}
            </span>
          </h1>

          <p className="text-xl md:text-2xl text-text-secondary max-w-3xl mx-auto leading-relaxed">
            {HERO_CONSTANTS.subtitle}
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-8">
            <button
              onClick={() => scrollToSection('#contact')}
              className="px-8 py-4 bg-accent text-white rounded-lg hover:bg-accent/90 transition-all duration-200 transform hover:scale-105"
            >
              {HERO_CONSTANTS.ctaButtons.primary}
            </button>
            <button
              onClick={() => scrollToSection('#resume')}
              className="px-8 py-4 border border-border text-foreground rounded-lg hover:bg-muted transition-all duration-200"
            >
              {HERO_CONSTANTS.ctaButtons.secondary}
            </button>
          </div>

          <div className="pt-16 space-y-4">
            <p className="text-text-secondary text-sm">
              {HERO_CONSTANTS.scrollPrompt}
            </p>
            <div className="animate-bounce">
              <svg
                className="w-6 h-6 text-text-secondary mx-auto"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 14l-7 7m0 0l-7-7m7 7V3"
                />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

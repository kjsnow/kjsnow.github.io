'use client';

import { ABOUT_CONSTANTS } from './Constants';

export function About() {
  return (
    <section id="about" className="py-20 bg-background">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-foreground mb-4">About Me</h2>
          <p className="text-text-secondary max-w-2xl mx-auto">
            {ABOUT_CONSTANTS.tagline}
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h3 className="text-2xl font-semibold text-foreground">
              {ABOUT_CONSTANTS.title}
            </h3>

            <div className="space-y-4 text-text-secondary leading-relaxed">
              {ABOUT_CONSTANTS.bio.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <div className="pt-6">
              <h4 className="text-lg font-semibold text-foreground mb-4">
                {ABOUT_CONSTANTS.coreValues.title}
              </h4>
              <div className="grid grid-cols-2 gap-4">
                {ABOUT_CONSTANTS.coreValues.values.map((value, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <div className="w-2 h-2 bg-accent rounded-full"></div>
                    <span className="text-text-secondary">{value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="bg-card rounded-xl border border-border p-8">
            <h4 className="text-lg font-semibold text-foreground mb-6">
              {ABOUT_CONSTANTS.quickFacts.title}
            </h4>
            <div className="space-y-4">
              {ABOUT_CONSTANTS.quickFacts.facts.map((fact, index) => (
                <div key={index} className={`flex justify-between py-3 ${
                  index < ABOUT_CONSTANTS.quickFacts.facts.length - 1 ? 'border-b border-border' : ''
                }`}>
                  <span className="text-text-secondary">{fact.label}</span>
                  <span className="text-foreground font-medium">{fact.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

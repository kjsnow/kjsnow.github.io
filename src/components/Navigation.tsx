'use client';

import { useTheme } from './ThemeProvider';
import { NAVIGATION_CONSTANTS } from './Constants';
import { useState, useEffect } from 'react';

type Theme = 'light' | 'dark' | 'minimal';

export function Navigation() {
  const { theme, setTheme } = useTheme();
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const themes = NAVIGATION_CONSTANTS.themes;

  let navItems = [...NAVIGATION_CONSTANTS.navItems];

  // Add dev-only blog link
  if (process.env.NODE_ENV === 'development') {
    navItems = [...navItems, { href: '/blog', label: 'Blog' }];
  }

  const scrollToSection = (href: string) => {
    if (href.startsWith('#')) {
      const element = document.querySelector(href);
      element?.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.location.href = href;
    }
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled
        ? 'bg-card/80 backdrop-blur-md border-b border-border'
        : 'bg-transparent'
    }`}>
      <div className="max-w-6xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="text-2xl font-bold text-foreground">
            {NAVIGATION_CONSTANTS.logo}
          </div>

          <div className="flex items-center gap-8">
            <ul className="hidden md:flex items-center gap-6">
              {navItems.map((item) => (
                <li key={item.href}>
                  <button
                    onClick={() => scrollToSection(item.href)}
                    className="text-text-secondary hover:text-foreground transition-colors duration-200"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>

            <div className="flex items-center gap-2">
              {themes.map((themeOption) => (
                <button
                  key={themeOption.name}
                  onClick={() => setTheme(themeOption.name as Theme)}
                  className={`px-3 py-1 text-sm rounded-md transition-all duration-200 ${
                    theme === themeOption.name
                      ? 'bg-accent text-white'
                      : 'bg-muted text-text-secondary hover:text-foreground'
                  }`}
                >
                  {themeOption.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}

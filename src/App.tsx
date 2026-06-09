/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import ImpactStats from './components/ImpactStats';
import Projects from './components/Projects';
import InternExperience from './components/InternExperience';
import Gallery from './components/Gallery';
import JoinForm from './components/JoinForm';
import Footer from './components/Footer';

export default function App() {
  const handleScrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const headerOffset = 80; // Account for visual sticky navbar
      const elementPosition = element.getBoundingClientRect().top + window.scrollY;
      const offsetPosition = elementPosition - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-gray-800 antialiased font-sans selection:bg-emerald-100 selection:text-emerald-900 selection:font-bold">
      {/* Dynamic Sticky Header */}
      <Header onScrollTo={handleScrollToSection} />

      {/* Main Single-Page Scroll Panels */}
      <main>
        {/* Section 1: Hero Banner */}
        <Hero onScrollTo={handleScrollToSection} />

        {/* Section 2: Detailed Story / Intro */}
        <About />

        {/* Section 3: Core Pillars / Project Grids */}
        <Projects />

        {/* Section 4: Achievement metrics Counters */}
        <ImpactStats />

        {/* Section 5: Ground Activities Photo Grid Gallery */}
        <Gallery />

        {/* Section 6: Intern Track Selector & campaign testimonials */}
        <InternExperience />

        {/* Section 7: Support Form / Volunteer certificate engine */}
        <JoinForm />
      </main>

      {/* Footer information blocks */}
      <Footer onScrollTo={handleScrollToSection} />
    </div>
  );
}

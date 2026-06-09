import { ArrowRight, Sparkles, Sprout, HeartPulse, GraduationCap } from 'lucide-react';
import { HERO_IMAGE_PATH } from '../data';

interface HeroProps {
  onScrollTo: (id: string) => void;
}

export default function Hero({ onScrollTo }: HeroProps) {
  return (
    <section id="hero" className="relative pt-24 pb-16 md:pt-32 md:pb-24 lg:pt-36 lg:pb-32 overflow-hidden bg-gradient-to-b from-emerald-950 via-emerald-900 to-white">
      
      {/* Premium Green Glassy Ambient Orbs & Subtle Lighting */}
      <div className="absolute -top-10 -right-10 w-[500px] h-[500px] bg-emerald-500/20 rounded-full blur-[120px] -z-10 animate-pulse duration-[10000ms]"></div>
      <div className="absolute bottom-1/4 -left-20 w-[400px] h-[400px] bg-teal-500/10 rounded-full blur-[100px] -z-10"></div>
      <div className="absolute top-[20%] left-[15%] w-[300px] h-[300px] bg-emerald-300/10 rounded-full blur-[90px] -z-10"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Floating Glassmorphic Container Dashboard (Dark Emerald Glass transitioning to crisp white) */}
        <div className="backdrop-blur-2xl bg-emerald-950/40 border border-emerald-800/40 shadow-[0_32px_64px_-24px_rgba(4,47,31,0.6)] rounded-3xl p-6 sm:p-10 lg:p-12 relative overflow-hidden">
          
          {/* Glass edge shine lines */}
          <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-emerald-400/30 to-transparent"></div>
          <div className="absolute inset-0 bg-gradient-to-br from-emerald-900/10 via-transparent to-white/5 pointer-events-none"></div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center relative z-10">
            
            {/* Main Copy Area */}
            <div className="lg:col-span-7 space-y-7 text-left">
              
              {/* Tagline pill with high readability green glass styling */}
              <div className="inline-flex items-center space-x-2 bg-emerald-900/60 border border-emerald-700 px-3 py-1.5 rounded-full shadow-inner">
                <Sparkles className="h-4 w-4 text-emerald-300 animate-spin-slow" />
                <span className="text-xs font-bold text-emerald-300 uppercase tracking-widest font-sans">
                  Official NGO Campaign Page
                </span>
              </div>

              {/* Impressive Main Title */}
              <h1 className="font-sans font-black text-4xl sm:text-5xl md:text-6xl tracking-tight text-white leading-[1.08] relative">
                Shaping Lives, Nurturing{' '} 
                <span className="relative inline-block text-emerald-300">
                  Minds & Greener
                  <svg className="absolute -bottom-2 left-0 w-full h-2 text-emerald-500/60" viewBox="0 0 100 10" preserveAspectRatio="none">
                    <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="4" fill="none" strokeLinecap="round" />
                  </svg>
                </span>{' '}
                Tomorrows.
              </h1>

              {/* Description */}
              <p className="text-emerald-100/90 font-sans text-base sm:text-lg leading-relaxed max-w-2xl font-normal">
                <strong>InAmigos Foundation</strong> is a registered non-profit organization (Section 8) in India. 
                We are dedicated to building a compassionate society, working actively across five fundamental pillars: 
                youth digital & academic education, healthy hunger eradication, sustained afforestation, stray welfare, and women’s hygiene equity.
              </p>

              {/* Bullet Point Quick Highlights in Emerald/Glassy themed cards */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                <div className="flex items-center space-x-2 text-emerald-50 bg-emerald-900/50 backdrop-blur-md border border-emerald-800/60 p-2.5 rounded-xl shadow-sm hover:translate-y-[-2px] transition-transform">
                  <GraduationCap className="h-5 w-5 text-emerald-400 flex-shrink-0" />
                  <span className="text-xs font-bold font-sans">1.5K+ Kids Supported</span>
                </div>
                <div className="flex items-center space-x-2 text-emerald-50 bg-emerald-900/50 backdrop-blur-md border border-emerald-800/60 p-2.5 rounded-xl shadow-sm hover:translate-y-[-2px] transition-transform">
                  <Sprout className="h-5 w-5 text-emerald-400 flex-shrink-0" />
                  <span className="text-xs font-bold font-sans">5.4K+ Trees Planted</span>
                </div>
                <div className="flex items-center space-x-2 text-emerald-50 bg-emerald-900/50 backdrop-blur-md border border-emerald-800/60 p-2.5 rounded-xl shadow-sm hover:translate-y-[-2px] transition-transform">
                  <HeartPulse className="h-5 w-5 text-rose-400 flex-shrink-0" />
                  <span className="text-xs font-bold font-sans">950+ Streeters Fed</span>
                </div>
              </div>

              {/* Call To Actions */}
              <div className="flex flex-col sm:flex-row gap-4 pt-3">
                <button
                  onClick={() => onScrollTo('projects')}
                  className="bg-emerald-500 hover:bg-emerald-600 active:scale-95 text-emerald-950 font-sans text-sm font-extrabold tracking-wide px-7 py-3.5 rounded-xl shadow-xl shadow-emerald-950/20 hover:shadow-emerald-900/40 transition-all cursor-pointer flex items-center justify-center space-x-2 group"
                >
                  <span>Explore Core Initiatives</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1 stroke-[2.5]" />
                </button>

                <button
                  onClick={() => onScrollTo('join')}
                  className="bg-white/10 backdrop-blur-md hover:bg-white/20 active:scale-95 text-white border-2 border-white/20 font-sans text-sm font-bold tracking-wide px-7 py-3.5 rounded-xl transition-all cursor-pointer flex items-center justify-center space-x-1.5"
                >
                  <span>Become Intern / Volunteer</span>
                </button>
              </div>

              {/* Trending Tags with transparent dark container design */}
              <div className="flex flex-wrap items-center gap-2 pt-2 text-xs font-mono text-emerald-300/80 font-semibold uppercase tracking-wide">
                <span>Find us with:</span>
                <span className="bg-emerald-900/60 text-emerald-300 px-2 py-0.5 rounded-md border border-emerald-800/40">#InAmigos</span>
                <span className="bg-emerald-900/60 text-emerald-300 px-2 py-0.5 rounded-md border border-emerald-800/40">#InAmigosFoundation</span>
                <span className="bg-emerald-900/60 text-emerald-300 px-2 py-0.5 rounded-md border border-emerald-800/40">#NurturingYoungMinds</span>
              </div>

            </div>

            {/* Majestic Generated Illustration Side */}
            <div className="lg:col-span-5 relative flex justify-center">
              
              {/* Visual background blob */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 sm:w-100 sm:h-100 bg-gradient-to-tr from-emerald-500/20 to-teal-500/10 rounded-full filter blur-2xl -z-10 animate-pulse"></div>
              
              {/* Decorative frames */}
              <div className="absolute -top-4 -left-4 w-12 h-12 border-t-4 border-l-4 border-emerald-400 rounded-none -z-10"></div>
              <div className="absolute -bottom-4 -right-4 w-12 h-12 border-b-4 border-r-4 border-emerald-400 rounded-none -z-10"></div>

              {/* Generated Image container with precise shadow, soft border and referrerPolicy */}
              <div className="relative group transition-transform duration-500 hover:scale-[1.02] max-w-md bg-emerald-950/60 p-3 rounded-2xl shadow-2xl shadow-emerald-950/50 border border-emerald-800/40">
                <img
                  src={HERO_IMAGE_PATH}
                  alt="InAmigos Foundation - Helping the Underprivileged & Greening Nature"
                  className="rounded-xl w-full object-cover shadow-inner bg-emerald-900/20"
                  referrerPolicy="no-referrer"
                />
                
                {/* Dynamic tag floating */}
                <div className="absolute bottom-6 -left-6 bg-slate-900 border border-slate-800 p-3 rounded-xl shadow-2xl flex items-center space-x-2.5 animate-bounce-slow">
                  <div className="bg-emerald-500 text-slate-950 p-1.5 rounded-lg flex items-center justify-center">
                    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.163 0-.326-.02-.485-.06L7 20m7-10V5a2 2 0 00-2-2h-.095c-.5 0-.905.405-.905.905 0 .714-.211 1.412-.608 2.006L7 11v9m7-10h-2M7 20H5a2 2 0 01-2-2v-6a2 2 0 012-2h2" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-white leading-tight">Be The Change</h4>
                    <p className="text-[10px] text-emerald-300 font-semibold">Join 500+ active youth interns</p>
                  </div>
                </div>
              </div>

            </div>

          </div>
        </div>
      </div>
    </section>
  );
}

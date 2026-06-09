import { useState } from 'react';
import { Utensils, GraduationCap, Trees, PawPrint, TrendingUp, Sparkles } from 'lucide-react';
import { STATS_DATA } from '../data';

// Helper to resolve string icon name to Lucide Component
function renderStatIcon(name: string) {
  const css = "h-7 w-7 stroke-[2.5]";
  switch (name) {
    case 'Utensils':
      return <Utensils className={`${css} text-amber-600`} />;
    case 'GraduationCap':
      return <GraduationCap className={`${css} text-emerald-600`} />;
    case 'Trees':
      return <Trees className={`${css} text-teal-600`} />;
    case 'PawPrint':
      return <PawPrint className={`${css} text-rose-600`} />;
    default:
      return <TrendingUp className={`${css} text-gray-600`} />;
  }
}

export default function ImpactStats() {
  const [activeDetails, setActiveDetails] = useState<string | null>(null);

  return (
    <section id="impact" className="py-20 bg-emerald-50/30 border-y border-emerald-50 relative overflow-hidden">
      
      {/* Decorative side shape */}
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-48 h-96 bg-gradient-to-l from-emerald-100/20 to-transparent rounded-l-full -z-10"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center space-x-1.5 bg-emerald-100 text-emerald-800 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider font-sans">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Our Tangible Social Impact</span>
          </div>
          <h2 className="font-sans font-black text-3xl sm:text-4xl text-gray-900 tracking-tight">
            Numbers That Speak For Our Dedication
          </h2>
          <p className="text-gray-600 text-sm sm:text-base font-sans max-w-2xl mx-auto">
            Our teams, writers, developers, and field volunteers put heart into creating grassroots change. 
            Here is the summary of what we have achieved so far through collective efforts:
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {STATS_DATA.map((stat) => {
            const isActive = activeDetails === stat.id;
            
            return (
              <div
                key={stat.id}
                className={`bg-white rounded-2xl p-6 border transition-all duration-300 relative group cursor-pointer ${
                  isActive
                    ? 'border-emerald-500 shadow-xl shadow-emerald-500/5 -translate-y-1.5 scale-[1.01]'
                    : 'border-slate-100 shadow-md hover:shadow-lg hover:border-emerald-200 hover:-translate-y-1'
                }`}
                onClick={() => setActiveDetails(isActive ? null : stat.id)}
              >
                {/* Icon wrapper */}
                <div className="flex items-center justify-between mb-4">
                  <div className="p-3 bg-slate-50 rounded-xl group-hover:bg-emerald-50/50 transition-colors">
                    {renderStatIcon(stat.iconName)}
                  </div>
                  <div className="text-[10px] uppercase font-bold text-gray-400 tracking-wider">
                    {isActive ? 'Click to hide' : 'View Scope'}
                  </div>
                </div>

                {/* Number & Name */}
                <div className="space-y-1.5">
                  <h3 className="text-3xl font-sans font-black tracking-tight text-gray-900 group-hover:text-emerald-700 transition-colors">
                    {stat.value}
                  </h3>
                  <h4 className="text-gray-900 font-sans font-bold text-sm tracking-tight">
                    {stat.label}
                  </h4>
                  <p className="text-gray-500 font-sans text-xs leading-relaxed">
                    {stat.description}
                  </p>
                </div>

                {/* Expandable scope details */}
                <div
                  className={`overflow-hidden transition-all duration-300 ${
                    isActive ? 'max-h-40 mt-4 opacity-100 border-t border-slate-100 pt-3' : 'max-h-0 opacity-0'
                  }`}
                >
                  <p className="text-[11px] text-emerald-800 font-sans font-medium bg-emerald-50/65 rounded-lg p-2.5 leading-relaxed">
                    🌟 <strong>Our Goal for 2026:</strong> Scale this initiative by 2x by introducing comprehensive smart centers, monthly tree maintenance tracking, and street sterilization squads.
                  </p>
                </div>

                {/* Bottom line highlights */}
                <div className="absolute bottom-0 left-0 right-0 h-1 bg-emerald-500 rounded-b-2xl scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-center" />
              </div>
            );
          })}
        </div>

        {/* Dynamic callout */}
        <div className="mt-12 bg-white rounded-3xl p-5 sm:p-7 border border-emerald-100 shadow-sm flex flex-col md:flex-row items-center justify-between gap-6 max-w-4xl mx-auto">
          <div className="flex items-center space-x-4">
            <div className="bg-emerald-50 p-3.5 rounded-full text-emerald-600 animate-pulse">
              <TrendingUp className="h-6 w-6" />
            </div>
            <div className="text-left">
              <h4 className="text-sm font-sans font-extrabold text-gray-900">
                Are you looking to align with modern corporate and social responsibility metrics?
              </h4>
              <p className="text-xs text-gray-500 font-medium">
                We design fully auditable high-impact environmental & educational metrics for corporate partnerships.
              </p>
            </div>
          </div>
          <button
            onClick={() => {
              const el = document.getElementById('join');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }}
            className="w-full md:w-auto bg-gray-950 hover:bg-gray-900 text-white font-sans text-xs font-bold py-2.5 px-5 rounded-xl transition-all flex items-center justify-center space-x-1.5"
          >
            <span>Partner with InAmigos</span>
          </button>
        </div>

      </div>
    </section>
  );
}

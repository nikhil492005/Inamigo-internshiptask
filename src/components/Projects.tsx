import { useState } from 'react';
import { BookOpen, HeartHandshake, Leaf, HeartPulse, Sparkles, X, ChevronRight, CheckCircle2, Share2, GraduationCap } from 'lucide-react';
import { PROJECTS_DATA } from '../data';
import { Project } from '../types';

// Helper to render project icons dynamically
function getProjectIcon(lucideIconName: string, color: string) {
  const css = "h-6 w-6";
  switch (lucideIconName) {
    case 'BookOpen':
      return <BookOpen className={`${css} text-emerald-600`} />;
    case 'HeartHandshake':
      return <HeartHandshake className={`${css} text-amber-600`} />;
    case 'Leaf':
      return <Leaf className={`${css} text-teal-600`} />;
    case 'HeartPulse':
      return <HeartPulse className={`${css} text-rose-600`} />;
    case 'Sparkles':
      return <Sparkles className={`${css} text-indigo-600`} />;
    case 'GraduationCap':
      return <GraduationCap className={`${css} text-purple-600`} />;
    default:
      return <Sparkles className={`${css} text-indigo-600`} />;
  }
}

// Get border color styles depending on project color settings
function getProjectColorBorder(color: string) {
  switch (color) {
    case 'emerald': return 'hover:border-emerald-500 focus:ring-emerald-500';
    case 'amber': return 'hover:border-amber-500 focus:ring-amber-500';
    case 'teal': return 'hover:border-teal-500 focus:ring-teal-500';
    case 'rose': return 'hover:border-rose-500 focus:ring-rose-500';
    case 'indigo': return 'hover:border-indigo-500 focus:ring-indigo-500';
    case 'purple': return 'hover:border-purple-500 focus:ring-purple-500';
    default: return 'hover:border-emerald-500 focus:ring-emerald-500';
  }
}

// Get tag colors based on category
function getCategoryPillColors(category: string) {
  switch (category) {
    case 'education': return 'bg-emerald-50 text-emerald-800 border-emerald-100';
    case 'hunger': return 'bg-amber-50 text-amber-800 border-amber-100';
    case 'environment': return 'bg-teal-50 text-teal-800 border-teal-100';
    case 'animal': return 'bg-rose-50 text-rose-800 border-rose-100';
    case 'women': return 'bg-indigo-50 text-indigo-800 border-indigo-100';
    case 'capacity': return 'bg-purple-50 text-purple-800 border-purple-100';
    default: return 'bg-emerald-50 text-emerald-800 border-emerald-100';
  }
}

export default function Projects() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [copiedHashtags, setCopiedHashtags] = useState<string | null>(null);

  // Filter logic
  const filteredProjects = selectedCategory === 'all'
    ? PROJECTS_DATA
    : PROJECTS_DATA.filter(p => p.category === selectedCategory);

  const categories = [
    { value: 'all', label: 'All Initiatives' },
    { value: 'education', label: 'Education Support' },
    { value: 'hunger', label: 'Zero Hunger' },
    { value: 'environment', label: 'Green Earth Action' },
    { value: 'animal', label: 'Strays Compassion' },
    { value: 'women', label: 'Women Upskilling' },
    { value: 'capacity', label: 'Youth Capacity' },
  ];

  const handleShareClick = (hashtags: string[]) => {
    const textToCopy = `${hashtags.join(' ')} - Support InAmigos Foundation in their initiatives!`;
    navigator.clipboard.writeText(textToCopy);
    setCopiedHashtags(hashtags[0]);
    setTimeout(() => setCopiedHashtags(null), 2500);
  };

  return (
    <section id="projects" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center space-x-1.5 bg-emerald-50 border border-emerald-100 text-emerald-850 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider font-sans">
            <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600" />
            <span>Nurturing Society, Uplifting Lives</span>
          </div>
          <h2 className="font-sans font-black text-3xl sm:text-4xl text-gray-900 tracking-tight">
            Our Core Pillars and Project Initiatives
          </h2>
          <p className="text-gray-650 text-sm sm:text-base font-sans leading-relaxed">
            From conducting regular feeding drives to supporting stray vaccines and coaching children, 
            our goal is to make every grassroots endeavor meaningful. Filter below to discover details and impact stats!
          </p>
        </div>

        {/* Filter Navigation Bar */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12 max-w-4xl mx-auto">
          {categories.map((cat) => (
            <button
              key={cat.value}
              onClick={() => setSelectedCategory(cat.value)}
              className={`font-sans text-xs sm:text-sm font-bold px-4 py-2.5 rounded-xl border transition-all cursor-pointer ${
                selectedCategory === cat.value
                  ? 'bg-emerald-600 text-white border-emerald-600 shadow-md shadow-emerald-100'
                  : 'bg-white text-gray-600 border-gray-100 hover:bg-emerald-50/40 hover:text-emerald-700 hover:border-emerald-200'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className={`bg-white rounded-2xl border border-gray-100 p-6 flex flex-col justify-between transition-all duration-300 shadow-sm hover:shadow-xl group relative ${getProjectColorBorder(
                project.color
              )}`}
            >
              <div>
                {/* Upper banner: icon & category tag */}
                <div className="flex items-center justify-between mb-5">
                  <div className={`p-3 rounded-xl bg-slate-50 group-hover:bg-emerald-50/40 transition-colors`}>
                    {getProjectIcon(project.lucideIconName, project.color)}
                  </div>
                  <span className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 border rounded-full font-mono ${getCategoryPillColors(project.category)}`}>
                    {project.category}
                  </span>
                </div>

                {/* Scope info */}
                <div className="space-y-2 text-left mb-6">
                  <h3 className="font-sans font-extrabold text-lg text-gray-900 group-hover:text-emerald-700 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-xs font-sans font-semibold text-gray-400 uppercase tracking-wider mb-1">
                    {project.subtitle}
                  </p>
                  <p className="text-gray-600 font-sans text-xs sm:text-sm leading-relaxed">
                    {project.description}
                  </p>
                </div>
              </div>

              {/* Bottom: quick stats list & CTA */}
              <div className="border-t border-slate-100 pt-5 mt-auto">
                <div className="grid grid-cols-3 gap-1.5 mb-6 text-center">
                  {project.impactMetrics.map((met, index) => (
                    <div key={index} className="bg-slate-50/50 p-2 rounded-lg">
                      <div className="text-xs font-black text-gray-900 font-sans">
                        {met.value}
                      </div>
                      <div className="text-[9px] text-gray-500 font-medium font-sans leading-tight mt-0.5">
                        {met.label}
                      </div>
                    </div>
                  ))}
                </div>

                <div className="flex items-center justify-between gap-2.5">
                  <button
                    onClick={() => setSelectedProject(project)}
                    className="flex-1 bg-emerald-50 hover:bg-emerald-600 text-emerald-800 hover:text-white font-sans text-xs font-bold py-2.5 px-4 rounded-xl transition-all flex items-center justify-center space-x-1.5 cursor-pointer group/btn"
                  >
                    <span>Read Full Scope</span>
                    <ChevronRight className="h-3.5 w-3.5 transition-transform group-hover/btn:translate-x-1" />
                  </button>

                  <button
                    onClick={() => handleShareClick(project.hashtags)}
                    title="Spread the word / Copy Hashtags"
                    className="p-2.5 bg-slate-100 hover:bg-emerald-100 text-gray-600 hover:text-emerald-800 rounded-xl transition-colors cursor-pointer relative"
                  >
                    <Share2 className="h-4 w-4" />
                    {copiedHashtags === project.hashtags[0] && (
                      <span className="absolute -top-10 left-1/2 -translate-x-1/2 bg-gray-900 text-white text-[9px] font-mono py-1 px-2 rounded whitespace-nowrap shadow-md">
                        Copied Tags!
                      </span>
                    )}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Floating details popup/modal */}
        {selectedProject && (
          <div className="fixed inset-0 z-50 overflow-y-auto" aria-labelledby="modal-title" role="dialog" aria-modal="true">
            <div className="flex items-end justify-center min-h-screen pt-4 px-4 pb-20 text-center sm:block sm:p-0">
              
              {/* Overlay background */}
              <div
                onClick={() => setSelectedProject(null)}
                className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm transition-opacity"
                aria-hidden="true"
              ></div>

              {/* Center dialog in screen */}
              <span className="hidden sm:inline-block sm:align-middle sm:h-screen" aria-hidden="true">&#8203;</span>

              {/* Modal Box */}
              <div className="inline-block align-bottom bg-white rounded-3xl text-left overflow-hidden shadow-2xl transform transition-all sm:my-8 sm:align-middle sm:max-w-2xl sm:w-full border border-slate-100 p-6 sm:p-8 animate-in fade-in zoom-in-95 duration-200">
                
                {/* Header inside modal */}
                <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-6">
                  <div className="flex items-center space-x-3 text-left">
                    <div className="p-2.5 bg-emerald-50 rounded-xl">
                      {getProjectIcon(selectedProject.lucideIconName, selectedProject.color)}
                    </div>
                    <div>
                      <h3 className="text-xl font-sans font-black text-gray-900">
                        {selectedProject.title}
                      </h3>
                      <p className="text-xs text-gray-400 font-semibold uppercase tracking-wider font-sans">
                        {selectedProject.subtitle}
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => setSelectedProject(null)}
                    className="p-1.5 rounded-lg text-gray-400 hover:text-gray-650 hover:bg-slate-100 transition-all cursor-pointer"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                {/* Body Content */}
                <div className="space-y-5 text-left text-gray-700 text-sm leading-relaxed">
                  
                  {/* Scope category badge */}
                  <div>
                    <span className={`text-[10px] font-bold uppercase tracking-wider px-3 py-1.5 border rounded-full font-mono ${getCategoryPillColors(selectedProject.category)}`}>
                      Initiative Cluster: {selectedProject.category}
                    </span>
                  </div>

                  {/* Intro description */}
                  <p className="font-medium text-gray-900 font-sans text-base">
                    {selectedProject.description}
                  </p>

                  {/* Deep detailed brief */}
                  <div className="bg-slate-50 p-4 rounded-2xl space-y-3">
                    <h4 className="text-xs font-bold text-gray-900 uppercase tracking-widest font-sans">
                      Our Philosophy & Drive Strategy:
                    </h4>
                    <p className="text-gray-650 text-xs sm:text-sm font-sans leading-relaxed">
                      {selectedProject.detailedDescription}
                    </p>
                  </div>

                  {/* Impact Stats List inside Modal */}
                  <div className="space-y-3">
                    <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider font-sans">
                      Social Impact Statistics verified till date:
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      {selectedProject.impactMetrics.map((met, idx) => (
                        <div key={idx} className="bg-emerald-50/40 border border-emerald-150/10 p-3 rounded-xl text-center">
                          <div className="text-lg font-black text-emerald-800 font-sans">
                            {met.value}
                          </div>
                          <div className="text-[10px] text-emerald-990 font-semibold font-sans mt-0.5 leading-tight">
                            {met.label}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Campaign Tags */}
                  <div className="space-y-2 pt-2 border-t border-slate-100">
                    <div className="text-xs font-bold text-gray-400 font-sans">
                      Volunteer Campaign Hashtags (click to copy):
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {selectedProject.hashtags.map((tag) => {
                        const isThisCopied = copiedHashtags === tag;
                        return (
                          <button
                            key={tag}
                            onClick={() => {
                              navigator.clipboard.writeText(tag);
                              setCopiedHashtags(tag);
                              setTimeout(() => setCopiedHashtags(null), 2000);
                            }}
                            className={`text-xs font-mono px-2.5 py-1 rounded-md transition-colors cursor-pointer relative ${
                              isThisCopied
                                ? 'bg-emerald-600 text-white font-bold'
                                : 'bg-slate-100 text-slate-700 hover:bg-emerald-50 hover:text-emerald-700'
                            }`}
                          >
                            {tag} {isThisCopied && '✓'}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                </div>

                {/* Footer in Modal */}
                <div className="mt-8 pt-5 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <p className="text-[11px] text-gray-500 font-medium text-left">
                    🛡️ This project operates with extreme transparency, subject to periodic impact reports.
                  </p>
                  <button
                    onClick={() => {
                      setSelectedProject(null);
                      const el = document.getElementById('join');
                      if (el) el.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="w-full sm:w-auto bg-emerald-600 hover:bg-emerald-700 text-white font-sans text-xs font-bold py-2.5 px-5 rounded-xl shadow-lg shadow-emerald-100 cursor-pointer"
                  >
                    Support/Volunteer For This Pillar
                  </button>
                </div>

              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
}

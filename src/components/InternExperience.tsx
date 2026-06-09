import { useState } from 'react';
import { PenTool, Megaphone, Users, Award, Sparkles, CheckCircle2 } from 'lucide-react';

interface InternshipRoleDetail {
  title: string;
  contributions: string[];
  skillsAquired: string[];
  hashtagUsed: string;
  weeklyWorkload: string;
}

export default function InternExperience() {
  const [selectedRole, setSelectedRole] = useState<'writer' | 'marketing' | 'field' | 'designer'>('writer');

  const roleDetails: Record<'writer' | 'marketing' | 'field' | 'designer', InternshipRoleDetail> = {
    writer: {
      title: 'Content Writing Intern',
      contributions: [
        'Compose awareness blogs, informative articles, and medium digests about NGO causes.',
        'Answer community queries on Quora, bringing light to hunger and stray animal protection issues.',
        'Design informational leaflets, news briefs, and social captions for #InAmigos campaigns.'
      ],
      skillsAquired: ['SEO copywriting', 'Creative storytelling', 'Social issue profiling', 'Brand advocacy'],
      hashtagUsed: '#InAmigosWriters',
      weeklyWorkload: '10-12 Hrs (Remote/Flexible)'
    },
    marketing: {
      title: 'Social Media Marketing / SMM Intern',
      contributions: [
        'Organize digital hashtag storms like #InAmigos and #PlantForTomorrow to raise awareness.',
        'Moderate social communities, collaborate with campus ambassadors, and run viral challenges.',
        'Optimize outreach copy, track viewer engagements, and analyze campaign impressions.'
      ],
      skillsAquired: ['Digital campaign setup', 'Analytical reporting', 'Community growth', 'Viral marketing'],
      hashtagUsed: '#SMMInAmigos',
      weeklyWorkload: '12-15 Hrs (Remote)'
    },
    field: {
      title: 'Field Volunteer & Ambassador',
      contributions: [
        'Coordinate on-ground tree plantation locations, seed ball dispersals, and environmental cleanup days.',
        'Support food preparation, hygienic cooking, and clean food distributions under Project Annapurna.',
        'Deploy reflective collars to local street animals and track basic neighborhood stray feedings.'
      ],
      skillsAquired: ['Event management', 'Grassroots organizing', 'Crisis response', 'Interpersonal skills'],
      hashtagUsed: '#InAmigosOnGround',
      weeklyWorkload: '8-10 Hrs (Hybrid/On-Field)'
    },
    designer: {
      title: 'Social Media Graphic & Video designer',
      contributions: [
        'Design vibrant, high-contrast visual slide carousels for Instagram, LinkedIn and Facebook.',
        'Edit short reel-style reels showing field activities, food distributions, and plant-growing updates.',
        'Conceptualize visual banners for webinars, interactive forums, and periodic awareness newsletters.'
      ],
      skillsAquired: ['UI/UX design logic', 'Direct video rendering', 'Visual system design', 'Empathy branding'],
      hashtagUsed: '#InAmigosDesigns',
      weeklyWorkload: '10-12 Hrs (Remote)'
    }
  };

  const activeRole = roleDetails[selectedRole];

  return (
    <section id="voices" className="py-24 bg-slate-50 relative overflow-hidden">
      {/* Background accents */}
      <div className="absolute top-1/4 left-0 w-72 h-72 bg-emerald-100/30 rounded-full blur-3xl -z-10"></div>
      <div className="absolute bottom-1/4 right-0 w-80 h-80 bg-teal-100/30 rounded-full blur-3xl -z-10"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center space-x-1.5 bg-emerald-100 text-emerald-800 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider font-sans">
            <Users className="h-3.5 w-3.5" />
            <span>Internship Hub & Campaigns</span>
          </div>
          <h2 className="font-sans font-black text-3xl sm:text-4xl text-gray-900 tracking-tight">
            Work Done By Our Active Writers and Youth Interns
          </h2>
          <p className="text-gray-650 text-sm sm:text-base font-sans leading-relaxed">
            A key pillar of InAmigos Foundation is our vibrant nationwide youth internship network. 
            Hundreds of young minds draft articles, spearhead green rallies, feed stray animals, and drive awareness under the tag `#InAmigos`.
          </p>
        </div>

        {/* Part 1: Interactive Internship Role Detailer */}
        <div className="bg-white rounded-3xl border border-slate-100 shadow-xl overflow-hidden mb-16 max-w-5xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            
            {/* Roles Sidebar selectors */}
            <div className="lg:col-span-4 bg-slate-900 text-slate-100 p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <h3 className="text-lg font-sans font-black text-white mb-2 flex items-center space-x-2">
                  <Sparkles className="h-5 w-5 text-emerald-400" />
                  <span>Choose Your Scope</span>
                </h3>
                <p className="text-slate-450 text-xs font-medium leading-relaxed mb-6">
                  Select a category below to see detailed internship assignments, expectations, and the skills you acquire.
                </p>
                
                <div className="space-y-3">
                  <button
                    onClick={() => setSelectedRole('writer')}
                    className={`w-full flex items-center space-x-3 p-3.5 rounded-xl text-left transition-all text-xs sm:text-sm font-bold cursor-pointer ${
                      selectedRole === 'writer'
                        ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-500/20'
                        : 'bg-slate-800 text-slate-300 hover:bg-slate-705'
                    }`}
                  >
                    <PenTool className="h-4.5 w-4.5 flex-shrink-0" />
                    <span className="truncate">Content Writer Hub</span>
                  </button>

                  <button
                    onClick={() => setSelectedRole('marketing')}
                    className={`w-full flex items-center space-x-3 p-3.5 rounded-xl text-left transition-all text-xs sm:text-sm font-bold cursor-pointer ${
                      selectedRole === 'marketing'
                        ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-500/20'
                        : 'bg-slate-800 text-slate-300 hover:bg-slate-705'
                    }`}
                  >
                    <Megaphone className="h-4.5 w-4.5 flex-shrink-0" />
                    <span className="truncate">Social Media Marketing</span>
                  </button>

                  <button
                    onClick={() => setSelectedRole('field')}
                    className={`w-full flex items-center space-x-3 p-3.5 rounded-xl text-left transition-all text-xs sm:text-sm font-bold cursor-pointer ${
                      selectedRole === 'field'
                        ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-500/20'
                        : 'bg-slate-800 text-slate-300 hover:bg-slate-705'
                    }`}
                  >
                    <Users className="h-4.5 w-4.5 flex-shrink-0" />
                    <span className="truncate">Field Volunteer Squad</span>
                  </button>

                  <button
                    onClick={() => setSelectedRole('designer')}
                    className={`w-full flex items-center space-x-3 p-3.5 rounded-xl text-left transition-all text-xs sm:text-sm font-bold cursor-pointer ${
                      selectedRole === 'designer'
                        ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-500/20'
                        : 'bg-slate-800 text-slate-300 hover:bg-slate-705'
                    }`}
                  >
                    <Award className="h-4.5 w-4.5 flex-shrink-0" />
                    <span className="truncate">Graphic & Media Design</span>
                  </button>
                </div>
              </div>

              <div className="pt-8 border-t border-slate-800 mt-8">
                <div className="text-[10px] uppercase tracking-wider text-slate-450 font-bold block mb-1">
                  Intern Certification
                </div>
                <p className="text-[11px] text-slate-300 leading-relaxed font-sans">
                  ⭐ Every successful intern receives an official, auditable Certificate of Merit & experience reference letter for job placements.
                </p>
              </div>
            </div>

            {/* Dynamic details pane */}
            <div className="lg:col-span-8 p-6 sm:p-10 text-left space-y-7 flex flex-col justify-between">
              
              <div className="space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 pb-4 border-b border-slate-100">
                  <h4 className="text-xl sm:text-2xl font-sans font-black text-gray-900 leading-none">
                    {activeRole.title}
                  </h4>
                  <div className="inline-flex text-xs font-mono font-bold text-slate-500 bg-slate-100 px-3 py-1 rounded-md self-start">
                    ⏱️ Workload: {activeRole.weeklyWorkload}
                  </div>
                </div>

                {/* Scope list content */}
                <div className="space-y-3.5">
                  <h5 className="text-xs font-bold text-gray-400 uppercase tracking-wider font-sans">
                    What assignments do you work on?
                  </h5>
                  <ul className="space-y-3.5 font-sans text-sm sm:text-base text-gray-700">
                    {activeRole.contributions.map((con, index) => (
                      <li key={index} className="flex items-start">
                        <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0 mr-3 mt-0.5" />
                        <span className="text-xs sm:text-sm">{con}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Skills Aquired */}
                <div className="space-y-3 pt-2">
                  <h5 className="text-xs font-bold text-gray-400 uppercase tracking-wider font-sans">
                    Skills you master during this campaign:
                  </h5>
                  <div className="flex flex-wrap gap-2">
                    {activeRole.skillsAquired.map((skill) => (
                      <span key={skill} className="text-xs font-sans font-semibold text-emerald-800 bg-emerald-50 border border-emerald-100 px-3 py-1 rounded-lg">
                        ✦ {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Bottom tag info */}
              <div className="bg-slate-50 p-4 rounded-xl flex flex-col sm:flex-row items-center justify-between gap-4 mt-4">
                <div className="text-left">
                  <span className="text-[10px] uppercase font-bold text-gray-400 block leading-tight">Trending Campaign Tag</span>
                  <span className="text-sm font-mono font-extrabold text-emerald-700">{activeRole.hashtagUsed}</span>
                </div>
                <button
                  onClick={() => {
                    const el = document.getElementById('join');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="w-full sm:w-auto bg-emerald-600 hover:bg-emerald-700 text-white font-sans text-xs font-bold py-2.5 px-4.5 rounded-xl transition-all"
                >
                  Apply For This Track Now
                </button>
              </div>

            </div>
          </div>
        </div>



      </div>
    </section>
  );
}

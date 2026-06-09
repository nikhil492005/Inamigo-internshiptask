import { Shield, Users, Sprout, Heart, Target, Sparkles, CheckCircle2 } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-24 bg-white relative">
      {/* Visual background gradient circle */}
      <div className="absolute top-10 right-10 w-72 h-72 bg-emerald-50 rounded-full blur-3xl -z-10"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Intro Layout side by side */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Block: Visual Bento Grid representation */}
          <div className="lg:col-span-5 grid grid-cols-2 gap-4 relative">
            
            {/* Background design panel */}
            <div className="absolute inset-0 bg-slate-50 rounded-3xl -z-20 transform -rotate-1 translate-x-1 translate-y-1"></div>

            {/* Item 1: Vision */}
            <div className="bg-gradient-to-br from-emerald-500 to-emerald-600 text-white rounded-2xl p-5 text-left shadow-lg space-y-3 transform hover:scale-[1.02] transition-transform">
              <div className="bg-white/20 p-2.5 rounded-xl self-start w-fit">
                <Target className="h-5 w-5 text-white" />
              </div>
              <h3 className="font-sans font-black text-sm tracking-tight uppercase">
                Our Mission
              </h3>
              <p className="text-[11px] leading-relaxed text-emerald-100 font-sans">
                To build sustainable micro-communities where kids are supported, strays are fed, and women are upskilled.
              </p>
            </div>

            {/* Item 2: Focus Areas */}
            <div className="bg-slate-900 text-white rounded-2xl p-5 text-left shadow-md space-y-3 transform hover:scale-[1.02] transition-transform mt-4">
              <div className="bg-slate-800 p-2.5 rounded-xl self-start w-fit">
                <Shield className="h-5 w-5 text-emerald-400" />
              </div>
              <h3 className="font-sans font-black text-sm tracking-tight uppercase">
                Verification
              </h3>
              <p className="text-[11px] leading-relaxed text-slate-300 font-sans">
                Operating with extreme transparency, subject to full legal audit under Section 8.
              </p>
            </div>

            {/* Item 3: Volunteer base */}
            <div className="bg-emerald-50 border border-emerald-100 rounded-2xl p-5 text-left shadow-sm space-y-3 transform hover:scale-[1.02] transition-transform -mt-4">
              <div className="bg-white p-2.5 rounded-xl self-start w-fit shadow-sm">
                <Users className="h-5 w-5 text-emerald-600" />
              </div>
              <h3 className="font-sans font-extrabold text-sm text-gray-950 tracking-tight">
                Youth Network
              </h3>
              <p className="text-[11px] leading-relaxed text-gray-500 font-sans">
                Hundreds of active university students coordinating daily drives across multiple cities in India.
              </p>
            </div>

            {/* Item 4: Fast Growing */}
            <div className="bg-teal-50 border border-teal-100 rounded-2xl p-5 text-left shadow-sm space-y-3 transform hover:scale-[1.02] transition-transform">
              <div className="bg-white p-2.5 rounded-xl self-start w-fit shadow-sm">
                <Sprout className="h-5 w-5 text-teal-600" />
              </div>
              <h3 className="font-sans font-extrabold text-sm text-gray-950 tracking-tight">
                Afforestation
              </h3>
              <p className="text-[11px] leading-relaxed text-gray-500 font-sans">
                Over 10,000 seed bombsscattered in water scarcity sites to aid natural bio-diversity growth.
              </p>
            </div>

          </div>

          {/* Right Block: Pure Content Narrative Intro about InAmigos */}
          <div className="lg:col-span-7 text-left space-y-6">
            
            <div className="inline-flex items-center space-x-1.5 bg-emerald-50 border border-emerald-100 text-emerald-800 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider font-sans">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Get to Know Us Better</span>
            </div>

            <h2 className="font-sans font-black text-3xl sm:text-4xl text-gray-900 tracking-tight leading-[1.12]">
              Introduction to InAmigos Foundation NGO
            </h2>

            <div className="space-y-4 font-sans text-sm sm:text-base text-gray-650 leading-relaxed font-normal">
              
              <p>
                <strong>InAmigos Foundation</strong> is a government-registered Section 8 non-profit NGO built around a dream: 
                to connect youth potential and community empathy to tackle heavy grassroots issues. 
                Our core efforts are centered in India, where we initiate programs focusing on multiple sectors of welfare.
              </p>

              <p>
                At InAmigos, we recognize that true sustainable change doesn’t come from standalone interventions. 
                It requires a symbiotic network of social care. 
                This is why we treat environmental afforestation, child literacy, stray animal nourishment, and women’s hygiene equity as interconnected nodes of a healthy society.
              </p>

              <p>
                Our structural asset is our **National Internship & Campaign Network**, where interns — including talented Content Writers, SMM Creators, Graphic Designers, and Field Coordinators — contribute remote or hybrid workload hours to bring attention to these social challenges using tags like `#InAmigos`.
              </p>

            </div>

            {/* Key list checkpoints */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-4">
              <div className="flex items-center space-x-2.5 text-gray-800 font-sans font-bold text-sm">
                <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0" />
                <span>Section 12A & 80G Certified</span>
              </div>
              <div className="flex items-center space-x-2.5 text-gray-800 font-sans font-bold text-sm">
                <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0" />
                <span>Direct Ground Tracking Logs</span>
              </div>
              <div className="flex items-center space-x-2.5 text-gray-800 font-sans font-bold text-sm">
                <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0" />
                <span>Zero administrative waste target</span>
              </div>
              <div className="flex items-center space-x-2.5 text-gray-800 font-sans font-bold text-sm">
                <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0" />
                <span>100% Student-Driven Onboarding</span>
              </div>
            </div>

            {/* Friendly director quote */}
            <div className="bg-slate-50 border-l-4 border-emerald-500 rounded-r-xl p-4 mt-6 italic text-xs sm:text-sm text-gray-650 font-sans leading-relaxed">
              "We believe that small, repeated local actions create grand global waves. By raising awareness through digital networks and doing authentic work on-field, we shape compassionate tomorrows together."
              <span className="block font-bold text-gray-900 not-italic uppercase tracking-widest text-[10px] mt-2">
                — Onboarding Committee, InAmigos Foundation
              </span>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}

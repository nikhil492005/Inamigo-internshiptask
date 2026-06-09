import { Heart, Mail, Phone, MapPin, Instagram, Linkedin, Globe, MessageCircle } from 'lucide-react';
import InAmigosLogo from './InAmigosLogo';

interface FooterProps {
  onScrollTo: (id: string) => void;
}

export default function Footer({ onScrollTo }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-900 text-slate-350 border-t border-slate-800">
      
      {/* Top Banner section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          
          {/* Brand block (Col 1-4) */}
          <div className="md:col-span-4 space-y-4 text-left">
            <div
              className="flex items-center space-x-2.5 cursor-pointer"
              onClick={() => onScrollTo('hero')}
            >
              <div className="flex items-center justify-center transition-transform hover:scale-105 active:scale-95">
                <InAmigosLogo size={36} animate={false} />
              </div>
              <div>
                <span className="font-sans font-extrabold text-lg text-white tracking-tight">
                  InAmigos
                </span>
                <span className="text-[10px] font-bold py-0.5 px-1 bg-emerald-950 text-emerald-300 border border-emerald-900 rounded ml-1.5 font-sans">
                  FOUNDATION
                </span>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-slate-400 font-sans leading-relaxed">
              InAmigos Foundation is a Section 8 non-government organization in India. 
              We operate nationwide to design real-time campaigns in child instruction, afforestation drives, and animal safety structures. 
              Together, let’s build an empathetic, zero-hunger world.
            </p>

            {/* Social icons */}
            <div className="flex items-center space-x-3 pt-2">
              <a
                href="https://www.instagram.com/inamigos_foundation"
                target="_blank"
                rel="noopener noreferrer"
                title="Follow InAmigos on Instagram"
                className="p-2 bg-slate-800 hover:bg-emerald-600 text-slate-300 hover:text-white rounded-lg transition-colors cursor-pointer"
              >
                <Instagram className="h-4.5 w-4.5" />
              </a>

              <a
                href="https://www.linkedin.com/company/inamigos-foundation"
                target="_blank"
                rel="noopener noreferrer"
                title="Connect on LinkedIn"
                className="p-2 bg-slate-800 hover:bg-emerald-600 text-slate-300 hover:text-white rounded-lg transition-colors cursor-pointer"
              >
                <Linkedin className="h-4.5 w-4.5" />
              </a>

              <a
                href="https://inamigosfoundation.org.in"
                target="_blank"
                rel="noopener noreferrer"
                title="Official Portal"
                className="p-2 bg-slate-800 hover:bg-emerald-600 text-slate-300 hover:text-white rounded-lg transition-colors cursor-pointer"
              >
                <Globe className="h-4.5 w-4.5" />
              </a>
            </div>
          </div>

          {/* Quick links block (Col 5-7) */}
          <div className="md:col-span-3 space-y-4 text-left">
            <h3 className="text-white font-sans font-bold text-sm uppercase tracking-wider relative after:absolute after:-bottom-1 after:left-0 after:w-8 after:h-0.5 after:bg-emerald-500">
              Pillar Focus Area
            </h3>
            <ul className="space-y-2.5 font-sans text-xs sm:text-sm">
              <li>
                <button
                  onClick={() => onScrollTo('projects')}
                  className="hover:text-emerald-400 transition-colors text-slate-400 font-medium cursor-pointer"
                >
                  Project Vidyasagar (Education)
                </button>
              </li>
              <li>
                <button
                  onClick={() => onScrollTo('projects')}
                  className="hover:text-emerald-400 transition-colors text-slate-400 font-medium cursor-pointer"
                >
                  Project Annapurna (Zero Hunger)
                </button>
              </li>
              <li>
                <button
                  onClick={() => onScrollTo('projects')}
                  className="hover:text-emerald-400 transition-colors text-slate-400 font-medium cursor-pointer"
                >
                  Project Green Earth (Environment)
                </button>
              </li>
              <li>
                <button
                  onClick={() => onScrollTo('projects')}
                  className="hover:text-emerald-400 transition-colors text-slate-400 font-medium cursor-pointer"
                >
                  Project Paws & Co. (Animal Care)
                </button>
              </li>
              <li>
                <button
                  onClick={() => onScrollTo('projects')}
                  className="hover:text-emerald-400 transition-colors text-slate-400 font-medium cursor-pointer"
                >
                  Project EmpowerHer (Women Skills)
                </button>
              </li>
            </ul>
          </div>

          {/* Navigation block (Col 8-9) */}
          <div className="md:col-span-2 space-y-4 text-left">
            <h3 className="text-white font-sans font-bold text-sm uppercase tracking-wider relative after:absolute after:-bottom-1 after:left-0 after:w-8 after:h-0.5 after:bg-emerald-500">
              Quick Navigation
            </h3>
            <ul className="space-y-2.5 font-sans text-xs sm:text-sm">
              <li>
                <button
                  onClick={() => onScrollTo('about')}
                  className="hover:text-emerald-400 transition-colors text-slate-400 font-medium cursor-pointer"
                >
                  About Our NGO
                </button>
              </li>
              <li>
                <button
                  onClick={() => onScrollTo('projects')}
                  className="hover:text-emerald-400 transition-colors text-slate-400 font-medium cursor-pointer"
                >
                  Active Campaigns
                </button>
              </li>
              <li>
                <button
                  onClick={() => onScrollTo('impact')}
                  className="hover:text-emerald-400 transition-colors text-slate-400 font-medium cursor-pointer"
                >
                  Our Verification Stats
                </button>
              </li>
              <li>
                <button
                  onClick={() => onScrollTo('gallery')}
                  className="hover:text-emerald-400 transition-colors text-slate-400 font-medium cursor-pointer"
                >
                  Ground Photo Gallery
                </button>
              </li>
              <li>
                <button
                  onClick={() => onScrollTo('join')}
                  className="hover:text-emerald-400 transition-colors text-slate-400 font-medium cursor-pointer"
                >
                  Become a Volunteer
                </button>
              </li>
            </ul>
          </div>

          {/* Contact block (Col 10-12) */}
          <div className="md:col-span-3 space-y-4 text-left">
            <h3 className="text-white font-sans font-bold text-sm uppercase tracking-wider relative after:absolute after:-bottom-1 after:left-0 after:w-8 after:h-0.5 after:bg-emerald-500">
              Get In Touch
            </h3>
            <ul className="space-y-3 font-sans text-xs sm:text-sm text-slate-400">
              <li className="flex items-start space-x-2.5">
                <MapPin className="h-4.5 w-4.5 text-emerald-500 shrink-0 mt-0.5" />
                <span className="leading-relaxed">
                  Ward No. 5, Gram Post, Sipat Ujwal Nagar, Bilaspur. Chhattisgarh Pin-Code: 495555
                </span>
              </li>
              <li className="flex items-center space-x-2.5">
                <Mail className="h-4.5 w-4.5 text-emerald-500 shrink-0" />
                <a
                  href="mailto:support@inamigosfoundation.org.in"
                  className="hover:text-emerald-400 transition-colors"
                >
                  support@inamigosfoundation.org.in
                </a>
              </li>
              <li className="flex items-center space-x-2.5">
                <Phone className="h-4.5 w-4.5 text-emerald-500 shrink-0" />
                <a
                  href="tel:+916267309902"
                  className="hover:text-emerald-400 transition-colors"
                >
                  +91 626 730 9902
                </a>
              </li>
            </ul>
          </div>

        </div>
      </div>

    </footer>
  );
}

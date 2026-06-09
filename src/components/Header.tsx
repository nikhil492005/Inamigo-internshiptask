import { useState, useEffect } from 'react';
import { Menu, X, Sparkles, MessageCircle } from 'lucide-react';
import InAmigosLogo from './InAmigosLogo';

interface HeaderProps {
  onScrollTo: (id: string) => void;
}

export default function Header({ onScrollTo }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'About Us', target: 'about' },
    { label: 'Our Projects', target: 'projects' },
    { label: 'Impact Stats', target: 'impact' },
    { label: 'Gallery', target: 'gallery' },
    { label: 'Intern Voices', target: 'voices' },
  ];

  const handleNavClick = (id: string) => {
    onScrollTo(id);
    setIsMobileMenuOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-md shadow-md py-3 border-b border-emerald-50'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo & Brand */}
          <div
            className="flex items-center space-x-2.5 cursor-pointer"
            onClick={() => handleNavClick('hero')}
          >
            <div className="transition-transform hover:scale-105 active:scale-95 flex items-center justify-center p-0.5">
              <InAmigosLogo size={42} animate={true} />
            </div>
            <div>
              <div className="flex items-center space-x-1">
                <span className="font-sans font-extrabold text-xl tracking-tight text-gray-900 leading-none">
                  InAmigos
                </span>
                <span className="text-emerald-700 text-xs font-bold bg-emerald-50 border border-emerald-200 px-1.5 py-0.5 rounded-md self-center leading-none">
                  FOUNDATION
                </span>
              </div>
              <p className="text-[10px] text-gray-500 font-medium tracking-wide mt-0.5 hidden xs:block">
                Nurturing Young Minds • Shaping Tomorrows
              </p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <button
                key={item.target}
                onClick={() => handleNavClick(item.target)}
                className="font-sans text-sm font-semibold text-gray-600 hover:text-emerald-600 hover:scale-102 transition-all cursor-pointer relative py-1 after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-emerald-600 after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:duration-300"
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Call To Action Buttons */}
          <div className="hidden md:flex items-center space-x-4">
            <button
              onClick={() => handleNavClick('join')}
              className="bg-emerald-600 hover:bg-emerald-700 text-white font-sans text-xs lg:text-sm font-bold px-5 py-2.5 rounded-xl shadow-lg shadow-emerald-100 hover:shadow-emerald-200 transition-all duration-300 hover:-translate-y-0.5 cursor-pointer flex items-center space-x-1.5"
            >
              <Sparkles className="h-4 w-4" />
              <span>Join Us / Volunteer</span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center md:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 rounded-lg text-gray-600 hover:text-emerald-600 hover:bg-emerald-50 focus:outline-none focus:ring-2 focus:ring-emerald-500"
              aria-label="Toggle Menu"
            >
              {isMobileMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white/98 backdrop-blur-lg border-t border-emerald-50 shadow-xl transition-all duration-300">
          <div className="px-4 pt-3 pb-6 space-y-3.5">
            {navItems.map((item) => (
              <button
                key={item.target}
                onClick={() => handleNavClick(item.target)}
                className="block w-full text-left font-sans text-base font-semibold text-gray-700 hover:text-emerald-600 hover:bg-emerald-50/50 py-2 px-3 rounded-lg transition-all"
              >
                {item.label}
              </button>
            ))}
            <div className="pt-4 border-t border-gray-100 flex flex-col space-y-3">
              <button
                onClick={() => handleNavClick('join')}
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white text-center font-sans font-bold py-3 rounded-xl shadow-lg shadow-emerald-100 transition-all flex items-center justify-center space-x-2"
              >
                <Sparkles className="h-4 w-4" />
                <span>Become a Volunteer</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

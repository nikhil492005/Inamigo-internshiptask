import { useState } from 'react';
import { Camera, Eye, X, HelpCircle, ArrowUpRight, Share2 } from 'lucide-react';
import { GALLERY_DATA } from '../data';
import { GalleryItem } from '../types';

export default function Gallery() {
  const [filter, setFilter] = useState<string>('all');
  const [lightboxImage, setLightboxImage] = useState<GalleryItem | null>(null);
  const [copiedText, setCopiedText] = useState<boolean>(false);

  const filteredItems = filter === 'all'
    ? GALLERY_DATA
    : GALLERY_DATA.filter(item => item.category === filter);

  const filterButtons = [
    { value: 'all', label: 'All Photos' },
    { value: 'education', label: 'Education' },
    { value: 'hunger', label: 'Hunger Drives' },
    { value: 'environment', label: 'Afforestation' },
    { value: 'animal', label: 'Strays' },
    { value: 'women', label: 'Upskilling' },
    { value: 'capacity', label: 'Capacity Building' }
  ];

  const handleShareImage = (caption: string) => {
    navigator.clipboard.writeText(`${caption} #InAmigos`);
    setCopiedText(true);
    setTimeout(() => setCopiedText(false), 2000);
  };

  return (
    <section id="gallery" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center space-x-1.5 bg-emerald-100 text-emerald-800 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider font-sans">
            <Camera className="h-3.5 w-3.5" />
            <span>Spreading Empathy with Visuals</span>
          </div>
          <h2 className="font-sans font-black text-3xl sm:text-4xl text-gray-900 tracking-tight">
            Our Social Impact Gallery
          </h2>
          <p className="text-gray-650 text-sm sm:text-base font-sans leading-relaxed">
            A window into the groundwork done by real content writers, social directors, and grounds teams. 
            Step inside to see real Smiles of Hope, tree plantations, and canine caring drives!
          </p>
        </div>

        {/* Gallery Filters */}
        <div className="flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 mb-10 max-w-2xl mx-auto">
          {filterButtons.map((btn) => (
            <button
              key={btn.value}
              onClick={() => setFilter(btn.value)}
              className={`font-sans text-xs sm:text-sm font-bold px-3 py-1.5 rounded-lg border transition-all cursor-pointer ${
                filter === btn.value
                  ? 'bg-emerald-600 text-white border-emerald-600 shadow-sm'
                  : 'bg-white text-gray-600 border-gray-100 hover:bg-emerald-50/50 hover:border-emerald-200'
              }`}
            >
              {btn.label}
            </button>
          ))}
        </div>

        {/* Dynamic Image Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              onClick={() => setLightboxImage(item)}
              className="group bg-slate-50 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100/50 cursor-pointer text-left"
            >
              <div className="relative overflow-hidden aspect-[4/3] bg-emerald-50/20">
                
                {/* Visual scale effect inside image */}
                <img
                  src={item.imageUrl}
                  alt={item.caption}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />

                {/* Hover overlay masking */}
                <div className="absolute inset-0 bg-emerald-950/45 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div className="bg-white/95 text-emerald-800 p-3 rounded-full shadow-lg transform translate-y-3 group-hover:translate-y-0 transition-transform duration-300">
                    <Eye className="h-5 w-5" />
                  </div>
                </div>

                {/* Floated pill of category */}
                <div className="absolute top-4 left-4">
                  <span className="text-[9px] font-bold font-mono tracking-wider uppercase text-white bg-slate-900/80 backdrop-blur-sm shadow border border-white/10 px-2 py-0.5 rounded-md">
                    {item.category}
                  </span>
                </div>
              </div>

              {/* Photo description text */}
              <div className="p-5 space-y-1.5">
                <p className="text-xs text-emerald-700 font-extrabold uppercase font-sans tracking-wide">
                  {item.projectAssociated}
                </p>
                <h4 className="text-gray-900 font-sans font-bold text-sm leading-snug truncate">
                  {item.caption}
                </h4>
                <div className="flex items-center text-[11px] text-gray-405 font-bold space-x-1">
                  <span>Zoom Photo</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Empty state fallback */}
        {filteredItems.length === 0 && (
          <div className="text-center py-16 bg-slate-50/50 rounded-2xl border border-dashed border-slate-200">
            <HelpCircle className="h-10 w-10 text-gray-400 mx-auto mb-3" />
            <h4 className="text-sm font-bold text-gray-800">No photos in this category yet</h4>
            <p className="text-xs text-gray-500 mt-1">Our team is organizing field campaigns right now. Keep checking!</p>
          </div>
        )}

        {/* Lightbox zoomed modal */}
        {lightboxImage && (
          <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
            
            {/* Dark background canopy */}
            <div
              onClick={() => setLightboxImage(null)}
              className="fixed inset-0 bg-slate-900/85 backdrop-blur-sm"
            ></div>

            {/* Lightbox frame panel */}
            <div className="relative bg-white rounded-3xl max-w-4xl w-full overflow-hidden shadow-2xl border border-white/10 p-4 sm:p-5 animate-in fade-in zoom-in-95 duration-200 z-10 text-left">
              
              {/* Close Button top corner */}
              <button
                onClick={() => setLightboxImage(null)}
                className="absolute top-6 right-6 p-2 rounded-full bg-slate-100 hover:bg-slate-250 text-gray-800 hover:text-black shadow transition-all cursor-pointer z-20"
                aria-label="Close zoomed image"
              >
                <X className="h-4.5 w-4.5" />
              </button>

              {/* Grid content */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
                
                {/* Visual section */}
                <div className="lg:col-span-8 rounded-2xl overflow-hidden aspect-[4/3] bg-emerald-50/40 relative">
                  <img
                    src={lightboxImage.imageUrl}
                    alt={lightboxImage.caption}
                    className="w-full h-full object-cover scale-[1.002]"
                    referrerPolicy="no-referrer"
                  />
                </div>

                {/* Metadata details */}
                <div className="lg:col-span-4 p-2 sm:p-4 space-y-5">
                  <div className="space-y-1.5">
                    <span className="text-[10px] font-black font-mono tracking-widest text-emerald-700 uppercase bg-emerald-50 border border-emerald-100 px-2.5 py-1 rounded-md">
                      Pillar: {lightboxImage.category}
                    </span>
                    <h3 className="text-lg font-sans font-black text-gray-950 leading-tight mt-3">
                      {lightboxImage.projectAssociated}
                    </h3>
                  </div>

                  <p className="text-gray-650 font-sans text-xs sm:text-sm leading-relaxed p-4 bg-slate-50 rounded-xl">
                    "{lightboxImage.caption}"
                  </p>

                  {/* Actions inside Lightbox */}
                  <div className="space-y-3 pt-2">
                    <button
                      onClick={() => handleShareImage(lightboxImage.caption)}
                      className="w-full bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold py-2.5 px-4 rounded-xl transition-all flex items-center justify-center space-x-2 cursor-pointer"
                    >
                      <Share2 className="h-4 w-4" />
                      <span>{copiedText ? 'Hashtags Copied!' : 'Copy Caption & Hashtags'}</span>
                    </button>
                    
                    <button
                      onClick={() => setLightboxImage(null)}
                      className="w-full bg-slate-100 hover:bg-slate-200 text-gray-700 text-xs font-bold py-2.5 px-4 rounded-xl transition-all cursor-pointer text-center"
                    >
                      Close Zoom View
                    </button>
                  </div>
                </div>

              </div>

            </div>
          </div>
        )}

      </div>
    </section>
  );
}

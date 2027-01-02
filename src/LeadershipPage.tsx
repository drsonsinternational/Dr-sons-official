import React, { useEffect } from 'react';
import { motion } from 'motion/react';
import { ChevronRight } from 'lucide-react';

export interface DirectorProfile {
  id: string;
  name: string;
  title: string;
  din: string;
  image: string;
}

interface LeadershipPageProps {
  onNavigateHome: (sectionId?: string) => void;
}

export const DIRECTORS: DirectorProfile[] = [
  {
    id: 'kapil-yadav',
    name: 'Kapil Yadav',
    title: 'Director',
    din: '12077638',
    image: '/assets/leadership/kapil_yadav.webp'
  },
  {
    id: 'rohit-yadav',
    name: 'Rohit Yadav',
    title: 'Director',
    din: '12077637',
    image: '/assets/leadership/rohit_yadav.webp'
  }
];

export default function LeadershipPage({ onNavigateHome }: LeadershipPageProps) {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  return (
    <div className="w-full bg-[#f8f7f4] text-neutral-900 min-h-[calc(100vh-140px)]">
      <div className="w-full max-w-6xl mx-auto px-5 sm:px-8 lg:px-12 pt-8 sm:pt-12 pb-16 sm:pb-24">
        {/* Subtle Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-[11px] text-neutral-400 mb-6">
          <button
            type="button"
            onClick={() => onNavigateHome()}
            className="hover:text-[#0a2318] transition-colors cursor-pointer"
          >
            Home
          </button>
          <ChevronRight className="w-3 h-3" />
          <span className="text-neutral-600 font-medium">Leadership</span>
        </nav>

        {/* Minimal Serif Header & Concise Intro */}
        <motion.header
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-md space-y-3 mb-10 sm:mb-14"
        >
          <h1
            className="text-4xl sm:text-[2.75rem] font-medium tracking-tight text-[#0a2318] leading-none"
            style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
          >
            Leadership
          </h1>
          <p className="text-xs sm:text-[13px] text-neutral-600 leading-relaxed">
            Our Board of Directors leads D R &amp; Sons International Private Limited with commitment to food safety standards, automated processing quality, and reliable supply.
          </p>
        </motion.header>

        {/* Clean Portrait Grid with Architectural Bottom-Left Caption Notch */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
          {DIRECTORS.map((director, idx) => (
            <motion.article
              key={director.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.08 + idx * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="group relative aspect-[4/4.2] w-full rounded-xl overflow-hidden bg-[#eae9e4]"
            >
              <img
                src={director.image}
                alt={`${director.name}, ${director.title}`}
                className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.02]"
              />

              {/* Bottom-Left Canvas Notch (Name, Designation & DIN) */}
              <div className="absolute bottom-0 left-0 bg-[#f8f7f4] pt-2.5 pr-5 pb-1.5 rounded-tr-xl max-w-[85%]">
                <h2 className="text-sm sm:text-[15px] font-semibold text-neutral-900 leading-snug">
                  {director.name}
                </h2>
                <p className="text-[11px] text-neutral-600 leading-tight mt-0.5">
                  {director.title} · <span className="font-mono tabular-nums text-neutral-500">DIN: {director.din}</span>
                </p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </div>
  );
}

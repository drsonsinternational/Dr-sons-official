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

const GOVERNANCE_PILLARS = [
  {
    title: 'Statutory & Food Safety Compliance',
    description:
      'Direct board-level oversight of FSSAI licensing, BIS IS 14543:2004 mineral water standards, and batch-level Certificate of Analysis verification.'
  },
  {
    title: 'Cleanroom & Processing Infrastructure',
    description:
      'Disciplined engineering across low-temperature spray drying, double-drum dehydration, reverse osmosis ozonation, and automated rotary bottling.'
  },
  {
    title: 'Accountable Commercial Governance',
    description:
      'Incorporated under the Companies Act, 2013 with clear operational accountability across institutional contracts and bulk supply schedules.'
  }
];

export default function LeadershipPage({ onNavigateHome }: LeadershipPageProps) {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  return (
    <div className="w-full bg-white text-neutral-900">
      {/* 1. Clean Breadcrumb Strip */}
      <div className="w-full border-b border-neutral-200 bg-[#fafbfa]">
        <div className="w-full max-w-6xl mx-auto px-4 sm:px-8 lg:px-12 py-3.5">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-neutral-500">
            <button
              type="button"
              onClick={() => onNavigateHome()}
              className="hover:text-[#0a2318] hover:underline transition-colors cursor-pointer"
            >
              Home
            </button>
            <ChevronRight className="w-3.5 h-3.5 text-neutral-400" />
            <span>Our company</span>
            <ChevronRight className="w-3.5 h-3.5 text-neutral-400" />
            <span className="text-neutral-900 font-semibold">Our leadership team</span>
          </nav>
        </div>
      </div>

      {/* 2. Redesigned Editorial Title Section (Deep Emerald Architectural Header) */}
      <section className="w-full bg-[#0a2318] text-white border-b border-emerald-950 relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.06] pointer-events-none"
          style={{
            backgroundImage: 'radial-gradient(#c2a76f 1px, transparent 1px)',
            backgroundSize: '28px 28px'
          }}
        />
        <div className="w-full max-w-6xl mx-auto px-4 sm:px-8 lg:px-12 py-12 sm:py-16 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-end"
          >
            <div className="lg:col-span-7 space-y-4">
              <div className="w-10 h-[2px] bg-[#c2a76f]" />
              <h1 className="text-3xl sm:text-5xl lg:text-[3.25rem] font-bold tracking-tight text-white leading-[1.08] text-balance">
                Our Leadership Team
              </h1>
            </div>

            <div className="lg:col-span-5 lg:border-l lg:border-white/15 lg:pl-8">
              <p className="text-sm sm:text-[15px] text-neutral-200 leading-relaxed font-normal">
                Steering D R &amp; Sons International Private Limited with statutory governance, cleanroom engineering discipline, and reliable commercial manufacturing supply.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 3. Board of Directors Portrait Grid (Single, Authoritative Placement) */}
      <section className="w-full py-12 sm:py-16 bg-white border-b border-neutral-200">
        <div className="w-full max-w-6xl mx-auto px-4 sm:px-8 lg:px-12 space-y-8 sm:space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 border-b border-neutral-200 pb-4">
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-neutral-900">
              Board of Directors
            </h2>
            <span className="text-xs font-mono text-neutral-500 tabular-nums">
              <strong className="text-[#0a2318]">02</strong> Directors · MCA Registered
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 sm:gap-10 max-w-3xl">
            {DIRECTORS.map((director, idx) => (
              <motion.article
                key={director.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.45, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="group flex flex-col"
              >
                {/* Clean Neutral Studio Portrait */}
                <div className="aspect-[4/5] w-full bg-[#e9ebed] overflow-hidden mb-4 border border-neutral-200/80">
                  <img
                    src={director.image}
                    alt={`${director.name}, ${director.title}`}
                    className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                  />
                </div>

                {/* Name, Designation & DIN Number */}
                <h3 className="text-lg sm:text-xl font-bold tracking-tight text-neutral-900">
                  {director.name}
                </h3>
                <p className="text-xs sm:text-sm font-medium text-[#0a2318] mt-0.5">
                  {director.title}
                </p>
                <p className="text-xs font-mono text-neutral-500 mt-1 tabular-nums">
                  DIN: {director.din}
                </p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Clean Governance Standards Row */}
      <section className="w-full py-12 sm:py-16 bg-[#fafbfa]">
        <div className="w-full max-w-6xl mx-auto px-4 sm:px-8 lg:px-12 space-y-8">
          <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-neutral-900">
            Governance Standards
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {GOVERNANCE_PILLARS.map((pillar, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-30px' }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className="border-t border-neutral-300 pt-5 space-y-2"
              >
                <h3 className="text-sm sm:text-base font-semibold text-neutral-900">
                  {pillar.title}
                </h3>
                <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
                  {pillar.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

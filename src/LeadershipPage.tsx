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

      {/* 2. Editorial Split Hero (Johnson & Johnson Corporate Reference) */}
      <section className="w-full border-b border-neutral-200 bg-white">
        <div className="w-full max-w-6xl mx-auto px-4 sm:px-8 lg:px-12 py-12 sm:py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
            {/* Left: Clean Editorial Portraits */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-6 grid grid-cols-2 gap-3 sm:gap-4"
            >
              {DIRECTORS.map((director) => (
                <div
                  key={`hero-${director.id}`}
                  className="aspect-[4/5] w-full bg-[#e9ebed] overflow-hidden"
                >
                  <img
                    src={director.image}
                    alt={`${director.name}, ${director.title}`}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              ))}
            </motion.div>

            {/* Right: Clean Editorial Display Title */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-6 space-y-5 lg:pl-4"
            >
              <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-normal tracking-tight text-neutral-900 leading-[1.08]">
                Our leadership team
              </h1>

              <p className="text-sm sm:text-base text-neutral-600 leading-relaxed max-w-lg">
                Our Board of Directors leads D R &amp; Sons International Private Limited with strict commitment to food safety standards, automated processing quality, and reliable commercial supply.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 3. Board of Directors Portrait Grid (Name, Designation & DIN Only) */}
      <section className="w-full py-14 sm:py-20 bg-white border-b border-neutral-200">
        <div className="w-full max-w-6xl mx-auto px-4 sm:px-8 lg:px-12 space-y-10">
          <h2 className="text-2xl sm:text-3xl font-normal tracking-tight text-neutral-900">
            Board of Directors
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10">
            {DIRECTORS.map((director, idx) => (
              <motion.article
                key={director.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.45, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-col"
              >
                {/* Clean Neutral Studio Portrait */}
                <div className="aspect-[4/5] w-full bg-[#e9ebed] overflow-hidden mb-4">
                  <img
                    src={director.image}
                    alt={`${director.name}, ${director.title}`}
                    className="w-full h-full object-cover object-top"
                  />
                </div>

                {/* Name, Designation & DIN Number */}
                <h3 className="text-base sm:text-lg font-medium text-neutral-900">
                  {director.name}
                </h3>
                <p className="text-xs sm:text-sm text-neutral-600 mt-1">
                  {director.title}
                </p>
                <p className="text-xs font-mono text-neutral-500 mt-0.5 tabular-nums">
                  DIN: {director.din}
                </p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Clean Governance Standards Row */}
      <section className="w-full py-14 sm:py-16 bg-[#fafbfa]">
        <div className="w-full max-w-6xl mx-auto px-4 sm:px-8 lg:px-12 space-y-8">
          <h2 className="text-xl sm:text-2xl font-normal tracking-tight text-neutral-900">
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

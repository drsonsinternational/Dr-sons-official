import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, ArrowRight, ChevronRight } from 'lucide-react';

export interface DirectorProfile {
  id: string;
  name: string;
  title: string;
  din: string;
  entity: string;
  image: string;
  overview: string[];
  oversightAreas: {
    area: string;
    detail: string;
  }[];
}

interface LeadershipPageProps {
  selectedDirectorId: string | null;
  onSelectDirector: (directorId: string | null) => void;
  onNavigateHome: (sectionId?: string) => void;
}

export const DIRECTORS: DirectorProfile[] = [
  {
    id: 'kapil-yadav',
    name: 'Kapil Yadav',
    title: 'Director',
    din: '12077638',
    entity: 'D R & Sons International Private Limited',
    image: '/assets/leadership/kapil_yadav.webp',
    overview: [
      'Kapil Yadav serves as Director of D R & Sons International Private Limited, overseeing corporate governance, multi-line manufacturing operations, and institutional commercial partnerships across all four certified production divisions.',
      'Working closely with plant engineering and regulatory compliance teams, he directs long-term capacity planning across spray-dried fruit and vegetable powders, dehydrated flakes, packaged drinking mineral water, and non-alcoholic beverages.'
    ],
    oversightAreas: [
      {
        area: 'Corporate & Statutory Governance',
        detail: 'Board-level oversight of Ministry of Corporate Affairs (MCA) compliance, FSSAI licensing frameworks, and commercial contract administration.'
      },
      {
        area: 'Manufacturing Infrastructure',
        detail: 'Strategic planning and capital expansion across drying towers, double-pass reverse osmosis systems, and cleanroom automated bottling lines.'
      },
      {
        area: 'Commercial & B2B Partnerships',
        detail: 'Direct stewardship of private-label bottling contracts, bulk ingredient supply agreements, and national distribution relationships.'
      },
      {
        area: 'Quality Assurance Policy',
        detail: 'Enforcing lot-specific Certificate of Analysis (COA) verification and traceable batch standards across every dispatched shipment.'
      }
    ]
  },
  {
    id: 'rohit-yadav',
    name: 'Rohit Yadav',
    title: 'Director',
    din: '12077637',
    entity: 'D R & Sons International Private Limited',
    image: '/assets/leadership/rohit_yadav.webp',
    overview: [
      'Rohit Yadav serves as Director of D R & Sons International Private Limited, leading agricultural procurement discipline, production process engineering, and nationwide supply chain execution.',
      'He oversees farm-gate raw material sourcing, BIS IS 14543:2004 packaged drinking water conformity, and cleanroom packaging workflows to maintain consistent commercial delivery schedules.'
    ],
    oversightAreas: [
      {
        area: 'Procurement & Raw Material Traceability',
        detail: 'Direct farm-gate sourcing and incoming Brix, moisture, and purity grading for fresh agricultural produce and starch inputs.'
      },
      {
        area: 'Cleanroom & BIS Compliance',
        detail: 'Operational supervision of BIS IS 14543:2004 water purification protocols (250ml, 300ml, 500ml, and 1L categories) and Legal Metrology labeling standards.'
      },
      {
        area: 'Process Efficiency & Packaging',
        detail: 'Continuous optimization across drum dehydration, rotary aseptic filling, nitrogen-flushed barrier packing, and optical inspection lines.'
      },
      {
        area: 'Distribution & Logistics',
        detail: 'Managing institutional delivery timelines, palletized warehouse dispatch, and wholesale trade fulfillment.'
      }
    ]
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

export default function LeadershipPage({
  selectedDirectorId,
  onSelectDirector,
  onNavigateHome
}: LeadershipPageProps) {
  const selectedDirector = DIRECTORS.find((d) => d.id === selectedDirectorId) || null;
  const otherDirector = selectedDirector
    ? DIRECTORS.find((d) => d.id !== selectedDirector.id) || null
    : null;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [selectedDirectorId]);

  return (
    <div className="w-full bg-white text-neutral-900">
      <AnimatePresence mode="wait">
        {selectedDirector ? (
          /* ================================================================
             DEDICATED DIRECTOR PROFILE PAGE (e.g. #leadership/kapil-yadav)
             ================================================================ */
          <motion.div
            key={`profile-${selectedDirector.id}`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Breadcrumb Navigation */}
            <div className="w-full border-b border-neutral-200 bg-[#fafbfa]">
              <div className="w-full max-w-6xl mx-auto px-4 sm:px-8 lg:px-12 py-3.5 flex flex-wrap items-center justify-between gap-3 text-xs">
                <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-neutral-500">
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
                  <button
                    type="button"
                    onClick={() => onSelectDirector(null)}
                    className="hover:text-[#0a2318] hover:underline transition-colors cursor-pointer"
                  >
                    Our leadership team
                  </button>
                  <ChevronRight className="w-3.5 h-3.5 text-neutral-400" />
                  <span className="text-neutral-900 font-semibold">{selectedDirector.name}</span>
                </nav>

                <button
                  type="button"
                  onClick={() => onSelectDirector(null)}
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-[#0a2318] hover:underline cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>All Directors</span>
                </button>
              </div>
            </div>

            {/* Dedicated Full-Page Profile Layout */}
            <section className="w-full py-12 sm:py-16 lg:py-20 bg-white">
              <div className="w-full max-w-6xl mx-auto px-4 sm:px-8 lg:px-12">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
                  {/* Left Column: Full Unclipped Portrait + Direct Corporate Record */}
                  <div className="lg:col-span-5 space-y-6">
                    <div className="aspect-[4/5] w-full max-w-[440px] bg-[#e9ebed] overflow-hidden">
                      <img
                        src={selectedDirector.image}
                        alt={`${selectedDirector.name}, ${selectedDirector.title}`}
                        className="w-full h-full object-cover object-top"
                      />
                    </div>

                    <div className="max-w-[440px] border-t border-neutral-200 pt-5 space-y-3 text-xs text-neutral-600">
                      <div className="flex justify-between gap-4 border-b border-neutral-100 pb-2.5">
                        <span className="text-neutral-500">Appointment</span>
                        <span className="font-semibold text-neutral-900">{selectedDirector.title}</span>
                      </div>
                      <div className="flex justify-between gap-4 border-b border-neutral-100 pb-2.5">
                        <span className="text-neutral-500">DIN</span>
                        <span className="font-mono font-semibold text-neutral-900 tabular-nums">{selectedDirector.din}</span>
                      </div>
                      <div className="flex justify-between gap-4 border-b border-neutral-100 pb-2.5">
                        <span className="text-neutral-500">Company</span>
                        <span className="font-medium text-neutral-900 text-right">D R &amp; Sons International Pvt. Ltd.</span>
                      </div>
                      <div className="flex justify-between gap-4 border-b border-neutral-100 pb-2.5">
                        <span className="text-neutral-500">Office Desk</span>
                        <span className="font-medium text-neutral-900">contact@drsonsinternational.com</span>
                      </div>
                      <div className="flex justify-between gap-4">
                        <span className="text-neutral-500">Direct Line</span>
                        <span className="font-medium text-neutral-900 tabular-nums">+91 8077622461</span>
                      </div>
                    </div>
                  </div>

                  {/* Right Column: Editorial Biography & Areas of Oversight */}
                  <div className="lg:col-span-7 space-y-10">
                    <header className="border-b border-neutral-200 pb-6 space-y-2">
                      <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-neutral-900 leading-tight">
                        {selectedDirector.name}
                      </h1>
                      <p className="text-base sm:text-lg font-medium text-[#0a2318]">
                        {selectedDirector.title} · <span className="font-mono text-sm tabular-nums text-neutral-700">DIN: {selectedDirector.din}</span>
                      </p>
                      <p className="text-xs sm:text-sm text-neutral-500">
                        {selectedDirector.entity}
                      </p>
                    </header>

                    {/* Biography */}
                    <div className="space-y-4">
                      <h2 className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
                        Biography
                      </h2>
                      <div className="space-y-4 text-sm sm:text-base text-neutral-700 leading-relaxed">
                        {selectedDirector.overview.map((paragraph, pIdx) => (
                          <p key={pIdx}>{paragraph}</p>
                        ))}
                      </div>
                    </div>

                    {/* Clean Key Oversight Section (No emojis, no pill clutter) */}
                    <div className="space-y-4">
                      <h2 className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
                        Key Responsibilities
                      </h2>
                      <div className="border-t border-neutral-200 divide-y divide-neutral-200">
                        {selectedDirector.oversightAreas.map((item, idx) => (
                          <div key={idx} className="py-4 space-y-1">
                            <h3 className="text-sm sm:text-base font-semibold text-neutral-900">
                              {item.area}
                            </h3>
                            <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed">
                              {item.detail}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Profile Navigation Footer */}
                    <div className="pt-4 border-t border-neutral-200 flex flex-wrap items-center justify-between gap-4">
                      <button
                        type="button"
                        onClick={() => onNavigateHome('inquiry-desk')}
                        className="px-5 py-2.5 bg-[#0a2318] hover:bg-[#143e2b] text-white text-xs font-semibold uppercase tracking-wider rounded-md inline-flex items-center gap-2 transition-colors cursor-pointer"
                      >
                        <span>Contact Trade Desk</span>
                        <ArrowRight className="w-3.5 h-3.5 text-[#c2a76f]" />
                      </button>

                      {otherDirector && (
                        <button
                          type="button"
                          onClick={() => onSelectDirector(otherDirector.id)}
                          className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-neutral-700 hover:text-[#0a2318] hover:underline cursor-pointer"
                        >
                          <span>View {otherDirector.name} ({otherDirector.title})</span>
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </motion.div>
        ) : (
          /* ================================================================
             LEADERSHIP TEAM DIRECTORY PAGE (#leadership)
             ================================================================ */
          <motion.div
            key="leadership-index"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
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

            {/* 2. Editorial Split Hero (J&J Reference Proportions) */}
            <section className="w-full border-b border-neutral-200 bg-white">
              <div className="w-full max-w-6xl mx-auto px-4 sm:px-8 lg:px-12 py-12 sm:py-16 lg:py-20">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
                  {/* Left: Clean Editorial Portraits (No Overlay Text Badges) */}
                  <motion.div
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                    className="lg:col-span-6 grid grid-cols-2 gap-3 sm:gap-4"
                  >
                    {DIRECTORS.map((director) => (
                      <button
                        key={`hero-${director.id}`}
                        type="button"
                        onClick={() => onSelectDirector(director.id)}
                        className="group relative aspect-[4/5] w-full bg-[#e9ebed] overflow-hidden cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0a2318]"
                        aria-label={`Open profile page for ${director.name}`}
                      >
                        <img
                          src={director.image}
                          alt={`${director.name}, ${director.title}`}
                          className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                        />
                      </button>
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

            {/* 3. Board of Directors Portrait Grid (J&J Executive Committee Clean Grid) */}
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
                      onClick={() => onSelectDirector(director.id)}
                      className="group cursor-pointer flex flex-col"
                    >
                      {/* Clean Neutral Studio Portrait */}
                      <div className="aspect-[4/5] w-full bg-[#e9ebed] overflow-hidden mb-4">
                        <img
                          src={director.image}
                          alt={`${director.name}, ${director.title}`}
                          className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                        />
                      </div>

                      {/* Clean Typography Directly Below Portrait */}
                      <h3 className="text-base sm:text-lg font-medium text-neutral-900 group-hover:text-[#0a2318] group-hover:underline underline-offset-4 decoration-[#c2a76f] transition-colors">
                        {director.name}
                      </h3>
                      <p className="text-xs sm:text-sm text-neutral-600 mt-1">
                        {director.title}
                      </p>
                      <p className="text-[11px] font-mono text-neutral-500 mt-0.5 tabular-nums">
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
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

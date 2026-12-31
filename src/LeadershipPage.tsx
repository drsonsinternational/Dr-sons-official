import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowRight,
  Building2,
  ChevronRight,
  MessageSquare,
  ShieldCheck,
  Sparkles,
  X
} from 'lucide-react';

export interface DirectorProfile {
  id: string;
  name: string;
  title: string;
  entity: string;
  image: string;
  focusLine: string;
  overview: string;
  responsibilities: string[];
}

interface LeadershipPageProps {
  onNavigateHome: (sectionId?: string) => void;
}

const DIRECTORS: DirectorProfile[] = [
  {
    id: 'kapil-yadav',
    name: 'Kapil Yadav',
    title: 'Director',
    entity: 'D R & Sons International Private Limited',
    image: '/assets/leadership/kapil_yadav.webp',
    focusLine: 'Board Governance, Plant Operations & Commercial Strategy',
    overview:
      'Kapil Yadav serves on the Board of Directors of D R & Sons International Private Limited, overseeing enterprise governance, multi-line manufacturing infrastructure, and strategic B2B partnerships across all four certified production divisions.',
    responsibilities: [
      'Corporate Governance & Regulatory Stewardship (MCA & FSSAI)',
      'Multi-Line Production Infrastructure & Capacity Expansion',
      'Enterprise Client Relations & Contract Manufacturing Desk',
      'Long-Term Capital Allocation & Quality Assurance Oversight'
    ]
  },
  {
    id: 'sachin-yadav',
    name: 'Sachin Yadav',
    title: 'Director',
    entity: 'D R & Sons International Private Limited',
    image: '/assets/leadership/sachin_yadav.webp',
    focusLine: 'Supply Chain Integrity, Process Engineering & Distribution',
    overview:
      'Sachin Yadav serves on the Board of Directors of D R & Sons International Private Limited, guiding procurement discipline, food safety compliance, cleanroom packaging standards, and commercial distribution channels across domestic and export markets.',
    responsibilities: [
      'Farm-Gate Raw Material Sourcing & Batch Traceability',
      'BIS IS 14543:2004 & ISO Cleanroom Operational Standards',
      'Institutional Distribution & Retail Partner Networks',
      'Process Efficiency, Cost Discipline & Delivery Assurance'
    ]
  }
];

const GOVERNANCE_PILLARS = [
  {
    index: '01',
    title: 'Regulatory & Food Safety Rigor',
    description:
      'Direct board-level oversight of FSSAI licensing, BIS IS 14543:2004 mineral water standards, and NABL-calibrated Certificate of Analysis workflows.'
  },
  {
    index: '02',
    title: 'Modern Processing Architecture',
    description:
      'Continuous investment across spray drying, drum dehydration, double-pass RO purification, and Class 1,000 automated cleanroom bottling lines.'
  },
  {
    index: '03',
    title: 'Accountable B2B Partnerships',
    description:
      'Transparent corporate governance under the Companies Act, 2013 with direct executive accountability for commercial schedules and product consistency.'
  }
];

export default function LeadershipPage({ onNavigateHome }: LeadershipPageProps) {
  const [selectedDirector, setSelectedDirector] = useState<DirectorProfile | null>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedDirector(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div className="w-full bg-white text-neutral-900">
      {/* 1. BREADCRUMB STRIP (Johnson & Johnson Corporate Reference) */}
      <div className="w-full border-b border-neutral-200 bg-[#fafbfa]">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 py-3 flex flex-wrap items-center justify-between gap-2 text-xs">
          <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-neutral-500">
            <button
              type="button"
              onClick={() => onNavigateHome()}
              className="hover:text-[#0a2318] hover:underline transition-colors cursor-pointer font-medium"
            >
              Home
            </button>
            <ChevronRight className="w-3.5 h-3.5 text-neutral-400" />
            <span className="text-neutral-500">Our Company</span>
            <ChevronRight className="w-3.5 h-3.5 text-neutral-400" />
            <span className="text-[#0a2318] font-semibold">Our Leadership Team</span>
          </nav>

          <span className="text-[11px] font-mono uppercase tracking-wider text-neutral-500 tabular-nums">
            Board of Directors · Est. 2026
          </span>
        </div>
      </div>

      {/* 2. EDITORIAL HERO SPLIT (Portrait Diptych Left + Display Typography Right) */}
      <section className="w-full border-b border-neutral-200 bg-white overflow-hidden">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 py-10 sm:py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
            {/* Left Column: Studio Executive Diptych */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-6"
            >
              <div className="grid grid-cols-2 gap-3 sm:gap-4 bg-[#f3f4f3] p-3 sm:p-4 rounded-2xl border border-neutral-200/80 shadow-sm">
                {DIRECTORS.map((director, idx) => (
                  <motion.button
                    key={`hero-portrait-${director.id}`}
                    type="button"
                    onClick={() => setSelectedDirector(director)}
                    initial={{ opacity: 0, scale: 0.97 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: 0.1 + idx * 0.1, ease: [0.22, 1, 0.36, 1] }}
                    whileHover={{ y: -3 }}
                    className="group relative aspect-[4/5] w-full overflow-hidden rounded-xl bg-[#e6e8ea] text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0a2318]"
                    aria-label={`View profile for ${director.name}, ${director.title}`}
                  >
                    <img
                      src={director.image}
                      alt={`${director.name}, ${director.title} at D R & Sons International`}
                      className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                    />
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0a2318]/90 via-[#0a2318]/45 to-transparent p-3 sm:p-4 transition-opacity">
                      <span className="block text-xs sm:text-sm font-bold text-white leading-tight">
                        {director.name}
                      </span>
                      <span className="block text-[10px] sm:text-[11px] font-medium text-[#c2a76f] mt-0.5">
                        {director.title}
                      </span>
                    </div>
                  </motion.button>
                ))}
              </div>
            </motion.div>

            {/* Right Column: Editorial Headline & Governance Statement */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-6 space-y-5 lg:pl-4"
            >
              <div className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-widest text-emerald-900 font-semibold">
                <span className="w-6 h-[1.5px] bg-[#c2a76f]" />
                <span>Corporate Governance</span>
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-[3.25rem] font-bold tracking-tight text-neutral-900 leading-[1.08] text-balance">
                Our leadership team
              </h1>

              <p className="text-sm sm:text-base text-neutral-600 leading-relaxed max-w-xl">
                Guided by accountability, cleanroom engineering discipline, and statutory integrity, our Board of Directors steers D R &amp; Sons International Private Limited across agricultural dehydration, mineral water purification, and cleanroom beverage manufacturing.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <a
                  href="#board-of-directors"
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById('board-of-directors')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="px-5 py-2.5 bg-[#0a2318] hover:bg-[#143e2b] text-white text-xs font-semibold uppercase tracking-wider rounded-md inline-flex items-center gap-2 transition-colors shadow-xs cursor-pointer"
                >
                  <span>Meet the Directors</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#c2a76f]" />
                </a>

                <button
                  type="button"
                  onClick={() => onNavigateHome('inquiry-desk')}
                  className="px-5 py-2.5 bg-white hover:bg-neutral-50 text-neutral-800 border border-neutral-300 text-xs font-semibold uppercase tracking-wider rounded-md transition-colors cursor-pointer"
                >
                  Commercial Desk
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 3. BOARD OF DIRECTORS GRID (Uniform Studio Portrait Cards + Click-for-Bio Drawer) */}
      <section id="board-of-directors" className="w-full py-14 sm:py-20 bg-[#fbfdfb] border-b border-neutral-200">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 space-y-10 sm:space-y-12">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-neutral-200 pb-5"
          >
            <div>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-neutral-900">
                Board of Directors
              </h2>
              <p className="text-xs sm:text-sm text-neutral-600 mt-1.5 max-w-2xl">
                Select any director card to review board mandates, operational oversight areas, and corporate responsibilities.
              </p>
            </div>
            <span className="text-xs font-mono text-neutral-500 tabular-nums shrink-0">
              <strong className="text-[#0a2318]">02</strong> Appointed Directors
            </span>
          </motion.div>

          {/* 2-Column Balanced Executive Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-10 max-w-4xl">
            {DIRECTORS.map((director, idx) => (
              <motion.article
                key={director.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, delay: idx * 0.12, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -4 }}
                onClick={() => setSelectedDirector(director)}
                className="group bg-white border border-neutral-200 hover:border-[#0a2318]/40 rounded-2xl overflow-hidden shadow-xs hover:shadow-xl transition-all duration-300 cursor-pointer flex flex-col relative"
              >
                {/* Top Metallic Gold Hover Hairline */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#0a2318] via-[#c2a76f] to-[#0a2318] opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10" />

                {/* Studio Portrait Box (Uniform 4:5 Studio Framing) */}
                <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#e7e9eb]">
                  <motion.img
                    layoutId={`director-portrait-${director.id}`}
                    src={director.image}
                    alt={`${director.name} — ${director.title}, D R & Sons International Private Limited`}
                    className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />

                  {/* Subtle bottom gradient vignette on hover */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0a2318]/30 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
                </div>

                {/* Card Typography & Always-Visible Profile Trigger */}
                <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between space-y-4">
                  <div>
                    <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-neutral-900 group-hover:text-[#0a2318] transition-colors">
                      {director.name}
                    </h3>
                    <p className="text-sm font-semibold text-emerald-900 mt-1">
                      {director.title}
                    </p>
                    <p className="text-xs text-neutral-600 mt-2.5 leading-relaxed">
                      {director.focusLine}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-neutral-100 flex items-center justify-between text-xs font-semibold text-[#0a2318]">
                    <span>Executive Profile</span>
                    <ArrowRight className="w-4 h-4 text-[#c2a76f] group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. CORPORATE GOVERNANCE PILLARS */}
      <section className="w-full py-14 sm:py-16 bg-white border-b border-neutral-200">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 space-y-8">
          <div className="max-w-2xl">
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-neutral-900">
              Governance &amp; Operational Standards
            </h2>
            <p className="text-xs sm:text-sm text-neutral-600 mt-1">
              Registered corporate practices guiding our production lines, quality verification, and B2B trade relationships.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
            {GOVERNANCE_PILLARS.map((pillar, idx) => (
              <motion.div
                key={pillar.index}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-30px' }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className="p-5 sm:p-6 bg-[#fafbfa] border border-neutral-200 rounded-xl space-y-2.5"
              >
                <span className="text-xs font-mono font-bold text-[#c2a76f] tabular-nums block">
                  {pillar.index}
                </span>
                <h3 className="text-sm sm:text-base font-bold text-neutral-900">
                  {pillar.title}
                </h3>
                <p className="text-xs text-neutral-600 leading-relaxed">
                  {pillar.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. BOTTOM BOARD & COMMERCIAL DESK CTA */}
      <section className="w-full py-12 sm:py-16 bg-[#f4f7f5]">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-8 lg:px-12">
          <div className="bg-[#0a2318] text-white rounded-2xl p-6 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6 shadow-lg border border-emerald-900/40">
            <div className="space-y-2 max-w-2xl">
              <div className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-widest text-[#c2a76f]">
                <Building2 className="w-3.5 h-3.5" />
                <span>D R &amp; Sons International Private Limited</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
                Partner directly with our commercial leadership desk
              </h2>
              <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed">
                For contract manufacturing agreements, institutional bulk procurement, and statutory inquiries.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() => onNavigateHome('inquiry-desk')}
                className="px-5 py-3 bg-white hover:bg-neutral-100 text-[#0a2318] text-xs font-bold uppercase tracking-wider rounded-md flex items-center gap-2 transition-colors cursor-pointer"
              >
                <span>Request Quote</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#c2a76f]" />
              </button>

              <a
                href="https://wa.me/918077622461"
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-3 bg-white/10 hover:bg-white/20 text-white border border-white/25 text-xs font-semibold uppercase tracking-wider rounded-md flex items-center gap-2 transition-colors tabular-nums"
              >
                <MessageSquare className="w-3.5 h-3.5 text-emerald-300" />
                <span>WhatsApp: 8077622461</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 6. SHARED-LAYOUT EXECUTIVE BIO DRAWER (Framer Motion layoutId + Spring Physics) */}
      <AnimatePresence>
        {selectedDirector && (
          <div className="fixed inset-0 z-50">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.22 }}
              onClick={() => setSelectedDirector(null)}
              className="fixed inset-0 bg-black/60 backdrop-blur-xs"
            />

            {/* Sliding Drawer */}
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 32, stiffness: 300 }}
              role="dialog"
              aria-modal="true"
              aria-label={`Profile for ${selectedDirector.name}`}
              className="fixed top-0 right-0 h-full w-full max-w-lg bg-white shadow-2xl z-50 overflow-y-auto flex flex-col justify-between border-l border-neutral-200"
            >
              <div>
                {/* Sticky Drawer Header */}
                <div className="sticky top-0 bg-white/90 backdrop-blur-md px-6 py-4 border-b border-neutral-200 flex items-center justify-between z-10">
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-emerald-800" />
                    <span className="text-[11px] font-mono font-bold uppercase tracking-widest text-[#0a2318]">
                      Executive Profile
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedDirector(null)}
                    className="p-2 rounded-lg hover:bg-neutral-100 text-neutral-500 hover:text-neutral-900 transition-colors cursor-pointer"
                    aria-label="Close executive bio drawer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Drawer Body */}
                <div className="p-6 sm:p-8 space-y-6">
                  {/* Shared-Element Morph Portrait */}
                  <div className="relative aspect-[4/5] max-h-[340px] w-full rounded-xl overflow-hidden bg-[#e7e9eb] border border-neutral-200 shadow-xs">
                    <motion.img
                      layoutId={`director-portrait-${selectedDirector.id}`}
                      src={selectedDirector.image}
                      alt={selectedDirector.name}
                      className="w-full h-full object-cover object-top"
                    />
                  </div>

                  {/* Identity Block */}
                  <div className="border-b border-neutral-200 pb-4">
                    <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-neutral-900">
                      {selectedDirector.name}
                    </h2>
                    <p className="text-sm font-semibold text-emerald-900 mt-1">
                      {selectedDirector.title}
                    </p>
                    <p className="text-xs font-mono text-neutral-500 mt-1">
                      {selectedDirector.entity}
                    </p>
                  </div>

                  {/* Overview */}
                  <div className="space-y-2">
                    <h3 className="text-[11px] font-mono uppercase tracking-wider text-neutral-500 font-semibold">
                      Board Role &amp; Overview
                    </h3>
                    <p className="text-xs sm:text-sm text-neutral-700 leading-relaxed">
                      {selectedDirector.overview}
                    </p>
                  </div>

                  {/* Key Responsibilities */}
                  <div className="space-y-2.5">
                    <h3 className="text-[11px] font-mono uppercase tracking-wider text-neutral-500 font-semibold">
                      Core Board Responsibilities
                    </h3>
                    <ul className="space-y-2">
                      {selectedDirector.responsibilities.map((item, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2.5 p-3 bg-[#fafbfa] border border-neutral-200 rounded-lg text-xs text-neutral-800 font-medium"
                        >
                          <Sparkles className="w-3.5 h-3.5 text-[#c2a76f] shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* Drawer Footer */}
              <div className="p-5 sm:p-6 bg-[#fafbfa] border-t border-neutral-200 flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setSelectedDirector(null);
                    onNavigateHome('inquiry-desk');
                  }}
                  className="px-4 py-2 bg-[#0a2318] hover:bg-[#143e2b] text-white text-xs font-semibold uppercase tracking-wider rounded-md flex items-center gap-1.5 transition-colors cursor-pointer"
                >
                  <span>Contact Trade Desk</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#c2a76f]" />
                </button>

                <button
                  type="button"
                  onClick={() => setSelectedDirector(null)}
                  className="px-4 py-2 bg-white hover:bg-neutral-100 text-neutral-700 border border-neutral-300 text-xs font-semibold uppercase tracking-wider rounded-md transition-colors cursor-pointer"
                >
                  Close
                </button>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

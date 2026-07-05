"use client";

import { motion } from 'framer-motion';
import Link from 'next/link';
import { caseStudies } from '@/data/caseStudies';
import { ArrowRight, Trophy, Sparkles } from 'lucide-react';
import BottomCTA from '@/components/home/BottomCTA';

export default function CaseStudiesClient() {
  return (
    <main className="flex flex-col min-h-screen bg-brand-midnight-navy">
      {/* Hero section */}
      <section className="relative pt-36 pb-20 overflow-hidden">
        {/* Glow effects */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-brand-cyan-blue/5 blur-[120px] rounded-full pointer-events-none" />
        
        <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 bg-[#121c2d] border border-white/5 rounded-full px-4 py-1.5 mb-6"
          >
            <Trophy className="text-brand-cyan-blue" size={14} />
            <span className="text-[11px] font-bold tracking-widest uppercase text-brand-cyan-blue font-orbitron">
              Proven Case Studies
            </span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl md:text-5xl font-black font-orbitron text-white leading-tight mb-6"
          >
            Data-Driven Success <br />
            <span className="text-brand-cyan-blue">Stories</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-brand-cool-gray max-w-2xl mx-auto text-lg leading-relaxed"
          >
            See how B2B and SaaS companies reduced CAC, unlocked high-intent organic traction, and accelerated qualified pipeline value.
          </motion.p>
        </div>
      </section>

      {/* Grid section */}
      <section className="pb-24 container mx-auto px-6 max-w-7xl">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {caseStudies.map((study, i) => (
            <Link 
              href={`/case-studies/${study.slug}/`} 
              key={study.slug} 
              className="group block h-full"
            >
              <motion.div
                whileHover={{ y: -6 }}
                transition={{ duration: 0.2 }}
                className="bg-[#0b101a] border border-white/5 hover:border-brand-cyan-blue/30 transition-all rounded-2xl p-8 h-full flex flex-col justify-between cursor-pointer"
              >
                <div>
                  <div className="flex justify-between items-start mb-8">
                    <span className="text-[10px] font-bold tracking-wider text-brand-cyan-blue uppercase bg-brand-cyan-blue/10 px-3 py-1 rounded-md">
                      {study.industry}
                    </span>
                    <div className="text-right">
                      <div className="text-3xl font-black font-orbitron text-brand-cyan-blue">{study.metric}</div>
                      <div className="text-[9px] text-brand-cool-gray uppercase font-bold tracking-wider mt-1">{study.metricLabel}</div>
                    </div>
                  </div>

                  <h3 className="text-xl font-bold font-orbitron text-white group-hover:text-brand-cyan-blue transition-colors mb-4 line-clamp-2">
                    {study.title}
                  </h3>
                  <p className="text-brand-cool-gray text-sm leading-relaxed mb-6 line-clamp-3">
                    {study.summary}
                  </p>
                </div>

                <div className="flex items-center gap-2 text-brand-cyan-blue font-bold text-sm mt-6 border-t border-white/5 pt-4">
                  <span>View Case Study</span>
                  <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                </div>
              </motion.div>
            </Link>
          ))}
        </motion.div>
      </section>

      <BottomCTA />
    </main>
  );
}

"use client";

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, CheckCircle2, Lock, Mail, Unlock } from 'lucide-react';
import Link from 'next/link';
import { CaseStudy } from '@/data/caseStudies';
import emailjs from '@emailjs/browser';

interface Props {
  study: CaseStudy;
}

export default function CaseStudyDetailClient({ study }: Props) {
  const [email, setEmail] = useState('');
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [activePillarTab, setActivePillarTab] = useState(0);

  // Check localStorage on mount
  useEffect(() => {
    const unlocked = localStorage.getItem('case_study_unlocked') === 'true';
    if (unlocked) {
      setIsUnlocked(true);
    }
  }, []);

  const handleUnlock = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes('@')) {
      setErrorMsg('Please enter a valid business email address.');
      return;
    }

    setIsSubmitting(true);
    setErrorMsg('');

    try {
      await emailjs.send(
        process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID!,
        process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID!,
        {
          name: "Case Study Lead",
          email: email,
          phone: "N/A",
          website: "N/A",
          goal: `Unlocked Case Study: ${study.clientName}`,
          message: `This email has been submitted to unlock the Case Study: "${study.title}" (Slug: ${study.slug})`,
        },
        process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY!
      );
    } catch (err) {
      console.error("EmailJS failed to submit lead:", err);
    }

    // Persist unlock state and lead email in localStorage
    localStorage.setItem('case_study_unlocked', 'true');
    localStorage.setItem('lead_email', email);
    setIsUnlocked(true);
    setIsSubmitting(false);
  };

  return (
    <main className="py-32 bg-brand-midnight-navy min-h-screen text-white relative">
      <div className="max-w-4xl mx-auto px-6">
        
        {/* Back Link */}
        <Link href="/case-studies/" className="inline-flex items-center gap-2 text-brand-cool-gray hover:text-brand-cyan-blue transition-colors mb-12 text-sm">
          <ArrowLeft size={16} /> Back to Case Studies
        </Link>

        {/* Hero */}
        <div className="mb-16">
          <span className="text-brand-cyan-blue text-xs font-bold tracking-widest uppercase mb-4 block">
            {study.clientName} — {study.industry}
          </span>
          <h1 className="text-3xl md:text-5xl font-black font-orbitron leading-tight mb-8">
            {study.title}
          </h1>
          
          {/* Big Stat Box */}
          <div className="bg-[#0b101a] border border-white/5 p-8 rounded-xl flex items-center justify-between max-w-sm relative overflow-hidden group">
            <div className="absolute inset-y-0 left-0 w-[4px] bg-brand-cyan-blue" />
            <div>
              <span className="text-brand-cool-gray text-[10px] font-bold uppercase tracking-wider block mb-1">
                Verified Outcome
              </span>
              <span className="text-sm text-white font-medium">{study.metricLabel}</span>
            </div>
            <div className="text-5xl font-black font-orbitron text-brand-cyan-blue">
              {study.metric}
            </div>
          </div>
        </div>

        {/* Client Profile (Optional) */}
        {study.clientProfile && (
          <div className="bg-[#0b101a] border border-white/5 p-8 rounded-2xl mb-12 relative overflow-hidden">
            <div className="absolute inset-y-0 left-0 w-[4px] bg-brand-cyan-blue" />
            <h4 className="text-white font-bold font-orbitron mb-3 uppercase text-xs tracking-widest">Client Profile</h4>
            <p className="text-brand-cool-gray leading-relaxed text-sm">{study.clientProfile}</p>
          </div>
        )}

        {/* Part 1: The Challenge (Always Unlocked) */}
        <div className="border-t border-white/5 pt-12">
          <h2 className="text-2xl font-bold font-orbitron text-white mb-6">1. The Challenge</h2>
          <div className="space-y-4">
            {study.challenge.split('\n').map((para, idx) => {
              if (para.trim().startsWith('•')) {
                return (
                  <div key={idx} className="flex gap-3 text-brand-cool-gray pl-4">
                    <span className="text-brand-cyan-blue">•</span>
                    <span className="text-base">{para.replace('•', '').trim()}</span>
                  </div>
                );
              }
              return <p key={idx} className="text-brand-cool-gray leading-relaxed text-base">{para}</p>;
            })}
          </div>
        </div>

        <AnimatePresence mode="wait">
          {!isUnlocked ? (
            /* Locked Content Gateway */
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
              className="mt-12 bg-gradient-to-b from-[#121c2d] to-[#0a0f1a] border border-brand-cyan-blue/20 p-8 md:p-12 rounded-2xl text-center relative overflow-hidden"
            >
              {/* Decorative Blur Background */}
              <div className="absolute -top-20 left-1/2 -translate-x-1/2 w-64 h-64 bg-brand-cyan-blue/5 blur-[80px] rounded-full pointer-events-none" />

              <div className="w-14 h-14 bg-brand-cyan-blue/10 rounded-full flex items-center justify-center mx-auto mb-6 text-brand-cyan-blue border border-brand-cyan-blue/20">
                <Lock size={24} />
              </div>

              <h3 className="text-2xl font-bold font-orbitron text-white mb-3">
                Unlock the Full Case Study
              </h3>
              <p className="text-brand-cool-gray max-w-md mx-auto text-sm leading-relaxed mb-8">
                Enter your business email below to unlock the complete story — including our exact B2B solution roadmap, verified metrics, and client quote.
              </p>

              <form onSubmit={handleUnlock} className="max-w-md mx-auto">
                <div className="flex flex-col md:flex-row gap-3">
                  <div className="relative flex-grow">
                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-brand-cool-gray" size={18} />
                    <input 
                      type="email" 
                      placeholder="Enter your business email" 
                      value={email}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        setErrorMsg('');
                      }}
                      className="w-full bg-[#080d1a] border border-white/10 rounded px-11 h-12 text-white text-sm focus:outline-none focus:border-brand-cyan-blue/50 transition-colors"
                      required
                    />
                  </div>
                  <button 
                    type="submit"
                    disabled={isSubmitting}
                    className="bg-brand-cyan-blue text-brand-midnight-navy font-bold rounded px-6 h-12 text-sm shadow-md hover:bg-white transition-colors flex items-center justify-center gap-2 whitespace-nowrap disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? 'Unlocking...' : 'Unlock Now'} <Unlock size={16} />
                  </button>
                </div>
                {errorMsg && (
                  <p className="text-red-500 text-xs font-semibold mt-3 text-left pl-1">{errorMsg}</p>
                )}
              </form>
            </motion.div>
          ) : (
            /* Unlocked Content (Solution, Strategy, Results, Testimonial) */
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="space-y-12 mt-12"
            >
              {/* Part 2: The Solution / Strategy */}
              <div className="border-t border-white/5 pt-12">
                <h2 className="text-2xl font-bold font-orbitron text-white mb-4">2. Our Strategy</h2>
                <p className="text-brand-cool-gray leading-relaxed text-base mb-6">{study.solution}</p>

                {/* Strategy Pillars (Interactive Tab Switcher) */}
                {study.strategyPillars && (
                  <div className="mt-8 border border-white/5 bg-[#0b101a] p-6 rounded-2xl">
                    <div className="flex flex-wrap gap-2 mb-6 border-b border-white/5 pb-4">
                      {study.strategyPillars.map((pillar, idx) => (
                        <button
                          key={idx}
                          onClick={() => setActivePillarTab(idx)}
                          className={`px-4 py-2 text-xs font-bold font-orbitron uppercase rounded-full transition-all duration-200 ${
                            activePillarTab === idx 
                              ? 'bg-brand-cyan-blue text-brand-midnight-navy shadow-md'
                              : 'bg-white/5 text-brand-cool-gray hover:bg-white/10 hover:text-white'
                          }`}
                        >
                          {pillar.title}
                        </button>
                      ))}
                    </div>
                    <motion.div
                      key={activePillarTab}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <h4 className="text-lg font-bold text-white mb-2 font-orbitron">
                        {study.strategyPillars[activePillarTab].title}
                      </h4>
                      <p className="text-sm text-brand-cool-gray mb-6 leading-relaxed">
                        {study.strategyPillars[activePillarTab].desc}
                      </p>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {study.strategyPillars[activePillarTab].initiatives.map((item, idx) => (
                          <div key={idx} className="flex gap-2.5 text-xs text-brand-cool-gray bg-white/[0.01] border border-white/5 p-3 rounded-lg items-center">
                            <span className="text-brand-cyan-blue">✔</span>
                            <span>{item}</span>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  </div>
                )}

                {/* Services Delivered */}
                {study.execution && (
                  <div className="mt-12 bg-white/[0.01] border border-white/5 p-8 rounded-2xl">
                    <h3 className="text-lg font-bold font-orbitron text-white mb-6 uppercase tracking-wider text-xs">Services Delivered</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                      {study.execution.map((service, idx) => (
                        <div key={idx} className="flex items-center gap-3 bg-[#0a0f1a] border border-white/5 p-4 rounded-xl">
                          <span className="text-brand-cyan-blue font-bold text-base">✔</span>
                          <span className="text-xs font-semibold text-brand-cool-gray">{service}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Part 3: Business Impact (The Results) */}
              <div className="border-t border-white/5 pt-12">
                <h2 className="text-2xl font-bold font-orbitron text-white mb-6">3. Business Impact</h2>
                <ul className="space-y-4">
                  {study.results.map((result, idx) => (
                    <li key={idx} className="flex gap-4 text-brand-cool-gray items-start">
                      <CheckCircle2 className="text-brand-cyan-blue shrink-0 mt-1" size={18} />
                      <span className="text-base">{result}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Why This Approach Worked (Optional) */}
              {study.whyWorked && (
                <div className="border-t border-white/5 pt-12">
                  <h2 className="text-2xl font-bold font-orbitron text-white mb-6">Why This Approach Worked</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {study.whyWorked.map((item, idx) => (
                      <div key={idx} className="bg-[#0b101a] border border-white/5 p-6 rounded-2xl relative overflow-hidden group">
                        <div className="absolute top-0 left-0 w-[3px] h-full bg-brand-cyan-blue/50" />
                        <p className="text-sm text-brand-cool-gray leading-relaxed">{item}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* The Axenra Advantage (Optional) */}
              {study.advantage && (
                <div className="border-t border-white/5 pt-12">
                  <div className="bg-[#121c2d] border border-brand-cyan-blue/10 p-8 rounded-2xl relative overflow-hidden">
                    <div className="absolute -right-20 -top-20 w-60 h-60 bg-brand-cyan-blue/5 blur-3xl rounded-full pointer-events-none" />
                    <h3 className="text-xl font-bold font-orbitron text-white mb-4">The Axenra Advantage</h3>
                    <p className="text-sm text-brand-cool-gray leading-relaxed mb-6">
                      At Axenra Technologies, we help ambitious brands move beyond isolated marketing efforts by building growth systems designed for long-term success. Our expertise spans:
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {study.advantage.map((item, idx) => (
                        <span 
                          key={idx}
                          className="text-xs text-brand-cyan-blue bg-brand-cyan-blue/10 border border-brand-cyan-blue/20 px-3 py-1 rounded-full font-semibold"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* Testimonial Quote */}
              {study.testimonial && (
                <div className="border-t border-white/5 pt-12">
                  <div className="bg-[#121c2d] border border-brand-cyan-blue/10 p-8 rounded-2xl relative overflow-hidden group">
                    <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-brand-cyan-blue/5 blur-3xl rounded-full pointer-events-none" />
                    <p className="text-lg italic text-white leading-relaxed mb-6 font-medium">
                      &ldquo;{study.testimonial.quote}&rdquo;
                    </p>
                    <div>
                      <h4 className="font-bold text-white text-base">{study.testimonial.author}</h4>
                      <p className="text-xs text-brand-cool-gray mt-0.5">{study.testimonial.role}</p>
                    </div>
                  </div>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </main>
  );
}

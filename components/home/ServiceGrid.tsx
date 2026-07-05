'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { 
  Search, 
  FileText, 
  Megaphone, 
  Target, 
  Mail, 
  Code 
} from 'lucide-react';

const services = [
  { 
    icon: Search, 
    title: "SEO & Organic Growth", 
    desc: "End-to-end SEO strategy — from keyword research and technical audits to topic cluster execution and Generative Engine Optimization (GEO) that puts your brand inside AI answers, not just search results.",
    href: "/services/seo-and-growth-services/",
    tags: ["Technical SEO", "B2B SEO", "GEO / AI Search", "Link Building", "SaaS SEO"]
  },
  { 
    icon: FileText, 
    title: "High-Converting Content", 
    desc: "Every asset — blog, landing page, case study, or email sequence — is built to rank, resonate, and convert your ICP into pipeline. B2B content writing backed by SEO strategy and buyer-journey intent mapping.",
    href: "/services/content-marketing-services/",
    tags: ["B2B Content Strategy", "Content Writing", "Topic Clusters", "LinkedIn Content", "Content SEO"]
  },
  { 
    icon: Megaphone, 
    title: "Performance Marketing", 
    desc: "Paid search and social campaigns on Google, LinkedIn, and Meta — engineered around your revenue goals, not impressions. We optimize for CAC reduction, qualified pipeline, and real ROAS across the full funnel.",
    href: "/services/performance-marketing-services/",
    tags: ["Google Ads", "LinkedIn Ads", "CAC Reduction", "Paid Social", "ROAS Optimization"]
  },
  { 
    icon: Target, 
    title: "Demand Generation & CRO", 
    desc: "We map your entire buyer journey — from first touch to closed-won — and combine demand generation strategy with conversion rate optimization (CRO) to fill your pipeline consistently without increasing ad spend.",
    href: "/services/conversion-rate-optimization-services/",
    tags: ["CRO Services", "Landing Page Optimization", "A/B Testing", "Demand Gen", "B2B SaaS CRO"]
  },
  { 
    icon: Mail, 
    title: "Email & Nurture Marketing", 
    desc: "Automated drip sequences, account-based nurture flows, and behavioural triggers that keep warm leads engaged, accelerate the buying decision, and reduce churn — integrated with HubSpot, Klaviyo, and more.",
    href: "/services/email-marketing-services/",
    tags: ["Email Automation", "Drip Campaigns", "B2B Email Marketing", "Lead Nurturing", "HubSpot / Klaviyo"]
  },
  { 
    icon: Code, 
    title: "React JS Development", 
    desc: "Lightning-fast, scalable frontend architectures and user-interactive web applications. We build high-performance React and Next.js interfaces optimized for seamless engagement.",
    href: "/services/react-development-services/",
    tags: ["ReactJS Development", "Next.js Apps", "Frontend Architecture", "Interactive UI", "SPA & PWA"]
  }
];

export default function ServiceGrid() {
  return (
    <section className="py-24 bg-[#080d1a]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-brand-cyan-blue text-xs font-bold tracking-widest uppercase mb-4 block">
            // OUR SERVICES
          </span>
          <h2 className="text-3xl md:text-5xl font-bold text-white font-orbitron">
            Everything Your Pipeline Needs to Scale
          </h2>
          <p className="text-brand-cool-gray mt-4 max-w-2xl mx-auto">
            Six integrated services. One goal — turning your marketing spend into qualified pipeline and compounding revenue growth.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => {
            const Icon = service.icon;
            return (
              <Link href={service.href} key={i} className="block group">
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-[#0b101a] border border-white/5 p-8 rounded-xl hover:border-brand-cyan-blue/30 transition-colors h-full flex flex-col justify-between cursor-pointer"
                >
                  <div>
                    <div className="w-12 h-12 bg-white/5 group-hover:bg-[#00C2FF]/10 transition-colors rounded-lg flex items-center justify-center mb-6">
                      <Icon className="text-brand-cool-gray group-hover:text-[#00C2FF] transition-colors" size={24} />
                    </div>
                    <h3 className="text-xl font-bold text-white font-orbitron mb-3">{service.title}</h3>
                    <p className="text-brand-cool-gray text-sm leading-relaxed mb-6">{service.desc}</p>
                  </div>
                  
                  <div className="flex flex-wrap gap-2 mt-auto">
                    {service.tags.map((tag, idx) => (
                      <span 
                        key={idx}
                        className="text-[11px] text-brand-cool-gray bg-white/[0.02] border border-white/5 px-3 py-1 rounded-full group-hover:border-brand-cyan-blue/20 transition-colors"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </motion.div>
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  );
}

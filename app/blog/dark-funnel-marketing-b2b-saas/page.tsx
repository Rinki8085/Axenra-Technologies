import { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, CheckCircle2, AlertTriangle, Calendar, Clock, EyeOff, Target, BarChart3, HelpCircle, ArrowRight, ShieldCheck, Compass, Lightbulb } from "lucide-react";
import CTASection from "@/components/CTASection";

export const metadata: Metadata = {
  title: "Dark Funnel Marketing for B2B SaaS: Measure the Unseen",
  description: "Buyers research and shortlist vendors before they fill a form. Learn how dark funnel marketing works, how to influence it and how to measure it.",
  keywords: [
    "dark funnel marketing",
    "dark funnel B2B",
    "self-reported attribution",
    "B2B buyer journey AI",
    "branded search B2B",
    "shortlist B2B buying",
  ],
  openGraph: {
    title: "Dark Funnel Marketing for B2B SaaS: How to Influence and Measure Demand You Can't See",
    description: "Buyers research and shortlist vendors before they fill a form. Learn how dark funnel marketing works, how to influence it and how to measure it.",
    url: "https://axenratechnologies.com/blog/dark-funnel-marketing-b2b-saas",
    type: "article",
    images: [
      {
        url: "https://axenratechnologies.com/axenra-blog-2-dark-funnel-marketing-banner.png",
        width: 1200,
        height: 630,
        alt: "Illustration of a B2B marketing funnel with a visible top and a hidden dark section below, headline Dark Funnel Marketing",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Dark Funnel Marketing for B2B SaaS: How to Influence and Measure Demand You Can't See",
    description: "Buyers research and shortlist vendors before they fill a form. Learn how dark funnel marketing works, how to influence it and how to measure it.",
    images: ["https://axenratechnologies.com/axenra-blog-2-dark-funnel-marketing-banner.png"],
  },
  alternates: {
    canonical: "https://axenratechnologies.com/blog/dark-funnel-marketing-b2b-saas",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BlogPosting",
      "@id": "https://axenratechnologies.com/blog/dark-funnel-marketing-b2b-saas#article",
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://axenratechnologies.com/blog/dark-funnel-marketing-b2b-saas"
      },
      "headline": "Dark Funnel Marketing for B2B SaaS: How to Influence and Measure Demand You Can't See",
      "description": "Buyers research and shortlist vendors before they fill a form. Learn how dark funnel marketing works, how to influence it and how to measure it.",
      "image": "https://axenratechnologies.com/images/blog/axenra-blog-2-dark-funnel-marketing-banner.png",
      "datePublished": "2026-10-29",
      "dateModified": "2026-10-29",
      "author": {
        "@type": "Organization",
        "name": "Axenra Technologies",
        "url": "https://axenratechnologies.com/"
      },
      "publisher": {
        "@type": "Organization",
        "name": "Axenra Technologies",
        "url": "https://axenratechnologies.com/",
        "logo": {
          "@type": "ImageObject",
          "url": "https://axenratechnologies.com/images/logo.png"
        }
      },
      "keywords": "dark funnel marketing, dark funnel B2B, self-reported attribution, B2B buyer journey AI, branded search B2B, shortlist B2B buying",
      "articleSection": "B2B Marketing and Measurement",
      "inLanguage": "en"
    },
    {
      "@type": "BreadcrumbList",
      "itemListElement": [
        {
          "@type": "ListItem",
          "position": 1,
          "name": "Home",
          "item": "https://axenratechnologies.com/"
        },
        {
          "@type": "ListItem",
          "position": 2,
          "name": "Blog",
          "item": "https://axenratechnologies.com/blog"
        },
        {
          "@type": "ListItem",
          "position": 3,
          "name": "Dark Funnel Marketing for B2B SaaS",
          "item": "https://axenratechnologies.com/blog/dark-funnel-marketing-b2b-saas"
        }
      ]
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "What is the dark funnel?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "The dark funnel is the part of the B2B buying journey that happens out of sight of your tracking tools: private conversations, communities, review sites, content consumption without clicks and AI-assisted research. It shapes shortlists before buyers contact you."
          }
        },
        {
          "@type": "Question",
          "name": "How do you measure dark funnel activity?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "By combining signals: self-reported attribution, branded and direct search trends, pipeline influence by source, sales feedback and regular AI-answer checks. No single metric captures it, but together they reveal influence that click-based reports miss."
          }
        },
        {
          "@type": "Question",
          "name": "Is last-click attribution still useful?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Yes, as one view. It shows which touchpoints captured intent at the final step, but it shouldn't be used alone to judge channel value or set budgets, because it ignores the earlier research that created the intent."
          }
        },
        {
          "@type": "Question",
          "name": "How do you check what AI tools say about your brand?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Run a consistent set of prompts across major AI assistants: category questions, problem questions, comparisons and direct brand questions. Record whether you appear, how you are described, who you are compared with and which sources are cited. Repeat monthly."
          }
        },
        {
          "@type": "Question",
          "name": "What is self-reported attribution?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Self-reported attribution is a method where buyers tell you how they found you, usually through an open-text field on forms and a question in sales conversations. It captures influences that tracking tools cannot see, like peer recommendations, podcasts and AI tools."
          }
        }
      ]
    }
  ]
};

export default function DarkFunnelMarketingPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <main className="flex flex-col min-h-screen bg-brand-midnight-navy pt-32 pb-20">
        <div className="container mx-auto px-6 max-w-4xl">
          {/* Breadcrumb / Back Navigation */}
          <Link
            href="/blog"

            className="inline-flex items-center text-brand-cyan-blue hover:text-brand-soft-white transition-colors mb-10 font-medium"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Blog
          </Link>

          {/* Article Header */}
          <header className="mb-12">
            <div className="flex flex-wrap items-center gap-4 mb-6">
              <span className="px-3 py-1 bg-brand-deep-blue/20 text-brand-cyan-blue text-xs font-bold uppercase tracking-wider rounded-full border border-brand-cyan-blue/20">
                SaaS Marketing
              </span>
              <span className="flex items-center text-brand-cool-gray text-sm">
                <Calendar className="w-4 h-4 mr-1.5 text-brand-cyan-blue/70" />
                Published 29 October 2026
              </span>
              <span className="flex items-center text-brand-cool-gray text-sm">
                <Clock className="w-4 h-4 mr-1.5 text-brand-cyan-blue/70" />
                8 min read
              </span>
            </div>

            <h1 className="text-3xl md:text-5xl lg:text-5xl font-bold text-brand-soft-white mb-6 font-orbitron leading-tight">
              Dark Funnel Marketing for B2B SaaS: How to Influence and Measure Demand You Can&apos;t See
            </h1>

            {/* Author row */}
            <div className="flex items-center gap-4 border-t border-brand-soft-white/10 pt-6 mt-6">
              <div className="w-12 h-12 rounded-full bg-linear-to-br from-brand-cyan-blue to-brand-deep-blue flex items-center justify-center text-brand-midnight-navy font-bold text-lg">
                AT
              </div>
              <div>
                <p className="text-brand-soft-white font-medium">Axenra Technologies</p>
                <p className="text-brand-cool-gray text-sm">B2B Growth Strategists</p>
              </div>
            </div>
          </header>

          {/* Feature Banner */}
          <div
            className="relative w-full aspect-[1200/630] rounded-2xl overflow-hidden border border-brand-soft-white/10 shadow-2xl mb-14 bg-brand-midnight-navy/60 group"
            style={{ aspectRatio: "1200 / 630" }}
          >
            <Image
              src="/axenra-blog-2-dark-funnel-marketing-banner.png"
              alt="Illustration of a B2B marketing funnel with a visible top and a hidden dark section below, headline Dark Funnel Marketing"
              fill
              priority
              className="object-cover group-hover:scale-102 transition-transform duration-700"
            />
          </div>

          {/* Article Body */}
          <article className="prose prose-invert prose-lg max-w-none text-brand-cool-gray prose-headings:font-orbitron prose-headings:text-brand-soft-white prose-a:text-brand-cyan-blue hover:prose-a:text-brand-soft-white prose-strong:text-brand-soft-white">
            {/* Opening Scenario Callout */}
            <div className="bg-brand-deep-blue/15 border-l-4 border-brand-cyan-blue p-6 rounded-r-2xl mb-10 text-brand-soft-white text-lg leading-relaxed">
              <p className="m-0 italic">
                Your dashboard says 400 leads this quarter. Your sales team says half the people they speak to already knew exactly which vendors they wanted to evaluate, and you were one of three.{" "}
                <span className="text-brand-cyan-blue font-semibold">
                  Where did that opinion form? Not in any report you can open.
                </span>
              </p>
            </div>

            <p className="text-xl text-brand-soft-white leading-relaxed">
              Welcome to the <strong>dark funnel</strong>: the research, conversations and comparisons that shape B2B buying decisions long before anyone fills in a form. Understanding dark funnel marketing is now essential for CMOs, heads of growth and performance marketers who want to compete where decisions are actually made, and measure their influence honestly.
            </p>

            <p>
              This guide explains what the dark funnel is, where it happens, why your current reporting misses it, and how to influence and measure it with a practical 30-day starter plan.
            </p>

            {/* Section 1 */}
            <h2 className="text-2xl md:text-3xl font-bold mt-16 mb-6 text-brand-cyan-blue flex items-center gap-3">
              <EyeOff className="w-7 h-7 text-brand-cyan-blue inline-block shrink-0" />
              What the dark funnel is, and why it is growing
            </h2>

            <p>
              The <strong>dark funnel</strong> (also called dark social or the invisible buyer journey) is all the buyer activity you can&apos;t track with standard attribution tools. It includes reading peer posts, asking colleagues in private chats, watching a podcast, checking review sites, comparing vendors in an AI assistant and discussing options in Slack or WhatsApp groups.
            </p>

            <p>
              It isn&apos;t new. Word of mouth has always existed. What&apos;s changed is its scale and importance in B2B SaaS:
            </p>

            <div className="space-y-4 my-8 not-prose">
              {[
                { title: "Buyers research independently", desc: "Most of the journey happens before a sales conversation, and buyers often arrive with a clear preference." },
                { title: "Shortlists form earlier", desc: "In shortlist B2B buying, a small set of vendors is chosen early, and late-stage marketing struggles to change it." },
                { title: "AI tools are now a research channel", desc: "Buyers ask assistants to summarise categories, compare vendors and explain pricing models, which adds a layer your analytics can't see." },
                { title: "Privacy changes limit tracking", desc: "Cookie restrictions, consent rules and private communities reduce the visibility of what happens between touchpoints." },
                { title: "Buying committees are larger", desc: "More people research in parallel, each using different channels." },
              ].map((item, idx) => (
                <div key={idx} className="flex items-start gap-4 p-4 rounded-xl border border-brand-soft-white/10 bg-brand-midnight-navy/40">
                  <CheckCircle2 className="w-5 h-5 text-brand-cyan-blue shrink-0 mt-0.5" />
                  <div>
                    <span className="text-brand-soft-white font-bold mr-2">{item.title}:</span>
                    <span className="text-brand-cool-gray text-sm">{item.desc}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-brand-midnight-navy/70 border border-brand-soft-white/10 rounded-xl p-6 my-8">
              <p className="text-brand-soft-white font-medium text-base md:text-lg mb-2">
                Gartner&apos;s Buyer Research Insight
              </p>
              <p className="m-0 text-sm md:text-base text-brand-cool-gray">
                Gartner&apos;s buyer research is often cited for the finding that B2B buyers spend only a small portion of the buying journey, around <strong>17%</strong> by its estimate, in meetings with potential suppliers, with the rest spent researching and aligning internally.
              </p>
            </div>

            <div className="border-l-4 border-brand-cyan-blue bg-brand-deep-blue/15 p-5 my-8 rounded-r-xl">
              <p className="m-0 text-brand-soft-white font-medium">
                The takeaway for marketers: the part of the journey you can measure is getting smaller relative to the part that decides outcomes.
              </p>
            </div>

            {/* Section 2 */}
            <h2 className="text-2xl md:text-3xl font-bold mt-16 mb-6 text-brand-cyan-blue flex items-center gap-3 border-t border-brand-soft-white/10 pt-12">
              <Compass className="w-7 h-7 text-brand-cyan-blue inline-block shrink-0" />
              Where B2B buyers research before contacting you
            </h2>

            <p>
              If you want to compete in the dark funnel, start by mapping where it happens. For most B2B SaaS categories, the main places are:
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-8 not-prose">
              <div className="p-6 rounded-xl border border-brand-soft-white/10 bg-brand-midnight-navy/40">
                <h4 className="text-brand-soft-white font-orbitron font-bold text-lg mb-2 text-brand-cyan-blue">
                  AI assistants and AI search
                </h4>
                <p className="text-brand-cool-gray text-sm leading-relaxed">
                  Buyers ask questions like <em>&ldquo;best [category] tools for [use case]&rdquo;</em> and get a summarised answer with a handful of vendors. If you aren&apos;t described accurately, or at all, you are out before you begin. This is the heart of the B2B buyer journey with AI.
                </p>
              </div>

              <div className="p-6 rounded-xl border border-brand-soft-white/10 bg-brand-midnight-navy/40">
                <h4 className="text-brand-soft-white font-orbitron font-bold text-lg mb-2 text-brand-cyan-blue">
                  Peer networks and communities
                </h4>
                <p className="text-brand-cool-gray text-sm leading-relaxed">
                  Private Slack groups, LinkedIn conversations, industry communities, WhatsApp groups and founder circles. Recommendations here carry heavy trust and leave no trace.
                </p>
              </div>

              <div className="p-6 rounded-xl border border-brand-soft-white/10 bg-brand-midnight-navy/40">
                <h4 className="text-brand-soft-white font-orbitron font-bold text-lg mb-2 text-brand-cyan-blue">
                  Review and comparison sites
                </h4>
                <p className="text-brand-cool-gray text-sm leading-relaxed">
                  G2, Capterra, TrustRadius and similar platforms influence shortlists, often without a click to your site being attributed to them.
                </p>
              </div>

              <div className="p-6 rounded-xl border border-brand-soft-white/10 bg-brand-midnight-navy/40">
                <h4 className="text-brand-soft-white font-orbitron font-bold text-lg mb-2 text-brand-cyan-blue">
                  Social content and video
                </h4>
                <p className="text-brand-cool-gray text-sm leading-relaxed">
                  Buyers read LinkedIn posts, watch YouTube explainers and listen to podcasts without ever visiting your website.
                </p>
              </div>

              <div className="p-6 rounded-xl border border-brand-soft-white/10 bg-brand-midnight-navy/40">
                <h4 className="text-brand-soft-white font-orbitron font-bold text-lg mb-2 text-brand-cyan-blue">
                  Analyst, media and newsletter coverage
                </h4>
                <p className="text-brand-cool-gray text-sm leading-relaxed">
                  Industry newsletters, analyst notes and trade publications build familiarity and credibility.
                </p>
              </div>

              <div className="p-6 rounded-xl border border-brand-soft-white/10 bg-brand-midnight-navy/40">
                <h4 className="text-brand-soft-white font-orbitron font-bold text-lg mb-2 text-brand-cyan-blue">
                  Branded search
                </h4>
                <p className="text-brand-cool-gray text-sm leading-relaxed">
                  Buyers still search, but increasingly for your brand name after learning about you elsewhere. Branded search B2B behaviour is often the visible footprint of invisible influence.
                </p>
              </div>
            </div>

            {/* Section 3 */}
            <h2 className="text-2xl md:text-3xl font-bold mt-16 mb-6 text-brand-cyan-blue flex items-center gap-3 border-t border-brand-soft-white/10 pt-12">
              <AlertTriangle className="w-7 h-7 text-amber-400 inline-block shrink-0" />
              What your dashboard misses
            </h2>

            <p>
              Most marketing reports are built around what is clickable and trackable. That creates a distorted picture of demand.
            </p>

            <div className="space-y-4 my-8 not-prose">
              {[
                {
                  num: "1",
                  title: "Last-click attribution over-credits the final step",
                  desc: "When a buyer types your brand into Google and fills a form, 'organic search' or 'direct' gets the credit, while the podcast, peer recommendation or AI answer that created the intent gets none.",
                },
                {
                  num: "2",
                  title: "Form fills measure conversion, not influence",
                  desc: "A form fill shows the moment someone chose to identify themselves. It says little about what shaped the decision.",
                },
                {
                  num: "3",
                  title: "Gated content reports flatter the bottom of the funnel",
                  desc: "Gating assets raises lead counts but hides the people who would have read the content and never filled a form, often the earlier-stage researchers you most want to reach.",
                },
                {
                  num: "4",
                  title: "Channel reports reward what's easy to track",
                  desc: "Paid campaigns with clean tracking can look efficient, while brand-building activity looks wasteful, even when it feeds the demand that paid captures.",
                },
                {
                  num: "5",
                  title: "Budget decisions follow the data",
                  desc: "If reports understate the impact of brand, content and community, those get cut first, which shrinks future demand further.",
                },
              ].map((item) => (
                <div key={item.num} className="p-5 rounded-xl border border-rose-500/15 bg-rose-500/5 flex items-start gap-4">
                  <span className="w-7 h-7 rounded-full bg-rose-500/20 text-rose-400 font-bold text-sm flex items-center justify-center shrink-0 mt-0.5">
                    {item.num}
                  </span>
                  <div>
                    <h4 className="text-brand-soft-white font-semibold text-base mb-1">{item.title}</h4>
                    <p className="text-brand-cool-gray text-sm m-0 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="p-6 rounded-xl border border-brand-soft-white/10 bg-brand-midnight-navy/60 my-6">
              <p className="m-0 text-brand-soft-white font-medium">
                <strong>The result:</strong> A misleading picture, shaky budget decisions and a brand that gradually disappears from shortlists without any alarm going off.
              </p>
            </div>

            {/* Section 4 */}
            <h2 className="text-2xl md:text-3xl font-bold mt-16 mb-6 text-brand-cyan-blue flex items-center gap-3 border-t border-brand-soft-white/10 pt-12">
              <Target className="w-7 h-7 text-brand-cyan-blue inline-block shrink-0" />
              How to influence the dark funnel
            </h2>

            <p>
              You can&apos;t track every touchpoint, but you can show up in the places where decisions form. Four levers matter most.
            </p>

            <div className="space-y-6 my-8 not-prose">
              <div className="p-6 rounded-xl border border-brand-soft-white/10 bg-brand-midnight-navy/40">
                <h3 className="text-xl font-bold text-brand-soft-white font-orbitron mb-3 flex items-center gap-3">
                  <span className="w-8 h-8 rounded-lg bg-brand-cyan-blue/10 border border-brand-cyan-blue/30 text-brand-cyan-blue flex items-center justify-center text-sm font-mono">01</span>
                  Clear positioning
                </h3>
                <p className="text-brand-cool-gray text-sm leading-relaxed mb-3">
                  If buyers can&apos;t summarise what you do and who you are for, they can&apos;t recommend you. Write a plain-language positioning statement (what you do, for whom, and the outcome) and use it consistently on your website, profiles and sales material. <strong>Specific beats clever.</strong>
                </p>
              </div>

              <div className="p-6 rounded-xl border border-brand-soft-white/10 bg-brand-midnight-navy/40">
                <h3 className="text-xl font-bold text-brand-soft-white font-orbitron mb-3 flex items-center gap-3">
                  <span className="w-8 h-8 rounded-lg bg-brand-cyan-blue/10 border border-brand-cyan-blue/30 text-brand-cyan-blue flex items-center justify-center text-sm font-mono">02</span>
                  Citable content
                </h3>
                <p className="text-brand-cool-gray text-sm leading-relaxed mb-3">
                  Create content that buyers, peers and AI tools can quote and reference: clear definitions, direct answers, original data, frameworks, honest comparisons and detailed case studies. Structure matters too, with descriptive headings, short paragraphs and FAQs. <strong>Ungated is usually better for early-stage research content</strong>, since the goal is influence, not capture.
                </p>
              </div>

              <div className="p-6 rounded-xl border border-brand-soft-white/10 bg-brand-midnight-navy/40">
                <h3 className="text-xl font-bold text-brand-soft-white font-orbitron mb-3 flex items-center gap-3">
                  <span className="w-8 h-8 rounded-lg bg-brand-cyan-blue/10 border border-brand-cyan-blue/30 text-brand-cyan-blue flex items-center justify-center text-sm font-mono">03</span>
                  Third-party proof
                </h3>
                <p className="text-brand-cool-gray text-sm leading-relaxed mb-4">
                  What others say about you carries more weight than what you say about yourself. Invest in:
                </p>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs text-brand-soft-white">
                  <li className="flex items-center gap-2 bg-brand-midnight-navy p-2.5 rounded border border-brand-soft-white/5">
                    <CheckCircle2 className="w-4 h-4 text-brand-cyan-blue shrink-0" />
                    Customer reviews on platforms buyers use
                  </li>
                  <li className="flex items-center gap-2 bg-brand-midnight-navy p-2.5 rounded border border-brand-soft-white/5">
                    <CheckCircle2 className="w-4 h-4 text-brand-cyan-blue shrink-0" />
                    Case studies &amp; testimonials with real metrics
                  </li>
                  <li className="flex items-center gap-2 bg-brand-midnight-navy p-2.5 rounded border border-brand-soft-white/5">
                    <CheckCircle2 className="w-4 h-4 text-brand-cyan-blue shrink-0" />
                    Partner and integration ecosystem listings
                  </li>
                  <li className="flex items-center gap-2 bg-brand-midnight-navy p-2.5 rounded border border-brand-soft-white/5">
                    <CheckCircle2 className="w-4 h-4 text-brand-cyan-blue shrink-0" />
                    Podcast guest spots, webinars &amp; roundups
                  </li>
                  <li className="flex items-center gap-2 bg-brand-midnight-navy p-2.5 rounded border border-brand-soft-white/5 col-span-full">
                    <CheckCircle2 className="w-4 h-4 text-brand-cyan-blue shrink-0" />
                    Analyst briefings and credible press mentions
                  </li>
                </ul>
              </div>

              <div className="p-6 rounded-xl border border-brand-soft-white/10 bg-brand-midnight-navy/40">
                <h3 className="text-xl font-bold text-brand-soft-white font-orbitron mb-3 flex items-center gap-3">
                  <span className="w-8 h-8 rounded-lg bg-brand-cyan-blue/10 border border-brand-cyan-blue/30 text-brand-cyan-blue flex items-center justify-center text-sm font-mono">04</span>
                  Community presence
                </h3>
                <p className="text-brand-cool-gray text-sm leading-relaxed mb-3">
                  Show up where your buyers talk. That might be founders sharing practical lessons on LinkedIn, teams answering questions in industry communities, or subject-matter experts publishing opinions. The aim is to be useful and recognisable, not promotional.
                </p>
                <div className="p-3 bg-brand-cyan-blue/10 rounded-lg border border-brand-cyan-blue/20 text-xs text-brand-soft-white">
                  <strong>A useful principle:</strong> Be the most helpful, most specific voice in your category in the places buyers already trust.
                </div>
              </div>
            </div>

            {/* Section 5 */}
            <h2 className="text-2xl md:text-3xl font-bold mt-16 mb-6 text-brand-cyan-blue flex items-center gap-3 border-t border-brand-soft-white/10 pt-12">
              <BarChart3 className="w-7 h-7 text-brand-cyan-blue inline-block shrink-0" />
              How to measure the dark funnel
            </h2>

            <p>
              You can&apos;t measure it perfectly, but you can measure it honestly. Combine several imperfect signals rather than chasing a single perfect number.
            </p>

            <div className="space-y-6 my-8 not-prose">
              <div className="p-6 rounded-xl border border-brand-cyan-blue/30 bg-brand-deep-blue/10">
                <h3 className="text-xl font-bold text-brand-soft-white font-orbitron mb-2 text-brand-cyan-blue">
                  1. Self-reported attribution
                </h3>
                <p className="text-brand-cool-gray text-sm leading-relaxed mb-4">
                  Self-reported attribution simply means asking buyers how they heard about you. Add an open-text field to your demo and contact forms: <em>&ldquo;How did you first hear about us?&rdquo;</em> Open text is far better than a dropdown because it captures the unexpected answers (<em>&ldquo;a friend&apos;s WhatsApp group&rdquo;</em>, <em>&ldquo;ChatGPT&rdquo;</em>, <em>&ldquo;a podcast I can&apos;t remember&rdquo;</em>).
                </p>
                <p className="text-xs uppercase tracking-wider font-bold text-brand-soft-white mb-2">Implementation steps:</p>
                <ul className="space-y-1.5 text-xs text-brand-cool-gray list-disc pl-5">
                  <li>Have sales ask the same question on the first call and log the answer in your CRM.</li>
                  <li>Categorise responses monthly into themes (AI tools, peers, review sites, social, events, search).</li>
                  <li>Compare self-reported sources with system-reported ones. The gap is your dark funnel.</li>
                </ul>
              </div>

              <div className="p-6 rounded-xl border border-brand-soft-white/10 bg-brand-midnight-navy/40">
                <h3 className="text-xl font-bold text-brand-soft-white font-orbitron mb-2">
                  2. Branded and direct search trends
                </h3>
                <p className="text-brand-cool-gray text-sm leading-relaxed">
                  Rising branded search and direct traffic, particularly when it follows a content push, campaign or community activity, can signal growing awareness. Track branded impressions and clicks in Google Search Console, and watch the ratio of branded to non-branded demand over time.
                </p>
              </div>

              <div className="p-6 rounded-xl border border-brand-soft-white/10 bg-brand-midnight-navy/40">
                <h3 className="text-xl font-bold text-brand-soft-white font-orbitron mb-2">
                  3. Pipeline influence
                </h3>
                <p className="text-brand-cool-gray text-sm leading-relaxed mb-3">
                  Shift reporting from lead volume to pipeline and revenue influence. Look at:
                </p>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs text-brand-soft-white">
                  <li className="p-2.5 bg-brand-midnight-navy rounded border border-brand-soft-white/5">
                    Win rate and deal velocity by self-reported source
                  </li>
                  <li className="p-2.5 bg-brand-midnight-navy rounded border border-brand-soft-white/5">
                    Share of opportunities where buyer already knew your brand
                  </li>
                  <li className="p-2.5 bg-brand-midnight-navy rounded border border-brand-soft-white/5">
                    Pipeline created by segment after brand &amp; content investments
                  </li>
                  <li className="p-2.5 bg-brand-midnight-navy rounded border border-brand-soft-white/5">
                    Sales feedback on how prepared and informed prospects are
                  </li>
                </ul>
              </div>

              <div className="p-6 rounded-xl border border-brand-soft-white/10 bg-brand-midnight-navy/40">
                <h3 className="text-xl font-bold text-brand-soft-white font-orbitron mb-2">
                  4. AI-answer checks
                </h3>
                <p className="text-brand-cool-gray text-sm leading-relaxed">
                  Create a set of 20 to 30 prompts your buyers might use (category, problem, comparison and brand questions). Run them across major AI assistants each month and record whether you appear, how you are described and which sources are cited. Treat it as a share-of-voice tracker for AI research.
                </p>
              </div>

              <div className="p-6 rounded-xl border border-brand-soft-white/10 bg-brand-midnight-navy/40">
                <h3 className="text-xl font-bold text-brand-soft-white font-orbitron mb-2">
                  5. Directional experiments
                </h3>
                <p className="text-brand-cool-gray text-sm leading-relaxed">
                  When possible, test the effect of brand and content activity at a market level: for example, launching a{" "}
                  <Link href="/services/content-marketing-services" className="text-brand-cyan-blue underline">
                    growth content series
                  </Link>{" "}
                  or review campaign in one segment or region and comparing branded search, inbound conversations and pipeline against a similar segment.
                </p>
              </div>
            </div>

            <p className="italic text-brand-soft-white/90 bg-brand-midnight-navy/60 p-6 rounded-xl border border-brand-soft-white/10">
              None of these signals alone is conclusive. Together they give you a far more truthful picture than last-click alone.
            </p>

            {/* Section 6 */}
            <h2 className="text-2xl md:text-3xl font-bold mt-16 mb-6 text-brand-cyan-blue border-t border-brand-soft-white/10 pt-12 flex items-center gap-3">
              <AlertTriangle className="w-7 h-7 text-amber-400 inline-block shrink-0" />
              Common mistakes
            </h2>

            <div className="space-y-3 my-8 not-prose">
              {[
                { num: "1", title: "Adding more gated content", desc: "It boosts form fills while narrowing your actual reach." },
                { num: "2", title: "Trusting last-click as the truth", desc: "It is a useful report, not a complete explanation." },
                { num: "3", title: "Cutting brand and content because they 'don't convert'", desc: "You may be removing the cause of the conversions you do see." },
                { num: "4", title: "Ignoring sales feedback", desc: "Sales conversations are the richest dark funnel data you have." },
                { num: "5", title: "Over-engineering measurement", desc: "Perfect attribution doesn't exist. Start simple and improve." },
                { num: "6", title: "Vague messaging", desc: "If buyers and AI tools can't explain what you do, no tactic will fix it." },
                { num: "7", title: "Expecting instant results", desc: "Dark funnel work compounds over quarters, not days." },
              ].map((m) => (
                <div key={m.num} className="p-4 rounded-xl border border-rose-500/15 bg-rose-500/5 flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-rose-500/20 text-rose-400 font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                    {m.num}
                  </span>
                  <div>
                    <span className="text-brand-soft-white font-semibold mr-2">{m.title}.</span>
                    <span className="text-brand-cool-gray text-sm">{m.desc}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Section 7 */}
            <h2 className="text-2xl md:text-3xl font-bold mt-16 mb-8 text-brand-cyan-blue border-t border-brand-soft-white/10 pt-12 flex items-center gap-3">
              <Lightbulb className="w-7 h-7 text-brand-cyan-blue inline-block shrink-0" />
              A 30-day starter plan
            </h2>

            <div className="relative border-l-2 border-brand-cyan-blue/30 ml-4 pl-6 space-y-10 my-10 not-prose">
              {/* Week 1 */}
              <div className="relative">
                <div className="absolute -left-[35px] top-0 w-6 h-6 rounded-full bg-brand-cyan-blue border-4 border-brand-midnight-navy flex items-center justify-center" />
                <span className="px-3 py-1 bg-brand-deep-blue/30 text-brand-cyan-blue text-xs font-bold uppercase tracking-wider rounded-full border border-brand-cyan-blue/20">
                  Week 1: Baseline
                </span>
                <h3 className="text-xl font-bold text-brand-soft-white mt-3 mb-2 font-orbitron">
                  Form Setup &amp; Baseline Metrics
                </h3>
                <ul className="space-y-2 text-brand-cool-gray text-sm">
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-cyan-blue" />
                    Add a mandatory open-text &ldquo;How did you hear about us?&rdquo; field to your main forms.
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-cyan-blue" />
                    Brief sales to ask and record the same question on first calls.
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-cyan-blue" />
                    Pull 90 days of branded search and direct traffic trends as a baseline.
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-cyan-blue" />
                    Run your first set of AI-answer prompt tests and save the results.
                  </li>
                </ul>
              </div>

              {/* Week 2 */}
              <div className="relative">
                <div className="absolute -left-[35px] top-0 w-6 h-6 rounded-full bg-brand-cyan-blue border-4 border-brand-midnight-navy flex items-center justify-center" />
                <span className="px-3 py-1 bg-brand-deep-blue/30 text-brand-cyan-blue text-xs font-bold uppercase tracking-wider rounded-full border border-brand-cyan-blue/20">
                  Week 2: Positioning and content audit
                </span>
                <h3 className="text-xl font-bold text-brand-soft-white mt-3 mb-2 font-orbitron">
                  Positioning Clarification &amp; Ungating
                </h3>
                <ul className="space-y-2 text-brand-cool-gray text-sm">
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-cyan-blue" />
                    Write or tighten your one-sentence positioning statement.
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-cyan-blue" />
                    Audit your top 10 pages for clarity, definitions and structured answers.
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-cyan-blue" />
                    Identify one or two gated assets that could be opened up.
                  </li>
                </ul>
              </div>

              {/* Week 3 */}
              <div className="relative">
                <div className="absolute -left-[35px] top-0 w-6 h-6 rounded-full bg-brand-cyan-blue border-4 border-brand-midnight-navy flex items-center justify-center" />
                <span className="px-3 py-1 bg-brand-deep-blue/30 text-brand-cyan-blue text-xs font-bold uppercase tracking-wider rounded-full border border-brand-cyan-blue/20">
                  Week 3: Third-party presence
                </span>
                <h3 className="text-xl font-bold text-brand-soft-white mt-3 mb-2 font-orbitron">
                  Social, Review &amp; Community Activation
                </h3>
                <ul className="space-y-2 text-brand-cool-gray text-sm">
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-cyan-blue" />
                    Ask five happy customers for specific reviews on the sites buyers use.
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-cyan-blue" />
                    Pitch two podcasts, newsletters or partner webinars.
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-cyan-blue" />
                    Pick one community or LinkedIn format where your experts can contribute weekly.
                  </li>
                </ul>
              </div>

              {/* Week 4 */}
              <div className="relative">
                <div className="absolute -left-[35px] top-0 w-6 h-6 rounded-full bg-brand-cyan-blue border-4 border-brand-midnight-navy flex items-center justify-center" />
                <span className="px-3 py-1 bg-brand-deep-blue/30 text-brand-cyan-blue text-xs font-bold uppercase tracking-wider rounded-full border border-brand-cyan-blue/20">
                  Week 4: Report and decide
                </span>
                <h3 className="text-xl font-bold text-brand-soft-white mt-3 mb-2 font-orbitron">
                  Synthesize Themes &amp; Scale Decisions
                </h3>
                <ul className="space-y-2 text-brand-cool-gray text-sm">
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-cyan-blue" />
                    Review self-reported attribution themes alongside system-reported data.
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-cyan-blue" />
                    Re-run AI-answer tests and compare with week 1.
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-cyan-blue" />
                    Present leadership with a simple view: visible demand, reported influence and what you plan to scale.
                  </li>
                </ul>
              </div>
            </div>

            <p className="italic text-brand-soft-white/90 bg-brand-midnight-navy/60 p-6 rounded-xl border border-brand-soft-white/10">
              The point of the first 30 days isn&apos;t to solve attribution. It&apos;s to start collecting honest signals and shifting decisions toward them.
            </p>

            {/* Section 8: FAQs */}
            <h2 className="text-2xl md:text-3xl font-bold mt-16 mb-8 text-brand-cyan-blue border-t border-brand-soft-white/10 pt-12 font-orbitron">
              Frequently Asked Questions
            </h2>

            <div className="space-y-4 my-8 not-prose">
              {[
                {
                  q: "What is the dark funnel?",
                  a: "The dark funnel is the part of the B2B buying journey that happens out of sight of your tracking tools: private conversations, communities, review sites, content consumption without clicks and AI-assisted research. It shapes shortlists before buyers contact you.",
                },
                {
                  q: "How do you measure dark funnel activity?",
                  a: "By combining signals: self-reported attribution, branded and direct search trends, pipeline influence by source, sales feedback and regular AI-answer checks. No single metric captures it, but together they reveal influence that click-based reports miss.",
                },
                {
                  q: "Is last-click attribution still useful?",
                  a: "Yes, as one view. It shows which touchpoints captured intent at the final step. But it shouldn't be used alone to judge channel value or set budgets, because it ignores the earlier research that created the intent.",
                },
                {
                  q: "How do you check what AI tools say about your brand?",
                  a: "Run a consistent set of prompts across major AI assistants: category questions, problem questions, comparisons and direct brand questions. Record whether you appear, how you are described, who you are compared with and which sources are cited. Repeat monthly.",
                },
                {
                  q: "What is self-reported attribution?",
                  a: "Self-reported attribution is a method where buyers tell you how they found you, usually through an open-text field on forms and a question in sales conversations. It captures influences that tracking tools cannot see, like peer recommendations, podcasts and AI tools.",
                },
              ].map((faq, index) => (
                <details
                  key={index}
                  className="group border border-brand-soft-white/10 rounded-xl bg-brand-midnight-navy/40 p-5 open:border-brand-cyan-blue/40 transition-colors"
                >
                  <summary className="cursor-pointer font-bold text-base md:text-lg text-brand-soft-white flex justify-between items-center list-none select-none">
                    <span>{faq.q}</span>
                    <span className="text-brand-cyan-blue transition-transform duration-300 group-open:rotate-180 ml-4 shrink-0 text-xl">
                      ▾
                    </span>
                  </summary>
                  <div className="mt-4 text-brand-cool-gray text-sm md:text-base leading-relaxed border-t border-brand-soft-white/5 pt-4">
                    {faq.a}
                  </div>
                </details>
              ))}
            </div>

            {/* Embedded Inline CTA Box */}
            <div className="bg-linear-to-r from-brand-deep-blue/30 via-brand-cyan-blue/15 to-brand-midnight-navy border border-brand-cyan-blue/30 rounded-2xl p-8 md:p-10 my-16 text-center not-prose shadow-xl shadow-brand-cyan-blue/5">
              <h3 className="text-2xl md:text-3xl font-orbitron font-bold text-brand-soft-white mb-4">
                Want to see what your reports are missing?
              </h3>
              <p className="text-brand-cool-gray max-w-2xl mx-auto mb-8 text-base md:text-lg">
                Axenra Technologies combines SEO and content built on clear positioning,{" "}
                <Link href="/services/performance-marketing-services" className="text-brand-cyan-blue underline">
                  performance marketing
                </Link>{" "}
                measured to pipeline, and self-reported attribution set up inside your funnel, so you can influence demand you can&apos;t see and measure it honestly.
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 bg-brand-cyan-blue text-brand-midnight-navy font-bold rounded-full px-8 py-3.5 text-base shadow-lg shadow-brand-cyan-blue/20 hover:scale-105 transition-all"
              >
                Book a free funnel walkthrough
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </article>
        </div>

        {/* Global CTA */}
        <div className="container mx-auto px-6 mt-12">
          <CTASection />
        </div>
      </main>
    </>
  );
}

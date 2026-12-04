import { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, CheckCircle2, AlertTriangle, Calendar, Clock, Sparkles, Layers, Search, ShieldCheck, Zap, ArrowRight } from "lucide-react";
import CTASection from "@/components/CTASection";

export const metadata: Metadata = {
  title: "SEO for AI Search: How B2B SaaS Gets Cited | Axenra",
  description: "Ranking is no longer enough. Learn how B2B SaaS brands earn AI citations with GEO, topical authority and a practical 60-day roadmap.",
  keywords: [
    "SEO for AI search B2B SaaS",
    "generative engine optimization",
    "GEO for B2B",
    "AI search visibility",
    "topical authority B2B SaaS",
  ],
  openGraph: {
    title: "SEO for AI Search: How B2B SaaS Brands Get Cited, Not Just Ranked",
    description: "Ranking is no longer enough. Learn how B2B SaaS brands earn AI citations with GEO, topical authority and a practical 60-day roadmap.",
    url: "https://axenratechnologies.com/blog/seo-for-ai-search-b2b-saas",
    type: "article",
    images: [
      {
        url: "https://axenratechnologies.com/axenra-blog-1-seo-for-ai-search-banner.png",
        width: 1200,
        height: 630,
        alt: "Illustration of an AI search answer citing a B2B SaaS brand, with the headline SEO for AI Search",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "SEO for AI Search: How B2B SaaS Brands Get Cited, Not Just Ranked",
    description: "Ranking is no longer enough. Learn how B2B SaaS brands earn AI citations with GEO, topical authority and a practical 60-day roadmap.",
    images: ["https://axenratechnologies.com/axenra-blog-1-seo-for-ai-search-banner.png"],
  },
  alternates: {
    canonical: "https://axenratechnologies.com/blog/seo-for-ai-search-b2b-saas",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BlogPosting",
      "@id": "https://axenratechnologies.com/blog/seo-for-ai-search-b2b-saas#article",
      "mainEntityOfPage": {
        "@type": "WebPage",
        "@id": "https://axenratechnologies.com/blog/seo-for-ai-search-b2b-saas"
      },
      "headline": "SEO for AI Search: How B2B SaaS Brands Get Cited, Not Just Ranked",
      "description": "Ranking is no longer enough. Learn how B2B SaaS brands earn AI citations with GEO, topical authority and a practical 60-day roadmap.",
      "image": "https://axenratechnologies.com/images/blog/axenra-blog-1-seo-for-ai-search-banner.png",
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
      "keywords": "SEO for AI search B2B SaaS, generative engine optimization, GEO for B2B, AI search visibility, topical authority B2B SaaS",
      "articleSection": "SEO and Content Strategy",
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
          "name": "SEO for AI Search for B2B SaaS",
          "item": "https://axenratechnologies.com/blog/seo-for-ai-search-b2b-saas"
        }
      ]
    },
    {
      "@type": "FAQPage",
      "mainEntity": [
        {
          "@type": "Question",
          "name": "What is generative engine optimization (GEO)?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Generative engine optimization (GEO) is the practice of making your content and brand easy for AI-powered search systems to understand, trust and cite when they generate answers. It focuses on clear positioning, structured content, credible evidence and consistent information across the web."
          }
        },
        {
          "@type": "Question",
          "name": "Is GEO different from SEO?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "They overlap heavily. Strong SEO fundamentals still support GEO. The difference is emphasis: GEO puts more weight on being quotable and citable in synthesised answers, not only ranking in a list of links."
          }
        },
        {
          "@type": "Question",
          "name": "How do AI tools decide what to cite?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "The exact mechanics vary by tool and are not public. Generally, systems favour sources that are relevant, clearly written, well structured, consistent with other sources and credible. Original data and recognised expertise help."
          }
        },
        {
          "@type": "Question",
          "name": "How can I check what AI says about my company?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Run a set of manual prompts covering category, problem, comparison and brand questions across major AI assistants. Record how you are described, which competitors appear and which sources are cited, and repeat monthly alongside branded search and self-reported attribution data."
          }
        },
        {
          "@type": "Question",
          "name": "Does schema markup help?",
          "acceptedAnswer": {
            "@type": "Answer",
            "text": "Schema markup helps search systems interpret your content, such as identifying an organisation, article, author or FAQ. It does not guarantee citations, but it supports clarity and is a sensible technical foundation alongside strong content."
          }
        }
      ]
    }
  ]
};

export default function SeoForAiSearchPage() {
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
                SEO Strategy
              </span>
              <span className="flex items-center text-brand-cool-gray text-sm">
                <Calendar className="w-4 h-4 mr-1.5 text-brand-cyan-blue/70" />
                Published 29 October 2026
              </span>
              <span className="flex items-center text-brand-cool-gray text-sm">
                <Clock className="w-4 h-4 mr-1.5 text-brand-cyan-blue/70" />
                7 min read
              </span>
            </div>

            <h1 className="text-3xl md:text-5xl lg:text-5xl font-bold text-brand-soft-white mb-6 font-orbitron leading-tight">
              SEO for AI Search: How B2B SaaS Brands Get Cited, Not Just Ranked
            </h1>

            {/* Author row */}
            <div className="flex items-center gap-4 border-t border-brand-soft-white/10 pt-6 mt-6">
              <div className="w-12 h-12 rounded-full bg-linear-to-br from-brand-cyan-blue to-brand-deep-blue flex items-center justify-center text-brand-midnight-navy font-bold text-lg">
                AT
              </div>
              <div>
                <p className="text-brand-soft-white font-medium">Axenra Technologies</p>
                <p className="text-brand-cool-gray text-sm">SEO &amp; GEO Specialists</p>
              </div>
            </div>
          </header>

          {/* Feature Banner */}
          <div 
            className="relative w-full aspect-[1200/630] rounded-2xl overflow-hidden border border-brand-soft-white/10 shadow-2xl mb-14 bg-brand-midnight-navy/60 group"
            style={{ aspectRatio: "1200 / 630" }}
          >
            <Image
              src="/axenra-blog-1-seo-for-ai-search-banner.png"
              alt="Illustration of an AI search answer citing a B2B SaaS brand, with the headline SEO for AI Search"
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
                Imagine your next best-fit buyer opens an AI assistant and types:{" "}
                <span className="text-brand-cyan-blue font-semibold">
                  &ldquo;Which platforms should we shortlist for revenue forecasting at a 200-person SaaS company?&rdquo;
                </span>{" "}
                Within seconds, she gets a tidy summary of four vendors, with reasons. If your brand isn&apos;t in that answer, you weren&apos;t rejected. You were never considered.
              </p>
            </div>

            <p className="text-xl text-brand-soft-white leading-relaxed">
              This is the quiet shift happening in B2B discovery. Ranking on page one still matters, but it is no longer the whole game. Increasingly, the question is whether AI systems understand you well enough to cite you.
            </p>

            <p>
              This guide explains how{" "}
              <Link href="/services/seo-and-growth-services" className="font-semibold underline decoration-brand-cyan-blue/40 hover:decoration-brand-cyan-blue">
                SEO for AI search
              </Link>{" "}
              works for B2B SaaS, what generative engine optimization (GEO) actually asks of your content, and how to start with a realistic 60-day plan.
            </p>

            {/* Section 1 */}
            <h2 className="text-2xl md:text-3xl font-bold mt-16 mb-6 text-brand-cyan-blue flex items-center gap-3">
              <Search className="w-7 h-7 text-brand-cyan-blue inline-block shrink-0" />
              How B2B research is changing
            </h2>

            <p>
              B2B buying has always been a long, committee-driven process, but the early research stage has moved away from the search results page. Buyers now ask AI assistants to summarise categories, compare vendors and explain trade-offs before they ever click a website.
            </p>

            <div className="bg-brand-midnight-navy/70 border border-brand-soft-white/10 rounded-xl p-6 my-8">
              <p className="text-brand-soft-white font-medium text-base md:text-lg mb-2">
                The Gartner 17% Rule
              </p>
              <p className="m-0 text-sm md:text-base text-brand-cool-gray">
                Gartner&apos;s widely cited buyer research found that B2B buyers spend only a small share of the buying journey, roughly <strong>17%</strong> by its estimate, meeting with potential suppliers, and that is split across every vendor on the list. The rest happens independently: reading, asking peers, checking reviews and, more and more, questioning AI tools.
              </p>
            </div>

            <h3 className="text-xl md:text-2xl font-bold mt-10 mb-4">Three changes matter for marketing leaders:</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 my-8 not-prose">
              <div className="bg-brand-deep-blue/10 border border-brand-soft-white/10 rounded-xl p-6 flex flex-col justify-between">
                <div>
                  <div className="w-10 h-10 rounded-lg bg-brand-cyan-blue/10 border border-brand-cyan-blue/30 text-brand-cyan-blue font-bold flex items-center justify-center mb-4 text-lg">
                    1
                  </div>
                  <h4 className="text-brand-soft-white font-orbitron font-bold text-lg mb-2">Answers replace lists</h4>
                  <p className="text-brand-cool-gray text-sm leading-relaxed">
                    Instead of ten blue links, buyers get a synthesised response. The brands named inside it capture the attention.
                  </p>
                </div>
              </div>

              <div className="bg-brand-deep-blue/10 border border-brand-soft-white/10 rounded-xl p-6 flex flex-col justify-between">
                <div>
                  <div className="w-10 h-10 rounded-lg bg-brand-cyan-blue/10 border border-brand-cyan-blue/30 text-brand-cyan-blue font-bold flex items-center justify-center mb-4 text-lg">
                    2
                  </div>
                  <h4 className="text-brand-soft-white font-orbitron font-bold text-lg mb-2">Shortlists form earlier</h4>
                  <p className="text-brand-cool-gray text-sm leading-relaxed">
                    If you are absent from the first AI-assisted research session, you may never get a second chance.
                  </p>
                </div>
              </div>

              <div className="bg-brand-deep-blue/10 border border-brand-soft-white/10 rounded-xl p-6 flex flex-col justify-between">
                <div>
                  <div className="w-10 h-10 rounded-lg bg-brand-cyan-blue/10 border border-brand-cyan-blue/30 text-brand-cyan-blue font-bold flex items-center justify-center mb-4 text-lg">
                    3
                  </div>
                  <h4 className="text-brand-soft-white font-orbitron font-bold text-lg mb-2">Clicks aren&apos;t the sole metric</h4>
                  <p className="text-brand-cool-gray text-sm leading-relaxed">
                    An AI answer can shape a decision without sending a single visit to your site.
                  </p>
                </div>
              </div>
            </div>

            <p>
              For CMOs, MarTech directors and heads of growth, this means traditional SEO reporting (rankings, sessions, form fills) now captures only part of your real visibility.
            </p>

            {/* Section 2 */}
            <h2 className="text-2xl md:text-3xl font-bold mt-16 mb-6 text-brand-cyan-blue flex items-center gap-3 border-t border-brand-soft-white/10 pt-12">
              <Layers className="w-7 h-7 text-brand-cyan-blue inline-block shrink-0" />
              What AI search systems need to understand and cite you
            </h2>

            <p>
              AI search tools, whether built into search engines or standalone assistants, generally do three things: retrieve relevant sources, interpret them, and compose an answer, often with citations. To be included, your content has to be easy to retrieve, easy to interpret and safe to trust.
            </p>

            <p>In practice, that means AI systems look for:</p>

            <div className="space-y-4 my-8 not-prose">
              {[
                { title: "Clarity", desc: "A plain statement of what you do, for whom, and in what context." },
                { title: "Consistency", desc: "The same description of your company across your website, profiles and third-party mentions." },
                { title: "Structure", desc: "Headings, definitions, lists and FAQs that can be lifted cleanly into an answer." },
                { title: "Evidence", desc: "Data, examples and original insight that justify citing you rather than a competitor." },
                { title: "Authority", desc: "Depth across a topic, not a single lucky page." },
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

            <div className="p-5 rounded-xl border border-amber-500/20 bg-amber-500/5 my-6">
              <p className="m-0 text-sm text-amber-200">
                <strong>Notice what is missing from that list:</strong> keyword density. Stuffing phrases into a page doesn&apos;t help a system that is trying to understand meaning.
              </p>
            </div>

            {/* Section 3 */}
            <h2 className="text-2xl md:text-3xl font-bold mt-16 mb-6 text-brand-cyan-blue flex items-center gap-3 border-t border-brand-soft-white/10 pt-12">
              <Sparkles className="w-7 h-7 text-brand-cyan-blue inline-block shrink-0" />
              Start with positioning: what you do for a specific who
            </h2>

            <p>
              The single biggest lever in{" "}
              <Link href="/blog/difference-between-seo-geo-aeo" className="font-semibold underline decoration-brand-cyan-blue/40 hover:decoration-brand-cyan-blue">
                generative engine optimization (GEO)
              </Link>{" "}
              is also the least technical: sharp positioning.
            </p>

            <p>
              Vague copy such as <em>&ldquo;an all-in-one platform that empowers teams to unlock growth&rdquo;</em> gives an AI system nothing to work with. It can&apos;t tell what category you belong to, who you are for, or when to recommend you.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-8 not-prose">
              <div className="p-5 rounded-xl border border-rose-500/20 bg-rose-500/5">
                <p className="text-xs uppercase font-bold tracking-wider text-rose-400 mb-2">Vague (Ignored by AI)</p>
                <p className="text-brand-soft-white text-sm italic">&ldquo;An all-in-one platform that empowers teams to unlock exponential growth.&rdquo;</p>
              </div>
              <div className="p-5 rounded-xl border border-emerald-500/20 bg-emerald-500/5">
                <p className="text-xs uppercase font-bold tracking-wider text-emerald-400 mb-2">Sharp &amp; Citable</p>
                <p className="text-brand-soft-white text-sm italic">&ldquo;Acme is revenue forecasting software for B2B SaaS finance teams at 100–1,000 person companies, replacing spreadsheet-based pipeline models.&rdquo;</p>
              </div>
            </div>

            <p>
              Now a machine, and a human, knows exactly where you fit.
            </p>

            <div className="bg-linear-to-r from-brand-deep-blue/20 to-brand-cyan-blue/10 border border-brand-cyan-blue/30 rounded-xl p-6 my-8 not-prose">
              <p className="text-xs uppercase font-bold tracking-wider text-brand-cyan-blue mb-2">The Positioning Formula</p>
              <p className="text-lg md:text-xl font-mono text-brand-soft-white font-medium">
                [Company] is a [category] for [specific audience] that helps them [specific outcome] by [how you do it].
              </p>
            </div>

            <p>
              Then go one level deeper. Publish pages for each audience segment, use case and industry you genuinely serve. Specificity is what makes you the right answer to a specific question.
            </p>

            {/* Section 4 */}
            <h2 className="text-2xl md:text-3xl font-bold mt-16 mb-6 text-brand-cyan-blue border-t border-brand-soft-white/10 pt-12">
              Structure answers clearly (headings, definitions, FAQs)
            </h2>

            <p>
              AI systems favour content that answers questions directly. You don&apos;t need to write for robots, only to write the way a good expert would explain something: clearly and in order.
            </p>

            <h3 className="text-xl font-bold mt-8 mb-4">Practical formatting habits</h3>
            <ul className="space-y-2 my-6 list-disc pl-6">
              <li><strong>Put a direct, two-to-three-sentence answer</strong> right under each question-style heading, then expand.</li>
              <li><strong>Define key terms in plain language</strong> the first time you use them. (<em>&ldquo;Generative engine optimization is the practice of making your content easy for AI systems to understand, trust and cite in generated answers.&rdquo;</em>)</li>
              <li><strong>Use descriptive H2 and H3 headings</strong> that match how buyers actually phrase questions.</li>
              <li><strong>Add comparison tables, numbered steps and short lists</strong> where the content is naturally structured.</li>
              <li><strong>Close important pages with an FAQ section</strong> covering real objections and questions from sales calls.</li>
              <li><strong>Keep paragraphs short</strong>, with one idea each.</li>
            </ul>

            <p>
              Structured content also serves human readers, which is the point. A page that is easy to scan, quote and trust performs better for people and for search systems.
            </p>

            {/* Section 5 */}
            <h2 className="text-2xl md:text-3xl font-bold mt-16 mb-6 text-brand-cyan-blue border-t border-brand-soft-white/10 pt-12">
              Build topical authority, not keyword volume
            </h2>

            <p>
              Many B2B SaaS teams respond to every new search trend by publishing more: another listicle, another &ldquo;ultimate guide&rdquo;, another batch of AI-generated posts. The result is volume without authority.
            </p>

            <p>
              Topical authority is the depth and coherence of your coverage of a subject. Instead of 50 loosely related posts, aim for a connected cluster:
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 my-8 not-prose">
              <div className="p-5 rounded-xl border border-brand-soft-white/10 bg-brand-midnight-navy/40">
                <span className="text-brand-cyan-blue font-bold block mb-1">1. Pillar Page</span>
                <p className="text-brand-cool-gray text-sm">One pillar page that thoroughly explains the core topic (e.g., &ldquo;revenue forecasting for SaaS&rdquo;).</p>
              </div>
              <div className="p-5 rounded-xl border border-brand-soft-white/10 bg-brand-midnight-navy/40">
                <span className="text-brand-cyan-blue font-bold block mb-1">2. Supporting Articles</span>
                <p className="text-brand-cool-gray text-sm">Supporting pieces exploring sub-questions: methods, mistakes, benchmarks, tools, implementation.</p>
              </div>
              <div className="p-5 rounded-xl border border-brand-soft-white/10 bg-brand-midnight-navy/40">
                <span className="text-brand-cyan-blue font-bold block mb-1">3. Logical Internal Links</span>
                <p className="text-brand-cool-gray text-sm">Internal links that connect those pages logically, using descriptive, contextual anchor text.</p>
              </div>
              <div className="p-5 rounded-xl border border-brand-soft-white/10 bg-brand-midnight-navy/40">
                <span className="text-brand-cyan-blue font-bold block mb-1">4. Visible Freshness</span>
                <p className="text-brand-cool-gray text-sm">Updated content, with visible review dates, so the cluster stays authoritative and current.</p>
              </div>
            </div>

            <p>
              Thin, generic pages dilute that signal. If a page doesn&apos;t say anything a buyer couldn&apos;t get from five competitors, consider consolidating, improving or removing it. Fewer, stronger pages usually beat sprawling libraries.
            </p>

            {/* Section 6 */}
            <h2 className="text-2xl md:text-3xl font-bold mt-16 mb-6 text-brand-cyan-blue border-t border-brand-soft-white/10 pt-12">
              <ShieldCheck className="w-7 h-7 text-brand-cyan-blue inline-block shrink-0" />
              Evidence and original insight
            </h2>

            <p>
              When an AI system must choose between ten similar pages, it favours sources that appear credible and distinctive. Evidence is what makes you citable.
            </p>

            <p>High-value evidence for B2B SaaS includes:</p>

            <ul className="space-y-3 my-6 list-disc pl-6">
              <li><strong>Original data:</strong> customer benchmarks, anonymised product usage trends, survey results.</li>
              <li><strong>Case studies with specifics:</strong> the starting situation, what changed, measurable outcomes, timeframe.</li>
              <li><strong>Expert commentary:</strong> named authors with relevant experience and visible credentials.</li>
              <li><strong>Clear methodology:</strong> explain how you reached a conclusion so others can trust and reference it.</li>
              <li><strong>Primary sources:</strong> cite reputable research and link to it rather than repeating unsourced claims.</li>
            </ul>

            <div className="bg-brand-deep-blue/10 border border-brand-cyan-blue/20 rounded-xl p-6 my-8">
              <p className="m-0 text-brand-soft-white">
                You don&apos;t need a research department. A short survey of 50 customers, a transparent analysis of your own anonymised data, or a detailed teardown of a real project can all become the &ldquo;original insight&rdquo; other sources reference.
              </p>
            </div>

            {/* Section 7 */}
            <h2 className="text-2xl md:text-3xl font-bold mt-16 mb-6 text-brand-cyan-blue border-t border-brand-soft-white/10 pt-12">
              Consistency across your site, profiles and third-party mentions
            </h2>

            <p>
              AI systems don&apos;t rely on your website alone. They triangulate. If your site says you serve enterprise finance teams while your LinkedIn page says SMB marketers and a review site lists you in the wrong category, the picture gets muddy.
            </p>

            <h3 className="text-xl font-bold mt-8 mb-4">Audit and align:</h3>
            <ul className="space-y-2 my-6 list-disc pl-6">
              <li>Your company description on the website, LinkedIn, Crunchbase, G2, Capterra and relevant directories.</li>
              <li>Category and use-case labels on review platforms.</li>
              <li>Founder and team bios, which support expertise and trust.</li>
              <li>Press mentions, partner pages and integration listings, which act as third-party validation.</li>
              <li>Technical foundations: descriptive page titles, clean site architecture, fast load times and structured data (schema markup) where appropriate.</li>
            </ul>

            <p>
              Third-party mentions matter because they confirm, independently, what you say about yourself. Digital PR, partner co-marketing, analyst briefings and customer reviews are no longer &ldquo;nice to have&rdquo; brand activities. They feed AI visibility directly.
            </p>

            {/* Section 8 */}
            <h2 className="text-2xl md:text-3xl font-bold mt-16 mb-6 text-brand-cyan-blue border-t border-brand-soft-white/10 pt-12">
              How to check your visibility
            </h2>

            <p>
              There is no single dashboard for AI search visibility yet, but you can build a practical picture with a few methods.
            </p>

            <div className="space-y-6 my-8 not-prose">
              <div className="p-6 rounded-xl border border-brand-soft-white/10 bg-brand-midnight-navy/40">
                <h4 className="text-brand-soft-white font-orbitron font-bold text-lg mb-2 flex items-center gap-2">
                  <span className="text-brand-cyan-blue">1.</span> Manual prompt tests
                </h4>
                <p className="text-brand-cool-gray text-sm mb-4 leading-relaxed">
                  Create a list of 20 to 30 prompts your buyers would plausibly use, covering:
                </p>
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 text-xs text-brand-soft-white">
                  <li className="bg-brand-midnight-navy p-2.5 rounded border border-brand-soft-white/5 font-mono">
                    Category: &ldquo;best [category] software for [audience]&rdquo;
                  </li>
                  <li className="bg-brand-midnight-navy p-2.5 rounded border border-brand-soft-white/5 font-mono">
                    Problem: &ldquo;how do SaaS teams fix [problem]&rdquo;
                  </li>
                  <li className="bg-brand-midnight-navy p-2.5 rounded border border-brand-soft-white/5 font-mono">
                    Comparison: &ldquo;[your brand] vs [competitor]&rdquo;
                  </li>
                  <li className="bg-brand-midnight-navy p-2.5 rounded border border-brand-soft-white/5 font-mono">
                    Brand: &ldquo;what does [your company] do?&rdquo;
                  </li>
                </ul>
                <p className="text-brand-cool-gray text-xs mt-4">
                  Run them in the main AI assistants and AI-enabled search tools. Record whether you are mentioned, how you are described, which competitors appear and which sources are cited. Repeat monthly, since answers change.
                </p>
              </div>

              <div className="p-6 rounded-xl border border-brand-soft-white/10 bg-brand-midnight-navy/40">
                <h4 className="text-brand-soft-white font-orbitron font-bold text-lg mb-2 flex items-center gap-2">
                  <span className="text-brand-cyan-blue">2.</span> Referral traffic
                </h4>
                <p className="text-brand-cool-gray text-sm leading-relaxed">
                  In your analytics, look for visits from AI assistants and AI search products in referral and source reports. The volume may be modest today, but the trend and the quality of those visitors are worth tracking.
                </p>
              </div>

              <div className="p-6 rounded-xl border border-brand-soft-white/10 bg-brand-midnight-navy/40">
                <h4 className="text-brand-soft-white font-orbitron font-bold text-lg mb-2 flex items-center gap-2">
                  <span className="text-brand-cyan-blue">3.</span> Branded search
                </h4>
                <p className="text-brand-cool-gray text-sm leading-relaxed">
                  Growth in branded search queries and direct visits often follows increased visibility in places where buyers don&apos;t click. Watch branded impressions in Google Search Console alongside pipeline.
                </p>
              </div>

              <div className="p-6 rounded-xl border border-brand-soft-white/10 bg-brand-midnight-navy/40">
                <h4 className="text-brand-soft-white font-orbitron font-bold text-lg mb-2 flex items-center gap-2">
                  <span className="text-brand-cyan-blue">4.</span> Self-reported attribution
                </h4>
                <p className="text-brand-cool-gray text-sm leading-relaxed">
                  Add a simple &ldquo;How did you hear about us?&rdquo; field to demo forms and ask sales to record the answer in your CRM. &ldquo;ChatGPT&rdquo;, &ldquo;an AI tool&rdquo; or &ldquo;I searched and read a summary&rdquo; are signals that no click-based report will ever show.
                </p>
              </div>
            </div>

            {/* Section 9 */}
            <h2 className="text-2xl md:text-3xl font-bold mt-16 mb-6 text-brand-cyan-blue border-t border-brand-soft-white/10 pt-12 flex items-center gap-3">
              <AlertTriangle className="w-7 h-7 text-amber-400 inline-block shrink-0" />
              Mistakes to avoid
            </h2>

            <div className="space-y-3 my-8 not-prose">
              {[
                { num: "1", title: "Publishing more thin content", desc: "AI-generated filler adds volume, not authority." },
                { num: "2", title: "Chasing keywords without a position", desc: "If you can't say who you serve, no keyword will fix it." },
                { num: "3", title: "Hiding the answer", desc: "Burying definitions and key facts under long intros or behind forms makes you harder to cite." },
                { num: "4", title: "Inconsistent messaging", desc: "Conflicting descriptions across channels weaken trust." },
                { num: "5", title: "Ignoring third-party proof", desc: "Reviews, partnerships and press carry weight your own site cannot." },
                { num: "6", title: "Treating GEO as a trick", desc: "Shortcuts and manipulation attempts age badly. Clear, credible content is the durable approach." },
                { num: "7", title: "Measuring only rankings", desc: "You can lose influence while your rankings look fine." },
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

            {/* Section 10 */}
            <h2 className="text-2xl md:text-3xl font-bold mt-16 mb-8 text-brand-cyan-blue border-t border-brand-soft-white/10 pt-12 flex items-center gap-3">
              <Zap className="w-7 h-7 text-brand-cyan-blue inline-block shrink-0" />
              A 60-day roadmap
            </h2>

            <div className="relative border-l-2 border-brand-cyan-blue/30 ml-4 pl-6 space-y-10 my-10 not-prose">
              {/* Phase 1 */}
              <div className="relative">
                <div className="absolute -left-[35px] top-0 w-6 h-6 rounded-full bg-brand-cyan-blue border-4 border-brand-midnight-navy flex items-center justify-center" />
                <span className="px-3 py-1 bg-brand-deep-blue/30 text-brand-cyan-blue text-xs font-bold uppercase tracking-wider rounded-full border border-brand-cyan-blue/20">
                  Days 1–15: Foundation
                </span>
                <h3 className="text-xl font-bold text-brand-soft-white mt-3 mb-2 font-orbitron">
                  Establish Baseline &amp; Customer Definition
                </h3>
                <ul className="space-y-2 text-brand-cool-gray text-sm">
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-cyan-blue" />
                    Write or refine your positioning statement and ideal customer definition.
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-cyan-blue" />
                    Run your baseline prompt tests and document the results.
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-cyan-blue" />
                    Audit key pages (home, product, about, top blogs) for clarity, structure and outdated claims.
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-cyan-blue" />
                    Add a self-reported attribution field to your forms.
                  </li>
                </ul>
              </div>

              {/* Phase 2 */}
              <div className="relative">
                <div className="absolute -left-[35px] top-0 w-6 h-6 rounded-full bg-brand-cyan-blue border-4 border-brand-midnight-navy flex items-center justify-center" />
                <span className="px-3 py-1 bg-brand-deep-blue/30 text-brand-cyan-blue text-xs font-bold uppercase tracking-wider rounded-full border border-brand-cyan-blue/20">
                  Days 16–30: Structure
                </span>
                <h3 className="text-xl font-bold text-brand-soft-white mt-3 mb-2 font-orbitron">
                  Content Architecture &amp; Data Markup
                </h3>
                <ul className="space-y-2 text-brand-cool-gray text-sm">
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-cyan-blue" />
                    Rewrite your top five commercial pages with direct answers, definitions and FAQs.
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-cyan-blue" />
                    Add or update structured data (Organization, Article and FAQ schema where relevant).
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-cyan-blue" />
                    Align company descriptions across LinkedIn, review sites and directories.
                  </li>
                </ul>
              </div>

              {/* Phase 3 */}
              <div className="relative">
                <div className="absolute -left-[35px] top-0 w-6 h-6 rounded-full bg-brand-cyan-blue border-4 border-brand-midnight-navy flex items-center justify-center" />
                <span className="px-3 py-1 bg-brand-deep-blue/30 text-brand-cyan-blue text-xs font-bold uppercase tracking-wider rounded-full border border-brand-cyan-blue/20">
                  Days 31–45: Authority
                </span>
                <h3 className="text-xl font-bold text-brand-soft-white mt-3 mb-2 font-orbitron">
                  Pillar Clusters &amp; Original Evidence
                </h3>
                <ul className="space-y-2 text-brand-cool-gray text-sm">
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-cyan-blue" />
                    Choose one core topic and publish or refresh a pillar page with three to five supporting articles.
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-cyan-blue" />
                    Create one piece of original evidence: a mini-survey, benchmark or detailed case study.
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-cyan-blue" />
                    Connect all pages with thoughtful internal links.
                  </li>
                </ul>
              </div>

              {/* Phase 4 */}
              <div className="relative">
                <div className="absolute -left-[35px] top-0 w-6 h-6 rounded-full bg-brand-cyan-blue border-4 border-brand-midnight-navy flex items-center justify-center" />
                <span className="px-3 py-1 bg-brand-deep-blue/30 text-brand-cyan-blue text-xs font-bold uppercase tracking-wider rounded-full border border-brand-cyan-blue/20">
                  Days 46–60: Proof and measurement
                </span>
                <h3 className="text-xl font-bold text-brand-soft-white mt-3 mb-2 font-orbitron">
                  Third-Party Validation &amp; Iteration
                </h3>
                <ul className="space-y-2 text-brand-cool-gray text-sm">
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-cyan-blue" />
                    Pursue three to five third-party mentions: partner posts, podcasts, industry roundups, customer reviews.
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-cyan-blue" />
                    Re-run your prompt tests and compare against the baseline.
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-brand-cyan-blue" />
                    Review branded search, referral traffic and self-reported sources, then decide what to scale.
                  </li>
                </ul>
              </div>
            </div>

            <p className="italic text-brand-soft-white/90 bg-brand-midnight-navy/60 p-6 rounded-xl border border-brand-soft-white/10">
              The goal at day 60 isn&apos;t dominance. It is a clearer, more consistent, better-evidenced presence, plus a measurement habit you can build on.
            </p>

            {/* Section 11: FAQs */}
            <h2 className="text-2xl md:text-3xl font-bold mt-16 mb-8 text-brand-cyan-blue border-t border-brand-soft-white/10 pt-12 font-orbitron">
              Frequently Asked Questions
            </h2>

            <div className="space-y-4 my-8 not-prose">
              {[
                {
                  q: "What is generative engine optimization (GEO)?",
                  a: "Generative engine optimization (GEO) is the practice of making your content and brand easy for AI-powered search systems to understand, trust and cite when they generate answers. It focuses on clear positioning, structured content, credible evidence and consistent information across the web.",
                },
                {
                  q: "Is GEO different from SEO?",
                  a: "They overlap heavily. Strong SEO fundamentals still support GEO. The difference is emphasis: GEO puts more weight on being quotable and citable in synthesised answers, not only ranking in a list of links.",
                },
                {
                  q: "How do AI tools decide what to cite?",
                  a: "No one outside the platforms knows the exact mechanics, and they vary by tool. Generally, systems favour sources that are relevant, clearly written, well structured, consistent with other sources and credible. Original data and recognised expertise help.",
                },
                {
                  q: "How can I check what AI says about my company?",
                  a: "Run a set of manual prompts covering category, problem, comparison and brand questions across major AI assistants. Record how you are described, which competitors appear and which sources are cited, and repeat monthly alongside branded search and self-reported attribution data.",
                },
                {
                  q: "Does schema markup help?",
                  a: "Schema markup helps search systems interpret your content, for example identifying an organisation, article, author or FAQ. It is not a guarantee of citations, but it supports clarity and is a sensible technical foundation alongside strong content.",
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
                Ready to see how AI describes your brand?
              </h3>
              <p className="text-brand-cool-gray max-w-2xl mx-auto mb-8 text-base md:text-lg">
                Axenra Technologies helps B2B SaaS companies build SEO and content strategies around specific positioning, structured answers and real evidence, so you are cited, not just ranked.
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 bg-brand-cyan-blue text-brand-midnight-navy font-bold rounded-full px-8 py-3.5 text-base shadow-lg shadow-brand-cyan-blue/20 hover:scale-105 transition-all"
              >
                Run a free AI-search visibility check with us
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

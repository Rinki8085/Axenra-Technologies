export interface CaseStudy {
  slug: string;
  clientName: string;
  industry: string;
  title: string;
  summary: string;
  metric: string;
  metricLabel: string;
  challenge: string;
  solution: string;
  results: string[];
  testimonial?: {
    quote: string;
    author: string;
    role: string;
  };
  clientProfile?: string;
  execution?: string[];
  whyWorked?: string[];
  advantage?: string[];
  strategyPillars?: {
    title: string;
    desc: string;
    initiatives: string[];
  }[];
}

export const caseStudies: CaseStudy[] = [
  {
    slug: "lead-generation-framework",
    clientName: "Leading Service Business",
    industry: "Service-Based Business",
    title: "Building a Predictable Lead Generation Engine Through Strategy, Performance Marketing & Conversion Optimization",
    summary: "How Axenra Technologies built a repeatable, predictable lead generation framework aligning audience targeting, paid media, and conversion optimization.",
    metric: "Predictable",
    metricLabel: "Lead Engine",
    clientProfile: "A growing service-based business approached Axenra Technologies with the objective of generating qualified leads, improving marketing efficiency, and establishing a scalable customer acquisition framework. While the business had an established service offering and market presence, it lacked a structured system to consistently attract, qualify, and convert potential customers through digital channels. The leadership team sought a strategic partner capable of creating a repeatable lead generation process that could support long-term business growth.",
    challenge: "The organization faced several common growth challenges:\n• Inconsistent lead flow.\n• Lack of visibility into marketing performance.\n• Rising acquisition costs.\n• Limited audience targeting strategies.\n• Low conversion efficiency across existing campaigns.\n• Absence of a structured lead nurturing process.\n\nThe primary objective was to create a predictable and measurable lead generation framework capable of delivering qualified business opportunities consistently.",
    solution: "Axenra Technologies developed a comprehensive lead generation framework focused on attracting the right audience, improving conversion efficiency, and maximizing marketing return on investment.",
    strategyPillars: [
      {
        title: "Audience & Market Intelligence",
        desc: "The first step involved understanding the target audience, customer behavior, and market opportunities.",
        initiatives: [
          "Audience segmentation",
          "Customer persona development",
          "Market research and competitor analysis",
          "Intent-based targeting strategy",
          "Customer journey mapping"
        ]
      },
      {
        title: "Performance Marketing Framework",
        desc: "A multi-channel advertising ecosystem was developed to generate high-quality inquiries and business opportunities.",
        initiatives: [
          "Meta Ads Campaign Management",
          "Google Ads Campaign Management",
          "Conversion-focused audience targeting",
          "Lead qualification strategies",
          "Funnel optimization",
          "Campaign performance monitoring"
        ]
      },
      {
        title: "Conversion Optimization & Lead Nurturing",
        desc: "Generating leads is only one part of the equation. To improve conversion outcomes, Axenra implemented initiatives focused on improving the overall lead journey.",
        initiatives: [
          "Landing page optimization",
          "Lead form enhancement",
          "Conversion-focused messaging",
          "Call-to-action optimization",
          "Follow-up strategy recommendations",
          "Lead quality improvement initiatives"
        ]
      }
    ],
    execution: [
      "Lead Generation Strategy",
      "Performance Marketing",
      "Meta Ads Management",
      "Google Ads Management",
      "Audience Research & Segmentation",
      "Landing Page Optimization",
      "Conversion Optimization",
      "Marketing Analytics & Reporting",
      "Funnel Performance Analysis",
      "Growth Consulting"
    ],
    results: [
      "Improved lead generation consistency.",
      "Enhanced audience targeting accuracy.",
      "Increased marketing efficiency.",
      "Stronger alignment between campaigns and business objectives.",
      "Improved conversion opportunities across the customer journey.",
      "Better visibility into marketing performance.",
      "Established a scalable customer acquisition framework."
    ],
    whyWorked: [
      "Many organizations focus solely on generating more leads. Our approach focused on generating better leads.",
      "By aligning audience targeting, campaign strategy, conversion optimization, and performance measurement, Axenra created a framework designed to deliver sustainable business growth rather than short-term results."
    ],
    advantage: [
      "Lead Generation Strategy",
      "Performance Marketing",
      "Search Engine Optimization (SEO)",
      "AI Search Optimization (AEO & GEO)",
      "Conversion Optimization",
      "Growth Consulting"
    ]
  },
  {
    slug: "beauty-cosmetics-digital-growth",
    clientName: "Leading Beauty Brand",
    industry: "Beauty & Cosmetics",
    title: "Accelerating Growth for a Leading Beauty & Cosmetics Brand Through Integrated Digital Marketing",
    summary: "How Axenra Technologies built a cohesive performance marketing, SEO, and conversion optimization engine to scale online acquisition.",
    metric: "Growth",
    metricLabel: "Digital Scale",
    clientProfile: "A rapidly growing beauty and cosmetics brand partnered with Axenra Technologies to strengthen its digital presence, improve customer acquisition efficiency, and create a scalable growth framework across paid media and organic channels. The brand sought to enhance online visibility, increase conversions, and establish a sustainable digital marketing ecosystem capable of supporting long-term growth in a highly competitive market.",
    challenge: "Operating within a saturated beauty and personal care industry, the brand faced several growth challenges:\n• Increasing competition across digital channels.\n• Rising customer acquisition costs.\n• Limited visibility for high-intent search terms.\n• Need for stronger promotional and conversion-focused campaigns.\n• Requirement for a structured full-funnel marketing approach.\n• Scaling online sales while maintaining marketing efficiency.\n\nThe business required a strategic partner capable of aligning performance marketing, SEO, content strategy, and conversion optimization under a unified growth plan.",
    solution: "Axenra Technologies developed and executed a comprehensive digital growth strategy focused on three core pillars:",
    strategyPillars: [
      {
        title: "Performance Marketing",
        desc: "Implemented a full-funnel advertising framework designed to attract, engage, and convert customers across multiple touchpoints.",
        initiatives: [
          "Customer acquisition campaigns",
          "Conversion-focused advertising",
          "Audience segmentation and targeting",
          "Remarketing and retention initiatives",
          "Budget optimization and performance monitoring"
        ]
      },
      {
        title: "Search Engine Optimization (SEO)",
        desc: "A structured SEO roadmap was developed to strengthen organic visibility and improve search performance.",
        initiatives: [
          "Technical SEO assessment",
          "On-page optimization",
          "Keyword opportunity analysis",
          "Content strategy planning",
          "Category and product page enhancements"
        ]
      },
      {
        title: "Conversion & Offer Strategy",
        desc: "To improve purchase intent and maximize customer value, strategic promotional campaigns and offer structures were developed.",
        initiatives: [
          "Product bundle strategies",
          "Category-specific promotional campaigns",
          "Seasonal sales initiatives",
          "Customer retention-focused offers",
          "Conversion-oriented messaging frameworks"
        ]
      }
    ],
    execution: [
      "Paid Media Strategy & Management",
      "Google Ads Campaign Optimization",
      "Meta Ads Campaign Management",
      "SEO Consulting & Implementation",
      "Keyword Research & Opportunity Mapping",
      "Conversion-Focused Creative Direction",
      "Promotional Campaign Planning",
      "Content Strategy Development",
      "Performance Reporting & Insights"
    ],
    results: [
      "Enhanced brand visibility across digital channels.",
      "Improved campaign efficiency and audience targeting.",
      "Stronger customer acquisition framework.",
      "Increased promotional campaign effectiveness.",
      "Improved organic search readiness.",
      "Better alignment between marketing investments and business goals."
    ],
    whyWorked: [
      "Successful digital growth is not achieved through isolated marketing activities. It requires a cohesive strategy that integrates acquisition, visibility, conversion, and retention.",
      "By combining performance marketing, SEO, and conversion-focused execution, Axenra Technologies helped the brand build a scalable growth engine designed to support long-term business success."
    ],
    advantage: [
      "Digital Growth Strategy",
      "Performance Marketing",
      "Google Ads Management",
      "Meta Ads Management",
      "Search Engine Optimization (SEO)",
      "Conversion Optimization",
      "Content Strategy",
      "Promotional Campaign Planning",
      "Reporting & Analytics"
    ]
  },
  {
    slug: "ecommerce-growth-strategy",
    clientName: "Consumer eCommerce Brand",
    industry: "Consumer eCommerce",
    title: "Building a Scalable Growth Engine for a Consumer eCommerce Brand",
    summary: "How Axenra built a unified digital growth strategy integrating paid media, search visibility, conversion optimization, and growth planning.",
    metric: "Scale",
    metricLabel: "Growth Engine",
    clientProfile: "A leading consumer-focused eCommerce brand partnered with Axenra Technologies to strengthen its digital growth strategy, improve customer acquisition efficiency, and establish a scalable framework for long-term online success. Operating in a highly competitive market, the brand required a unified approach that could connect paid media, search visibility, conversion optimization, and growth planning into a single performance-driven ecosystem.",
    challenge: "As the brand continued to expand its online presence, several growth barriers emerged:\n• Rising customer acquisition costs across digital channels.\n• Increased competition from established and emerging brands.\n• Limited visibility for high-intent search opportunities.\n• Inconsistent performance across acquisition campaigns.\n• Need for stronger conversion-focused promotional strategies.\n• Lack of an integrated growth framework to support scalability.\n\nThe objective was not simply to generate more traffic, but to create a sustainable and measurable growth engine capable of driving long-term business outcomes.",
    solution: "Axenra Technologies developed a comprehensive growth roadmap built around three strategic pillars.",
    strategyPillars: [
      {
        title: "Performance Marketing",
        desc: "Designed a full-funnel acquisition strategy focused on attracting, nurturing, and converting high-intent customers.",
        initiatives: [
          "Audience segmentation and targeting",
          "Multi-channel campaign management",
          "Customer acquisition optimization",
          "Remarketing and retention strategies",
          "Creative testing and optimization",
          "Budget allocation and performance monitoring"
        ]
      },
      {
        title: "Search Visibility & Organic Growth",
        desc: "Implemented a structured SEO framework designed to strengthen long-term discoverability and improve search performance.",
        initiatives: [
          "Technical SEO optimization",
          "Search opportunity analysis",
          "On-page SEO enhancements",
          "Content strategy development",
          "Category and product page optimization",
          "Search intent alignment"
        ]
      },
      {
        title: "Conversion & Revenue Optimization",
        desc: "Focused on maximizing the value of incoming traffic through conversion-focused initiatives.",
        initiatives: [
          "Promotional campaign planning",
          "Strategic offer architecture",
          "Product bundling strategies",
          "Conversion-driven messaging",
          "Customer retention initiatives",
          "Purchase journey optimization"
        ]
      }
    ],
    execution: [
      "Performance Marketing Strategy",
      "Meta Ads Management",
      "Google Ads Management",
      "Search Engine Optimization (SEO)",
      "Conversion Optimization",
      "Audience Research & Insights",
      "Promotional Campaign Planning",
      "Creative Strategy & Direction",
      "Reporting & Performance Analytics",
      "Growth Consulting"
    ],
    results: [
      "Enhanced visibility across paid and organic channels.",
      "Improved customer acquisition efficiency.",
      "Stronger campaign performance through continuous optimization.",
      "Better alignment between marketing investments and business goals.",
      "Improved conversion opportunities throughout the customer journey.",
      "Increased effectiveness of promotional and retention initiatives.",
      "Established a scalable framework for future digital growth."
    ],
    whyWorked: [
      "Traffic generation supported revenue goals.",
      "Search visibility contributed to customer acquisition.",
      "Promotions improved conversion performance.",
      "Marketing investments delivered measurable business value."
    ],
    advantage: [
      "Performance Marketing",
      "Search Engine Optimization (SEO)",
      "AI Search Optimization (AEO & GEO)",
      "Conversion Rate Optimization (CRO)",
      "Growth Strategy Consulting"
    ]
  }
];

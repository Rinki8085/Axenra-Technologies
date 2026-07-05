import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { caseStudies } from '@/data/caseStudies';
import CaseStudyDetailClient from './CaseStudyDetailClient';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return caseStudies.map((study) => ({
    slug: study.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const study = caseStudies.find((s) => s.slug === slug);
  if (!study) return {};

  return {
    title: `${study.clientName} Case Study | Axenra Technologies`,
    description: study.summary,
    alternates: {
      canonical: `/case-studies/${study.slug}/`,
    }
  };
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const study = caseStudies.find((s) => s.slug === slug);
  
  if (!study) {
    notFound();
  }

  return <CaseStudyDetailClient study={study} />;
}

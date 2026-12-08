import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import CaseStudyRoutePage, {
  caseStudyMetadata,
} from '@/app/components/CaseStudyRoutePage';
import { getCaseStudy, listCaseStudySlugs } from '@/content/caseStudies';

export function generateStaticParams() {
  return listCaseStudySlugs().map((slug) => ({ slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  if (!getCaseStudy(params.slug)) {
    return { title: 'Case study not found — Autoconnecto' };
  }
  return caseStudyMetadata(params.slug);
}

export default function Page({ params }: { params: { slug: string } }) {
  if (!getCaseStudy(params.slug)) notFound();
  return <CaseStudyRoutePage slug={params.slug} />;
}

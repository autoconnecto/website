import type { Metadata } from 'next';
import LegalDocument from '@/app/components/LegalDocument';
import { shareMeta } from '@/lib/shareMeta';

const baseUrl = 'https://www.autoconnecto.in';
const refundTitle = 'No Refunds & Cancellation — Autoconnecto';
const refundDescription =
  'Autoconnecto does not offer refunds after payment. Cancel at period end to stop future charges. Exceptions only where Indian law requires.';

export const metadata: Metadata = {
  title: refundTitle,
  description: refundDescription,
  alternates: { canonical: `${baseUrl}/refund` },
  ...shareMeta(baseUrl, '/refund', refundTitle, refundDescription),
};

export default function RefundPage() {
  return <LegalDocument docId="refund" />;
}

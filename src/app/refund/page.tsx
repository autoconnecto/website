import type { Metadata } from 'next';
import LegalDocument from '@/app/components/LegalDocument';
import { shareMeta } from '@/lib/shareMeta';

const baseUrl = 'https://www.autoconnecto.in';
const refundTitle = 'Refund & Cancellation Policy — Autoconnecto';
const refundDescription =
  'Autoconnecto refund and cancellation rules for paid cloud plans: cancel at period end; no refunds after activation except where Indian law requires.';

export const metadata: Metadata = {
  title: refundTitle,
  description: refundDescription,
  alternates: { canonical: `${baseUrl}/refund` },
  ...shareMeta(baseUrl, '/refund', refundTitle, refundDescription),
};

export default function RefundPage() {
  return <LegalDocument docId="refund" />;
}

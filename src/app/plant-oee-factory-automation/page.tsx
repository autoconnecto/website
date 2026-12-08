import type { Metadata } from 'next';
import UseCaseRoutePage, { useCaseMetadata } from '@/app/components/UseCaseRoutePage';

export const metadata: Metadata = useCaseMetadata('plant-oee-factory-automation');

export default function Page() {
  return <UseCaseRoutePage slug="plant-oee-factory-automation" />;
}

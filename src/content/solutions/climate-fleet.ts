import type { SolutionOffering } from './types';

export const climateFleet: SolutionOffering = {
  slug: 'climate-fleet',
  order: 2,
  title: 'ClimateFleet',
  shortDescription:
    'Lab-proven: XY-MD02 + USR DR154 4G. Live humidity/temperature, Telegram thresholds, same Modbus path as EnergyFleet.',
  eyebrow: 'Indoor climate monitoring',
  headline: 'XY-MD02 on DR154 — climate we already ran in the lab.',
  support:
    'Bench-proven in our lab: XY-MD02 Modbus temperature/humidity through a USR DR154 4G DTU — Autoconnecto is the Modbus master. Same cellular Modbus pattern as EnergyFleet. Dashboards, Telegram ops, and INR SaaS. Kit and pilot scope confirmed at quote.',
  iconName: 'HomeModernIcon',
  accent: 'sky',
  tags: ['Lab-proven P1', 'XY-MD02', 'USR DR154', 'Telegram'],
  industries: ['Smart buildings', 'Warehousing', 'Manufacturing', 'Cold chain spots'],
  audience: [
    'Facility and EHS managers',
    'Integrators packaging climate kits',
    'OEMs who need a branded operator portal',
  ],
  includes: [
    {
      kind: 'platform',
      title: 'Lab-proven Modbus path',
      description:
        'XY-MD02 on RS-485 through USR / PUSR DR154. Cloud Autoconnecto polls temperature and humidity — ClimateFleet P1, marked tested in docs Validation status.',
    },
    {
      kind: 'platform',
      title: 'Live climate dashboard',
      description:
        'Humidity, temperature, and related timeseries on one operator view — Sample or production devices on Autoconnecto.',
    },
    {
      kind: 'platform',
      title: 'Thresholds and Telegram ops',
      description:
        'Profile Alarm Rules plus L1 Telegram when a reading trips. Escalation groups available after the pilot.',
    },
    {
      kind: 'platform',
      title: 'Same DTU as EnergyFleet',
      description:
        'One DR154-class gateway can serve energy meters and climate probes on the plant RS-485 bus when addressing allows — same connectivity contracts.',
    },
    {
      kind: 'service',
      title: 'Pilot or kit quote',
      description:
        'Request a scoped pilot or hardware kit quote (XY-MD02 + DR154-class DTU). SaaS stays on Autoconnecto INR plans.',
    },
  ],
  howItWorks: [
    {
      title: 'Confirm spaces and points',
      description: 'Which rooms or zones, XY-MD02 (or compatible) points, and which thresholds matter.',
    },
    {
      title: 'Go live on Autoconnecto',
      description:
        'DR154 online, Modbus poll returning live T/H, dashboard shared with operators, Telegram L1 tested with a controlled trip.',
    },
    {
      title: 'Operate and expand',
      description:
        'Keep on a paid plan, add zones, or white-label on Startup and above when you are ready.',
    },
  ],
  faqs: [
    {
      question: 'What hardware is lab-proven?',
      answer:
        'ClimateFleet P1: XY-MD02 + USR / PUSR DR154. Autoconnecto reads Modbus through the DTU. See Compatible hardware and docs Validation status.',
    },
    {
      question: 'How is this different from Indoor Humidity & Temperature?',
      answer:
        'Indoor Humidity & Temperature is the sensor-kit SKU. ClimateFleet is the fleet/plant offer — gateway topology, multi-point dashboards, and the same ops path as EnergyFleet.',
    },
    {
      question: 'Can we run ClimateFleet and EnergyFleet together?',
      answer:
        'Yes. Both use Autoconnecto tenancy, dashboards, alarms, and Telegram. Many plants start with the AVH + DR154 energy path, then add XY-MD02 climate zones on the same platform.',
    },
    {
      question: 'Does white-label apply?',
      answer: 'Yes on Startup and above after you are past the pilot.',
    },
  ],
  ctaLabel: 'Ask about ClimateFleet',
  contactSubject: 'ClimateFleet — quote / pilot (XY-MD02 + DR154)',
};

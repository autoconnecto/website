import type { SolutionOffering } from './types';

export const energyFleet: SolutionOffering = {
  slug: 'energy-fleet',
  order: 1,
  title: 'EnergyFleet',
  shortDescription:
    'Lab-proven stack: Multispan AVH-14-M1 + USR DR154 4G. 14-day trial for one site — gateway and meter, live power, L1 Telegram, weekly CSV. Free. Travel at actuals.',
  eyebrow: 'The offer we sell first',
  headline: 'One site. Lab-proven Modbus energy. Alarms in 14 days.',
  support:
    'Bench-proven in our lab: Multispan AVH-14-M1 three-phase meter + USR DR154 4G — Autoconnecto is the Modbus master and shows live kWh/power. The 14-day trial is one plant, that hardware included, L1 Telegram when a threshold trips, and one weekly CSV. You pay only travel at actual cost. Climate (XY-MD02 on the same DR154 path) is a later call.',
  iconName: 'BoltIcon',
  accent: 'amber',
  tags: ['Lab-proven P1', 'AVH-14-M1', 'USR DR154', '14 days'],
  industries: ['Manufacturing', 'Utilities', 'Commercial energy'],
  audience: ['Plant and energy managers', 'Integrators with a DR154-class gateway'],
  includes: [
    {
      kind: 'platform',
      title: 'Lab-proven Modbus path',
      description:
        'Cloud Autoconnecto polls the meter through a USR DR154 (MQTT serial ↔ RS-485). Same pattern we ran on the Multispan AVH-14-M1 in the lab — not a theoretical register map.',
    },
    {
      kind: 'platform',
      title: 'One site, one gateway',
      description:
        'A single plant and one cellular Modbus gateway (DR154-class MQTT serial) or a gateway you already have. Not a multi-site rollout.',
    },
    {
      kind: 'platform',
      title: 'Live power dashboard',
      description:
        'Cloud auto-poll into one operator dashboard with gap-aware charts so an outage does not draw a false line.',
    },
    {
      kind: 'platform',
      title: 'L1 Telegram alarms',
      description:
        'When a threshold trips, the L1 group gets one message: device, value, and what tripped. L2 and L3 groups are optional after the pilot.',
    },
    {
      kind: 'service',
      title: 'One weekly CSV',
      description: 'One scheduled report email for that site during the pilot.',
    },
    {
      kind: 'hardware',
      title: 'Gateway and meter, included',
      description:
        'For the trial: USR DR154-class 4G gateway and Multispan-class three-phase Modbus meter (AVH-14-M1 path). One plant, not a multi-site rollout.',
    },
  ],
  howItWorks: [
    {
      title: 'Day 0 — confirm the site',
      description:
        'One plant, one DR154-class gateway, AVH-class meter points you care about (power, voltage, energy).',
    },
    {
      title: 'Days 1–3 — first live poll and L1 group',
      description:
        'DR154 online, Autoconnecto Modbus poll returning live readings, dashboard showing the meter, bot in the L1 Telegram group, test alarm delivered.',
    },
    {
      title: 'Day 14 — keep or stop',
      description:
        'You have a live dashboard, at least one alarm in Telegram, and one weekly CSV. On day 15 continue on a paid SaaS plan (checkout in the app), or stop. Hardware included for the trial is returned or purchased as agreed in writing before day 15. Travel stays at actuals.',
    },
  ],
  faqs: [
    {
      question: 'What do I pay?',
      answer:
        'Nothing for the 14-day trial. Hardware, platform, dashboard, L1 Telegram, and the weekly report are included. You pay only travel at actual cost.',
    },
    {
      question: 'What happens on day 15?',
      answer:
        'To keep the live site, move onto a paid Autoconnecto plan (Maker, Startup, SME, Business, or on-prem) and complete checkout in the app. If you stop, the trial workspace returns to the Free plan. Gateway and meter included for the trial are returned or purchased as agreed before day 15 — that is separate from the SaaS subscription.',
    },
    {
      question: 'What hardware is lab-proven?',
      answer:
        'EnergyFleet P1: Multispan AVH-14-M1 + USR / PUSR DR154. Autoconnecto reads Modbus through the DTU and stores live telemetry. See Compatible hardware and the Validation status page in docs.',
    },
    {
      question: 'What about ClimateFleet?',
      answer:
        'EnergyFleet is the lead offer. ClimateFleet P1 is the same DR154 path with XY-MD02 temperature/humidity — also lab-proven. See Solutions → ClimateFleet.',
    },
    {
      question: 'Can this white-label later?',
      answer:
        'Yes on Startup and above after the pilot. The pilot itself is one Autoconnecto tenant.',
    },
  ],
  ctaLabel: 'Book the free 14-day trial',
  contactSubject: 'EnergyFleet 14-day trial — free, travel at actuals',
  pilot: {
    priceInr: 0,
    priceLabel: 'Free',
    days: 14,
    title: 'One-site trial',
    scope: [
      'One plant',
      'Gateway and meter included',
      'Live power dashboard',
      'L1 Telegram alarms',
      'One weekly CSV',
    ],
    note: 'The only charge during the trial is travel, billed at actual cost. Day 15: paid SaaS plan via checkout, or stop; hardware return or purchase as agreed in writing.',
  },
};

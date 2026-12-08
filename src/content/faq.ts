export type FaqItem = {
  question: string;
  answer: string;
  /** Optional primary link shown under the answer */
  href?: string;
  linkLabel?: string;
};

export type FaqSection = {
  id: string;
  title: string;
  items: FaqItem[];
};

/** Public www FAQ — plant buyers first; no competitor product names. */
export const faqSections: FaqSection[] = [
  {
    id: 'plant-buyers',
    title: 'For plant buyers',
    items: [
      {
        question: 'Do you support Modbus and OPC UA at the edge?',
        answer:
          'Yes. Modbus is lab-proven: Multispan AVH-14-M1 three-phase meter and XY-MD02 temperature/humidity through a USR / PUSR DR154 4G DTU — Autoconnecto is the Modbus master and stores live telemetry. OPC UA, BACnet, and Sparkplug are available through a gateway when that protocol is turned on. MQTT and HTTPS are native for modern devices.',
        href: '/compatible-hardware',
        linkLabel: 'Compatible hardware',
      },
      {
        question: 'Can data stay fully on-premise?',
        answer:
          'Yes. Connected licences at licences.autoconnecto.in run Autoconnecto on your servers — dashboards, rules, and telemetry stay on your plant or data centre. Hosted India cloud (app.autoconnecto.in) remains the default for teams that want SaaS. A site Edge offline gateway can also buffer on a LAN box when the uplink drops.',
        href: 'https://licences.autoconnecto.in',
        linkLabel: 'Licence portal',
      },
      {
        question: 'How is pricing structured in INR — per device?',
        answer:
          'We do not charge per device. Hosted and on-prem plans are sold on sustained DP/s (1-hour rolling average) plus device headroom, in INR. Example: hosted SME is 200 DP/s / 1,000 devices at ₹26,999/mo; on-prem SME is the same 200 DP/s band at ₹19,999/mo with higher device headroom. Burst is a separate per-second ceiling. Use the public DP/s calculator to size a fleet before you buy.',
        href: '/pricing#dps-calculator',
        linkLabel: 'Pricing + DP/s calculator',
      },
      {
        question: 'What hardware have you already run in the lab?',
        answer:
          'EnergyFleet P1: Multispan AVH-14-M1 + USR DR154. ClimateFleet P1: XY-MD02 + the same DR154 path. Bench vs pending paths are listed in docs Validation status.',
        href: '/solutions/energy-fleet',
        linkLabel: 'EnergyFleet trial',
      },
    ],
  },
  {
    id: 'pricing',
    title: 'Pricing and plans',
    items: [
      {
        question: 'Is there a free plan?',
        answer:
          'Yes. Open app.autoconnecto.in, sign up, and start on Free (limited DP/s, devices, and retention). On-prem licences are sold separately on the licence portal.',
        href: 'https://app.autoconnecto.in/signup',
        linkLabel: 'Sign up',
      },
      {
        question: 'What is DP/s vs burst?',
        answer:
          'DP/s is the sustained cap (1-hour rolling average) — that is what you buy. Burst is the max points allowed in one second (reconnect flush). Over either meter returns HTTP 429 with a clear reason. Nothing is auto-billed.',
        href: '/pricing',
        linkLabel: 'Pricing',
      },
      {
        question: 'Where is my GST invoice?',
        answer:
          'Dodo Payments (Merchant of Record) issues the tax invoice for each successful payment. In the app: Billing → Invoices & receipts.',
      },
    ],
  },
  {
    id: 'platform',
    title: 'Platform',
    items: [
      {
        question: 'Where is Autoconnecto hosted?',
        answer:
          'Hosted app: app.autoconnecto.in. API: api.autoconnecto.in. Docs: docs.autoconnecto.in. Production runs multi-node (app/API and Timescale).',
      },
      {
        question: 'Do shared attributes survive a power cycle?',
        answer:
          'Yes. Shared attributes hold desired state; after reboot the device reloads them, applies hardware, and confirms — the dashboard shows actual state without re-clicking controls.',
        href: '/shared-attributes',
        linkLabel: 'Shared attributes',
      },
      {
        question: 'Can I export my data if I leave?',
        answer:
          'Yes. Readings and alarms download as CSV from Reports; dashboards as JSON. Devices use standard MQTT/HTTP so firmware can retarget another broker.',
        href: '/export-your-data',
        linkLabel: 'Export your data',
      },
      {
        question: 'Is there white-label?',
        answer:
          'Startup and above include white-label web branding. Mobile white-label is a separate add-on where offered.',
        href: '/oem-white-label',
        linkLabel: 'OEM white-label',
      },
    ],
  },
  {
    id: 'support',
    title: 'Support',
    items: [
      {
        question: 'How do I contact support?',
        answer:
          'Email support@autoconnecto.in, Telegram @autoconnecto_community, or phone +91 92121 00555. Sales and enterprise: founder@autoconnecto.in.',
        href: '/support',
        linkLabel: 'Support',
      },
    ],
  },
];

export function allFaqItems(): FaqItem[] {
  return faqSections.flatMap((s) => s.items);
}

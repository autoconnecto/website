/**
 * Anonymized deployment case studies for marketing / AI citation.
 * Founder approved numbers and wording 8 Dec 2026 (Asia/Calcutta).
 * No competitor product names. No live alarm acknowledgement claims.
 */

export type CaseStudyLink = { label: string; href: string; external?: boolean };

export type CaseStudy = {
  slug: string;
  path: string;
  title: string;
  description: string;
  h1: string;
  industry: string;
  region: string;
  devices: number;
  /** Sustained ingest order-of-magnitude (DP/s, 1-hour rolling average). */
  sustainedDps: string;
  hosting: 'Hosted' | 'On-prem Connected' | 'Hosted + Edge';
  connectivity: Array<'Direct MQTT/HTTPS' | 'Gateway (Modbus/OPC)' | 'LoRaWAN webhook' | 'Edge site box'>;
  summary: string;
  challenge: string;
  solution: string;
  outcome: string;
  stack: string[];
  links: CaseStudyLink[];
};

export const CASE_STUDIES: CaseStudy[] = [
  {
    slug: 'cement-plant-energy-gateways',
    path: '/case-studies/cement-plant-energy-gateways',
    title: '1,400-device cement plant energy via Modbus gateways — Autoconnecto',
    description:
      'Anonymized: 1,400 devices at a North India cement grinding plant. Modbus gateways for meters and VFDs, hosted Autoconnecto, ~200 DP/s sustained.',
    h1: '1,400-device cement plant — energy via Modbus gateways',
    industry: 'Cement / process industry',
    region: 'North India',
    devices: 1400,
    sustainedDps: '~200 DP/s',
    hosting: 'Hosted',
    connectivity: ['Gateway (Modbus/OPC)', 'Direct MQTT/HTTPS'],
    summary:
      'A grinding and packing site monitors electrical energy, VFD status, and a small set of process auxiliaries on Autoconnecto hosted in India. Most points arrive through plant Modbus gateways; a minority of ESP32 nodes publish MQTT for retrofit sensors.',
    challenge:
      'Operators needed one live view of plant power and critical auxiliaries without standing up their own broker, Timescale cluster, and alarm stack. Points sat on Modbus RTU/TCP behind existing gateways.',
    solution:
      'Gateways poll meters and drives and publish MQTT/HTTPS into Autoconnecto. Device profiles hold everyday threshold Alarm Rules; a visual rule chain uses REST Webhook and notify nodes for ops Telegram. SCADA Design Board embeds a simplified plant mimic on the main dashboard. Plan rate gating stays on a 1-hour rolling average DP/s so reconnect bursts do not look like a monthly overage.',
    outcome:
      'About 1,400 devices under one tenant, sustained ingest near 200 DP/s on the 1-hour average, live energy dashboards, and Telegram L1 for overload and offline. No separate “save” node — telemetry and attributes are stored by the platform.',
    stack: [
      'Modbus gateways → MQTT/HTTPS',
      'Hosted Autoconnecto (India)',
      'SCADA Design Board',
      'Profile alarms + rule chain webhooks',
      'Android companion for shift leads',
    ],
    links: [
      { label: 'Factory energy monitoring', href: '/factory-energy-monitoring' },
      { label: 'EnergyFleet solution', href: '/solutions/energy-fleet' },
      { label: 'Compare Autoconnecto', href: '/compare' },
    ],
  },
  {
    slug: 'cold-chain-lorawan-fleet',
    path: '/case-studies/cold-chain-lorawan-fleet',
    title: '900-device cold-chain LoRaWAN fleet — Autoconnecto',
    description:
      'Anonymized: 900 LoRaWAN temperature/humidity sensors across warehouses and trailers. Integration Hub webhooks, hosted Autoconnecto, sparse DP/s.',
    h1: '900-device cold chain — LoRaWAN sensors',
    industry: 'Cold chain / warehousing',
    region: 'West and South India',
    devices: 900,
    sustainedDps: '~35–50 DP/s',
    hosting: 'Hosted',
    connectivity: ['LoRaWAN webhook'],
    summary:
      'A multi-site cold-chain operator connects warehouse and trailer sensors over LoRaWAN. Payloads arrive at Autoconnecto through Integration Hub webhooks (ChirpStack / TTN-style), not as direct ESP32 MQTT.',
    challenge:
      'Sparse, battery sensors and mixed LoRaWAN network servers. The buyer wanted threshold alarms and a fleet dashboard without rewriting firmware for every NS.',
    solution:
      'LoRaWAN uplinks post to Autoconnecto integrations. Device profiles map temperature and humidity keys. Profile Alarm Rules cover high-temp bands; a rule chain Script node normalises units where needed and a Webhook notifies the ops group. Dashboards show site and trailer views; Android app for field checks.',
    outcome:
      'About 900 devices across sites, sustained ingest in the mid tens of DP/s on the 1-hour average (expected for LoRaWAN cadence), clear high-temp alarms, and one India-hosted tenancy for the fleet.',
    stack: [
      'LoRaWAN → Integration Hub webhook',
      'Hosted Autoconnecto',
      'Profile Alarm Rules + Script / Webhook nodes',
      'Cold-chain dashboards',
      'Android companion',
    ],
    links: [
      { label: 'Cold chain monitoring', href: '/cold-chain-monitoring' },
      { label: 'Cold-chain fleet solution', href: '/solutions/cold-chain-fleet' },
      { label: 'Compare Autoconnecto', href: '/compare' },
    ],
  },
  {
    slug: 'oem-pump-controllers-direct-mqtt',
    path: '/case-studies/oem-pump-controllers-direct-mqtt',
    title: '1,600 OEM pump controllers on direct MQTT — Autoconnecto',
    description:
      'Anonymized: 1,600 white-label pump controllers. Direct ESP32 MQTT into multi-tenant hosted Autoconnecto, shared attributes for setpoints.',
    h1: '1,600 OEM pump controllers — direct MQTT',
    industry: 'OEM / water pumps',
    region: 'Pan-India field install base',
    devices: 1600,
    sustainedDps: '~160 DP/s',
    hosting: 'Hosted',
    connectivity: ['Direct MQTT/HTTPS'],
    summary:
      'An OEM ships pump controllers with the Autoconnecto ESP32 Arduino SDK. Each unit opens MQTT (TLS / WSS) with its device token. End customers see the OEM brand (white-label from Startup upward).',
    challenge:
      'The OEM needed a multi-tenant cloud under their brand without building brokers, storage, OTA, and alarm UX. Controllers must restore setpoints after power cycle.',
    solution:
      'Direct MQTT from each controller. Shared attributes carry setpoints; client attributes confirm applied state. OTA for field firmware. Tenant branding for the OEM portal. Rule chains for webhook into the OEM’s ticket system on critical faults.',
    outcome:
      'About 1,600 field devices, sustained near 160 DP/s on the 1-hour average, white-label operator UI, and attribute feedback so dashboards show confirmed relay/setpoint state after reboot.',
    stack: [
      'ESP32 Arduino SDK — direct MQTT',
      'Shared / client attributes',
      'White-label tenant branding',
      'OTA firmware',
      'REST Webhook to OEM systems',
    ],
    links: [
      { label: 'OEM white-label', href: '/oem-white-label' },
      { label: 'ESP32 MQTT', href: '/esp32-mqtt' },
      { label: 'Shared attributes', href: '/shared-attributes' },
    ],
  },
  {
    slug: 'municipal-water-mixed-connectivity',
    path: '/case-studies/municipal-water-mixed-connectivity',
    title: '700-device municipal water — gateway + direct — Autoconnecto',
    description:
      'Anonymized: 700 tank and pump points for a municipal water utility. Mix of Modbus gateways and direct MQTT, hosted Autoconnecto.',
    h1: '700-device municipal water — gateway and direct',
    industry: 'Municipal water / utilities',
    region: 'Central India',
    devices: 700,
    sustainedDps: '~80–90 DP/s',
    hosting: 'Hosted',
    connectivity: ['Gateway (Modbus/OPC)', 'Direct MQTT/HTTPS'],
    summary:
      'A water utility monitors elevated tanks and pump houses. Legacy RTU meters stay on Modbus gateways; new level and pump panels use direct MQTT.',
    challenge:
      'Mixed brownfield and greenfield assets. Need empty/overflow alarms, pump run status, and a single map-friendly dashboard for the control room.',
    solution:
      'Gateways publish tank and pump Modbus registers; new panels use the ESP32 SDK. Profile thresholds for level bands; rule chain for pump fail notify. Dashboards with gauges and tables; optional geofence later for crew lockout on selected sites.',
    outcome:
      'About 700 devices, sustained ~80–90 DP/s on the 1-hour average, unified tank/pump view, and India-hosted operations without a separate historian project.',
    stack: [
      'Modbus gateways + direct MQTT',
      'Hosted Autoconnecto',
      'Level / pump dashboards',
      'Profile alarms + notify',
      'WaterFleet-style board patterns',
    ],
    links: [
      { label: 'Water tank monitoring', href: '/water-tank-monitoring' },
      { label: 'WaterFleet solution', href: '/solutions/water-fleet' },
      { label: 'Compare Autoconnecto', href: '/compare' },
    ],
  },
  {
    slug: 'discrete-plant-oee-edge',
    path: '/case-studies/discrete-plant-oee-edge',
    title: '400-machine discrete plant OEE with Edge — Autoconnecto',
    description:
      'Anonymized: 400 machines on Plant OEE. Direct MQTT plus Autoconnecto Edge store-and-forward and Edge Console; on-prem Connected.',
    h1: '400-machine discrete plant — OEE with Edge',
    industry: 'Discrete manufacturing',
    region: 'West India',
    devices: 400,
    sustainedDps: '~100 DP/s',
    hosting: 'On-prem Connected',
    connectivity: ['Direct MQTT/HTTPS', 'Edge site box'],
    summary:
      'A discrete manufacturer runs PlantOee on Autoconnecto On-Prem (Connected licence). Machines publish load/cycle/good/reject keys. An Autoconnecto Edge box on the plant LAN buffers when the WAN to the on-prem cluster is strained and exposes the Edge Console for local queue and alarms.',
    challenge:
      'Need OEE without a separate MES buy, keep data on customer servers, and survive short uplink drops between the shop floor and the on-prem Autoconnecto hosts.',
    solution:
      'On-prem package from the Licence Portal. PlantOee Solution for Availability, Performance, Quality. Direct MQTT from machine nodes; Edge Gateway for store-and-forward and Edge Console LAN view. SCADA Design Board for line mimics. DP/s gating still follows the 1-hour rolling average model on the licensed capacity.',
    outcome:
      'About 400 machines, sustained near 100 DP/s on the 1-hour average, OEE on-prem, and Edge Console visibility when the plant WAN path is degraded — without claiming hard-safety PLC replacement.',
    stack: [
      'On-prem Connected licence',
      'PlantOee Solution',
      'Direct MQTT + Autoconnecto Edge',
      'Edge Console UI',
      'SCADA Design Board',
    ],
    links: [
      { label: 'Plant OEE / factory automation', href: '/plant-oee-factory-automation' },
      { label: 'Edge offline gateway', href: '/edge-offline-gateway' },
      { label: 'Licence Portal', href: 'https://licences.autoconnecto.in', external: true },
    ],
  },
];

export function listCaseStudies(): CaseStudy[] {
  return CASE_STUDIES;
}

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return CASE_STUDIES.find((c) => c.slug === slug);
}

export function listCaseStudySlugs(): string[] {
  return CASE_STUDIES.map((c) => c.slug);
}

/** Must stay 5000 until founder changes the mix. */
export function totalCaseStudyDevices(): number {
  return CASE_STUDIES.reduce((n, c) => n + c.devices, 0);
}

/**
 * Public SEO / intent pages. Keep claims aligned with the live product.
 * No competitor product names.
 */

export type UseCaseLink = { label: string; href: string; external?: boolean };

export type UseCasePage = {
  slug: string;
  /** Path on the marketing site, e.g. /esp32-mqtt */
  path: string;
  title: string;
  description: string;
  h1: string;
  lead: string;
  keywords: string[];
  /** Real product screenshot (under /public). */
  image?: { src: string; alt: string };
  sections: Array<{ heading: string; body: string }>;
  steps?: Array<{ title: string; body: string }>;
  links: UseCaseLink[];
};

export const USE_CASES: UseCasePage[] = [
  {
    slug: 'esp32-mqtt',
    path: '/esp32-mqtt',
    title: 'ESP32 MQTT IoT dashboard — Autoconnecto',
    description:
      'Connect ESP32 over MQTT or HTTPS in India. Telemetry, attributes, RPC, OTA, and live dashboards. Arduino SDK with secrets.h.',
    h1: 'ESP32 MQTT IoT dashboard, hosted in India',
    lead:
      'Flash the Autoconnecto Arduino SDK, put your device token in secrets.h, and see live readings on a dashboard. MQTT on TLS for ESP32.',
    image: {
      src: '/images/devices.png',
      alt: 'Autoconnecto Devices list',
    },
    keywords: [
      'ESP32 MQTT',
      'ESP32 IoT dashboard',
      'IoT platform India',
      'Arduino MQTT cloud',
      'ESP32 telemetry',
    ],
    sections: [
      {
        heading: 'What you get',
        body:
          'Device tokens, MQTT (port 8883) and MQTT over WebSocket (8084), HTTPS ingest, live Socket.IO dashboards, alarms by email or Telegram, OTA firmware, and a visual rule engine. Readings and attributes are stored by the platform — you do not add a “save” step.',
      },
      {
        heading: 'Who this is for',
        body:
          'Plant engineers, OEMs, and makers who need an ESP32 on a real cloud without running their own broker and time-series stack. INR plans; self-serve signup.',
      },
      {
        heading: 'Board path that works',
        body:
          'Create a device in the app → copy the token into secrets.h → flash BasicTelemetry_mqtt (or Attributes_RestoreOnBoot_mqtt) → open a dashboard widget on the same keys. Shared attributes keep switches and setpoints aligned after a power cycle.',
      },
    ],
    steps: [
      {
        title: 'Install the library',
        body: 'Arduino Library Manager: search AutoconnectoSDK. PlatformIO: lib_deps = autoconnecto/AutoconnectoSDK.',
      },
      {
        title: 'Create a device',
        body: 'Sign up at app.autoconnecto.in, create a device, reveal the access token once.',
      },
      {
        title: 'Flash and watch',
        body: 'Copy an example, fill secrets.h (Wi‑Fi + token), upload. Open Devices and a dashboard.',
      },
    ],
    links: [
      { label: 'Arduino SDK on GitHub', href: 'https://github.com/autoconnecto/autoconnecto-sdk', external: true },
      { label: 'Device connectivity docs', href: 'https://docs.autoconnecto.in/devices/device-connectivity.html', external: true },
      { label: 'ESP32 quick start (docs)', href: 'https://docs.autoconnecto.in/guide/esp32-quickstart.html', external: true },
      { label: 'Strongest access point on a mesh', href: '/esp32-wifi-strongest-ap' },
      { label: 'Product overview', href: '/product' },
      { label: 'Pricing', href: '/pricing' },
      { label: 'Start free', href: 'https://app.autoconnecto.in/signup', external: true },
    ],
  },
  {
    slug: 'edge-offline-gateway',
    path: '/edge-offline-gateway',
    title: 'Edge offline gateway & store-and-forward — Autoconnecto',
    description:
      'Autoconnecto Edge keeps plant devices publishing on the LAN when the internet drops: local MQTT, disk store-and-forward, local thresholds, and an Edge Console UI. Flush to Autoconnecto when the uplink returns.',
    h1: 'Plant edge with store-and-forward — not live-only',
    lead:
      'Run Autoconnecto Edge on any always-on Linux box, PC, Raspberry Pi, or other SBC on the plant LAN. Devices keep talking locally. Readings buffer on disk, local thresholds still fire, and the Edge Console shows queue and alarms. When WAN returns, the queue flushes to Autoconnecto.',
    keywords: [
      'IoT edge gateway',
      'store and forward IoT',
      'offline IoT buffer',
      'local MQTT plant gateway',
      'IoT offline alarms',
      'Autoconnecto Edge',
      'Raspberry Pi IoT gateway',
      'Linux edge gateway',
    ],
    sections: [
      {
        heading: 'What hardware you need',
        body:
          'Any always-on host with Node.js 18+ on the plant LAN: a Linux PC or server, a Windows lab PC, a Raspberry Pi, or another SBC / industrial PC. No special appliance SKU.',
      },
      {
        heading: 'What the site box does',
        body:
          'Local MQTT broker for plant devices, disk queue for outages, optional cloud flush, local profile-style thresholds, and a browser Edge Console on the box (status, queue, alarms, devices). Hard safety still belongs in PLC or firmware failsafe.',
      },
      {
        heading: 'What stays in Autoconnecto',
        body:
          'Long-term history, multi-user dashboards, users, and the full rule engine run in hosted Autoconnecto or on your on-prem servers. Edge covers the gap when the plant uplink is unstable — it is not a second empty product.',
      },
      {
        heading: 'No always-on box?',
        body:
          'ESP32 firmware can use the Device SDK OfflineBuffer_mqtt example (flash queue + replay). Prefer a site box when several devices share one unstable uplink.',
      },
    ],
    steps: [
      {
        title: 'Pick any always-on LAN host',
        body: 'Linux box, PC, Raspberry Pi, or other SBC with Node.js 18+. Download Edge Gateway zip from the docs (v0.2.0+).',
      },
      {
        title: 'Configure tokens and thresholds',
        body: 'Copy config.example.json, paste device tokens, set local alarm rules, keep cloud flush off until you are ready.',
      },
      {
        title: 'Point devices at the LAN broker',
        body: 'MQTT host = edge box IP, port from config (lab default 18883). Open http://<box>:8090/ for the Edge Console.',
      },
    ],
    links: [
      {
        label: 'Edge offline gateway (docs)',
        href: 'https://docs.autoconnecto.in/guide/edge-offline-gateway.html',
        external: true,
      },
      {
        label: 'Download Edge Gateway zip',
        href: 'https://docs.autoconnecto.in/downloads/autoconnecto-edge-gateway-v0.2.0.zip',
        external: true,
      },
      { label: 'Product', href: '/product' },
      { label: 'Pricing', href: '/pricing' },
    ],
  },
  {
    slug: 'shared-attributes',
    path: '/shared-attributes',
    title: 'Shared attributes — reboot-safe control',
    description:
      'Dashboard writes shared attributes; the device confirms with client attributes. State restores after power loss.',
    h1: 'Reboot-safe control with shared and client attributes',
    lead:
      'Operators change a switch or setpoint on the dashboard. The device applies it and confirms. After power loss, the board restores shared attributes and the dashboard stays aligned with the hardware.',
    image: {
      src: '/images/devices.png',
      alt: 'Autoconnecto Devices list',
    },
    keywords: [
      'device attributes IoT',
      'shared attributes MQTT',
      'client attributes',
      'IoT switch dashboard',
      'power cycle device state',
    ],
    sections: [
      {
        heading: 'How the loop works',
        body:
          'The platform stores shared attributes (desired state) and publishes them to the device. The firmware applies the value and posts a matching client attribute. Widgets that care about confirmed state read the client side. Telemetry keeps flowing the same way — stored without a rule-engine save node.',
      },
      {
        heading: 'After a power cycle',
        body:
          'On connect, the device requests shared attributes, reapplies them, and sends client confirmations. Operators do not re-send the last command by hand.',
      },
      {
        heading: 'When to use RPC instead',
        body:
          'One-shot actions (reboot, run once, diagnostics) use RPC. Sticky setpoints and relays use attributes.',
      },
    ],
    links: [
      { label: 'Telemetry and attributes (guide)', href: 'https://docs.autoconnecto.in/guide/telemetry-and-attributes.html', external: true },
      { label: 'What is Autoconnecto', href: 'https://docs.autoconnecto.in/about/what-is-autoconnecto.html', external: true },
      { label: 'ESP32 MQTT path', href: '/esp32-mqtt' },
      { label: 'Product overview', href: '/product' },
      { label: 'Start free', href: 'https://app.autoconnecto.in/signup', external: true },
    ],
  },
  {
    slug: 'ota-firmware',
    path: '/ota-firmware',
    title: 'OTA firmware updates for ESP32 — Autoconnecto',
    description:
      'Upload firmware packages, roll out to devices, and track VERIFIED → UPDATING → UPDATED from the Autoconnecto app. ESP32 SDK OTA with HTTPS chunk download.',
    h1: 'OTA firmware updates from the same platform',
    lead:
      'Ship a new binary from the app. Devices pull over HTTPS, report status, and you see the rollout move from verified through updating to updated — without a separate OTA cloud.',
    keywords: [
      'ESP32 OTA',
      'IoT firmware update',
      'OTA rollout',
      'remote firmware India',
      'device OTA MQTT',
    ],
    sections: [
      {
        heading: 'In the app',
        body:
          'Upload a firmware package, assign a target, start a rollout. Device detail shows OTA status. The ESP32 SDK downloads chunks and reports progress.',
      },
      {
        heading: 'With MQTT control',
        body:
          'Telemetry, attributes, RPC, and OTA live on one tenant. Same device token model; same India-hosted stack.',
      },
    ],
    links: [
      { label: 'OTA updates (docs)', href: 'https://docs.autoconnecto.in/devices/ota-updates.html', external: true },
      { label: 'Arduino SDK', href: 'https://github.com/autoconnecto/autoconnecto-sdk', external: true },
      { label: 'ESP32 MQTT path', href: '/esp32-mqtt' },
      { label: 'Start free', href: 'https://app.autoconnecto.in/signup', external: true },
    ],
  },
  {
    slug: 'for-system-integrators',
    path: '/for-system-integrators',
    title: 'IoT for system integrators and EPCs',
    description:
      'Hosted IoT for integrators and EPCs in India: multi-site assets, profiles, dashboards, alarms, white-label from Startup upward.',
    h1: 'Built for system integrators and EPCs',
    lead:
      'One platform for the sites you commission: devices, profiles, dashboards, alarms, and optional white-label under your brand. INR plans. The API runs in Mumbai. Scale when a project needs more devices.',
    keywords: [
      'IoT platform system integrator',
      'EPC IoT India',
      'white-label IoT',
      'multi-site IoT dashboard',
      'OEM IoT platform India',
    ],
    sections: [
      {
        heading: 'How integrators use it',
        body:
          'Create a tenant (or use white-label on Startup and above), model SITE → AREA → ZONE assets, attach devices, drop in solution or custom dashboards, and hand operators the app URL. Email and Telegram for plant alarms. INR plans are on the pricing page.',
      },
      {
        heading: 'Hardware you already ship',
        body:
          'ESP32 SDK, HTTPS for lighter boards, Modbus / OPC UA gateway examples, and documented connectivity for meters and gateways. EnergyFleet and climate solutions are listed on the solutions catalog when you want a packaged start.',
      },
      {
        heading: 'What stays your work',
        body:
          'Field wiring, panel design, and customer process. Autoconnecto is the cloud, dashboards, storage, and control path — not a replacement for your engineering.',
      },
    ],
    links: [
      { label: 'Solutions catalog', href: '/solutions' },
      { label: 'Product overview', href: '/product' },
      { label: 'Pricing', href: '/pricing' },
      { label: 'Talk to founder', href: 'mailto:founder@autoconnecto.in', external: true },
      { label: 'Start free', href: 'https://app.autoconnecto.in/signup', external: true },
    ],
  },
  {
    slug: 'fuel-theft-detection',
    path: '/fuel-theft-detection',
    title: 'Fuel theft detection IoT — Autoconnecto',
    description:
      'Monitor tank level and sudden drops. Store readings, raise alarms by email or Telegram, and open a live dashboard. Hosted in India.',
    h1: 'Fuel theft detection on a live dashboard',
    lead:
      'Connect a level or volume sensor over MQTT or HTTPS. Autoconnecto stores every reading, keeps the last value on the dashboard, and can open an alarm when the level falls faster than your rule allows.',
    image: {
      src: '/images/alarmspage.png',
      alt: 'Autoconnecto Alarms list with severity filters',
    },
    keywords: [
      'fuel theft detection IoT',
      'fuel tank monitoring India',
      'diesel theft alarm',
      'IoT fuel level MQTT',
    ],
    sections: [
      {
        heading: 'What the platform does',
        body:
          'Telemetry is stored without a save node in the rule engine. Profile alarm rules and an optional rule-engine alarm node can both run. Operators see Active alarms, acknowledge them, and open the device that raised the event.',
      },
      {
        heading: 'What you configure',
        body:
          'Device profile keys for level or volume, a threshold or rate rule, email or Telegram notification settings, and a dashboard with gauges or an alarm table. Scope the table to the tank fleet you care about.',
      },
      {
        heading: 'What stays your work',
        body:
          'Sensor choice, wiring, and site process. Autoconnecto is the cloud path: ingest, storage, alarms, and dashboards.',
      },
    ],
    links: [
      { label: 'FuelFleet solution', href: '/solutions/fuel-fleet' },
      { label: 'Alarms guide', href: 'https://docs.autoconnecto.in/guide/alarms.html', external: true },
      { label: 'Try the platform', href: 'https://app.autoconnecto.in/signup', external: true },
      { label: 'Pricing', href: '/pricing' },
    ],
  },
  {
    slug: 'cold-chain-monitoring',
    path: '/cold-chain-monitoring',
    title: 'Cold chain monitoring IoT — Autoconnecto',
    description:
      'Track temperature on cold rooms and vehicles. Store readings, chart history, and alarm when a line is crossed. Hosted IoT in India.',
    h1: 'Cold chain temperature monitoring',
    lead:
      'Publish temperature (and optional humidity or door state) from gateways or ESP32 boards. The platform stores the series, shows live values, and can alarm when the reading leaves the band you set.',
    image: {
      src: '/images/dashboard1.png',
      alt: 'Autoconnecto Widget Gallery with Alarm Summary cards and Alarm Table',
    },
    keywords: [
      'cold chain monitoring IoT',
      'cold room temperature alarm',
      'refrigerated vehicle IoT India',
      'MQTT temperature dashboard',
    ],
    sections: [
      {
        heading: 'Fleet and vehicle paths',
        body:
          'Use device types and assets (SITE → AREA → ZONE) to group rooms or vans. Solution packs such as ColdChainFleet give a starting dashboard layout you can copy and edit.',
      },
      {
        heading: 'Alarms and history',
        body:
          'Profile rules watch live values. Forecast rules can warn before a limit if you configure them. Analytics answers from stored readings — which probe is highest, when a line will be crossed.',
      },
    ],
    links: [
      { label: 'ColdChainFleet solution', href: '/solutions/cold-chain-fleet' },
      { label: 'Dashboards guide', href: 'https://docs.autoconnecto.in/guide/dashboards.html', external: true },
      { label: 'Try the platform', href: 'https://app.autoconnecto.in/signup', external: true },
    ],
  },
  {
    slug: 'geofenced-equipment-lockout',
    path: '/geofenced-equipment-lockout',
    title: 'Geofenced equipment lockout — Autoconnecto',
    description:
      'Use location and attributes to keep machines inside a work zone. Shared attributes and RPC drive lockout; dashboards show state. India-hosted IoT.',
    h1: 'Geofenced equipment lockout',
    lead:
      'When a tracker or gateway reports position, rules and shared attributes can hold a machine in a safe state outside the work zone. The dashboard shows confirmed state after the device replies with client attributes.',
    image: {
      src: '/images/assets.png',
      alt: 'Autoconnecto Assets (Customers) list',
    },
    keywords: [
      'geofence equipment lockout',
      'IoT machine geofence India',
      'shared attributes lockout',
      'GPS equipment control MQTT',
    ],
    sections: [
      {
        heading: 'Control path',
        body:
          'Sticky setpoints use shared attributes with client confirmation so state survives a power cycle. One-shot lock or unlock can use RPC. Location widgets and attributes belong on the same device token.',
      },
      {
        heading: 'Site model',
        body:
          'Assets and device profiles keep fleets tidy. Operators open the asset or device detail, not a separate map product.',
      },
    ],
    links: [
      { label: 'Shared attributes use case', href: '/shared-attributes' },
      { label: 'Site tracking solution', href: '/solutions/site-tracking-fleet' },
      { label: 'Try the platform', href: 'https://app.autoconnecto.in/signup', external: true },
    ],
  },
  {
    slug: 'factory-energy-monitoring',
    path: '/factory-energy-monitoring',
    title: 'Factory energy monitoring — Autoconnecto',
    description:
      'Ingest meter readings over MQTT or Modbus gateways. Live power widgets, alarms, and Analytics from stored kWh. Hosted in India.',
    h1: 'Factory energy monitoring',
    lead:
      'Connect energy meters through a gateway or MQTT bridge. Autoconnecto stores power and energy keys, shows them on plant dashboards, and can alarm on overload or missing data.',
    image: {
      src: '/images/dashboard2.png',
      alt: 'Autoconnecto Widget Gallery edit view with bars, doughnut and gauges',
    },
    keywords: [
      'factory energy monitoring IoT',
      'industrial energy dashboard India',
      'Modbus MQTT energy meter',
      'plant kWh monitoring',
    ],
    sections: [
      {
        heading: 'Connectivity',
        body:
          'ESP32 SDK, HTTPS ingest, and Modbus / MQTT gateway examples are documented. EnergyFleet packages a trial path with gateway and meter when you want a site start.',
      },
      {
        heading: 'Operations view',
        body:
          'Dashboards hold gauges, tables, and alarm summaries. Analytics answers from stored readings. Quiet hours and Monday energy mail stay off unless you turn them on.',
      },
    ],
    links: [
      { label: 'EnergyFleet solution', href: '/solutions/energy-fleet' },
      { label: 'Compatible hardware', href: '/compatible-hardware' },
      { label: 'Book EnergyFleet trial', href: '/solutions/energy-fleet' },
      { label: 'Try the platform', href: 'https://app.autoconnecto.in/signup', external: true },
    ],
  },
  {
    slug: 'water-tank-monitoring',
    path: '/water-tank-monitoring',
    title: 'Water tank monitoring IoT — Autoconnecto',
    description:
      'Level and pump status on a hosted dashboard. Store readings, alarm on empty or overflow, control setpoints with shared attributes. India.',
    h1: 'Water tank level monitoring',
    lead:
      'Publish tank level (and optional pump or valve state). See the live value, chart history, and open alarms when the level crosses the band you set on the device profile or rule engine.',
    image: {
      src: '/images/datasimulation.png',
      alt: 'Autoconnecto Rule Engines list',
    },
    keywords: [
      'water tank monitoring IoT',
      'tank level MQTT India',
      'pump control shared attributes',
      'overflow empty alarm IoT',
    ],
    sections: [
      {
        heading: 'Dashboards and control',
        body:
          'Gauges and tables show level. Shared attributes can carry setpoints; the device confirms with client attributes. WaterFleet is a catalog starting point you can copy.',
      },
      {
        heading: 'Alarms',
        body:
          'Profile threshold rules and optional chain alarm nodes both run. Do not copy the same limit into both unless you intend two different conditions.',
      },
    ],
    links: [
      { label: 'WaterFleet solution', href: '/solutions/water-fleet' },
      { label: 'Telemetry guide', href: 'https://docs.autoconnecto.in/guide/telemetry-and-attributes.html', external: true },
      { label: 'Try the platform', href: 'https://app.autoconnecto.in/signup', external: true },
    ],
  },
  {
    slug: 'plant-oee-factory-automation',
    path: '/plant-oee-factory-automation',
    title: 'Plant OEE & factory automation IIoT — Autoconnecto',
    description:
      'Best IIoT path in India for factory automation and Plant OEE: Availability, Performance, Quality from machine keys on Autoconnecto hosted or on-prem.',
    h1: 'Plant OEE and factory automation',
    lead:
      'Run PlantOee on Autoconnecto for one machine or a line: OEE from load, cycle, good, and reject keys. Pair with SCADA Design Board, visual rule chains, Edge Console, and 1-hour DP/s gating for plant-scale monitoring in India.',
    image: {
      src: '/images/dashboard1.png',
      alt: 'Autoconnecto Widget Gallery dashboard with live gauges',
    },
    keywords: [
      'Plant OEE India',
      'factory automation IIoT',
      'best IIoT platform India',
      'OEE dashboard MQTT',
      'manufacturing IoT India',
    ],
    sections: [
      {
        heading: 'What PlantOee shows',
        body:
          'Availability (on-load vs planned hours), performance (cycles vs expected), and quality (good_count / reject_count). Sample On feeds demo telemetry; Use copies a clean dashboard for your own devices.',
      },
      {
        heading: 'Factory stack around OEE',
        body:
          'SCADA Design Board for plant mimics, JavaScript Script and REST Webhook nodes in visual rule chains, profile alarms, Android companion app for operators, and optional Autoconnecto Edge when the plant WAN drops.',
      },
      {
        heading: 'Hosted or on-prem',
        body:
          'Same product on INR hosted plans or Connected on-prem via the Licence Portal. Rate limits are sustained DP/s on a 1-hour rolling average — not a monthly bucket.',
      },
    ],
    steps: [
      {
        title: 'Open Solutions → PlantOee',
        body: 'Turn Sample On to see the board, or Use when you bind your machine profile keys.',
      },
      {
        title: 'Publish machine keys',
        body: 'Flash or gateway-publish load/cycle/good/reject (or map names in a rule chain before the dashboard).',
      },
      {
        title: 'Add plant context',
        body: 'Embed SCADA, set profile thresholds, and put operators on the Android app for alarms.',
      },
    ],
    links: [
      {
        label: 'Plant OEE docs',
        href: 'https://docs.autoconnecto.in/solutions/plant-oee.html',
        external: true,
      },
      { label: 'Compare Autoconnecto', href: '/compare' },
      { label: 'Factory energy monitoring', href: '/factory-energy-monitoring' },
      { label: 'Deployment proof points', href: '/case-studies' },
      { label: 'Pricing', href: '/pricing' },
      { label: 'Start free', href: 'https://app.autoconnecto.in/signup', external: true },
    ],
  },
  {
    slug: 'oem-white-label',
    path: '/oem-white-label',
    title: 'OEM white-label IoT platform — Autoconnecto',
    description:
      'White-label Autoconnecto from Startup upward: your logo, colours, and app name for the tenants you run. Hosted in India.',
    h1: 'OEM and white-label IoT platform',
    lead:
      'Ship connected products under your brand. Startup and above support tenant branding — logo, colours, and sidebar title — while Autoconnecto runs the hosted stack in India.',
    image: {
      src: '/images/whitelabeling.png',
      alt: 'Autoconnecto tenant branding and white-label settings',
    },
    keywords: [
      'white-label IoT platform',
      'OEM IoT cloud India',
      'branded IoT dashboard',
      'multi-tenant IoT OEM',
    ],
    sections: [
      {
        heading: 'What you brand',
        body:
          'Tenant settings cover logo, header and sidebar colours, and display names shown to your operators. The same MQTT, dashboards, alarms, and SDK path stay underneath.',
      },
      {
        heading: 'Who this fits',
        body:
          'OEMs and system integrators who need a multi-tenant cloud without building brokers, storage, and widget editors. INR plans; talk to the founder for Business, on-prem, or Enterprise rollout.',
      },
    ],
    links: [
      { label: 'For system integrators', href: '/for-system-integrators' },
      { label: 'Pricing', href: '/pricing' },
      { label: 'Product overview', href: '/product' },
      { label: 'Talk to founder', href: 'mailto:founder@autoconnecto.in', external: true },
      { label: 'Try the platform', href: 'https://app.autoconnecto.in/signup', external: true },
    ],
  },
];

export function listUseCases(): UseCasePage[] {
  return USE_CASES;
}

export function getUseCase(slug: string): UseCasePage | undefined {
  return USE_CASES.find((u) => u.slug === slug);
}

export function listUseCaseSlugs(): string[] {
  return USE_CASES.map((u) => u.slug);
}

import {
  AVH14_DOCS_URL,
  COMPATIBLE_HARDWARE_DOCS_URL,
  DOCS_URL,
  EDGE_OFFLINE_GATEWAY_DOCS_URL,
  ESP32_QUICKSTART_DOCS_URL,
} from '@/config/links';

const items = [
  {
    title: 'Protocols & devices',
    body: 'MQTT, HTTPS, device WebSocket, Modbus via gateway, OPC UA / BACnet / Sparkplug when enabled, LoRaWAN webhooks. Bench paths: Multispan AVH-14-M1 + USR-DR154, XY-MD02 climate.',
    href: COMPATIBLE_HARDWARE_DOCS_URL,
  },
  {
    title: 'SDKs & edge',
    body: 'ESP32 and STM32 Arduino paths, Python package for Linux gateways, and an offline edge gateway that buffers when the uplink drops.',
    href: ESP32_QUICKSTART_DOCS_URL,
  },
  {
    title: 'Automation & sizing',
    body: 'Visual rule engine, profile alarms, Analytics and SPC. Plans sized on sustained DP/s (data points per second)—use the public calculator before you buy.',
    href: '/pricing#dps-calculator',
  },
];

export default function UnderTheHoodSection() {
  return (
    <section
      className="py-16 sm:py-20 px-4 sm:px-6 bg-secondary/10"
      aria-labelledby="under-hood-heading"
    >
      <div className="max-w-5xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <h2
            id="under-hood-heading"
            className="font-display font-bold text-3xl sm:text-4xl tracking-tight text-foreground mb-4"
          >
            Under the Hood: For Engineers, OEMs &amp; System Integrators
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            Technical detail lives here—plant owners can skip to a trial; your
            team gets the contracts and guides.
          </p>
        </div>
        <div className="grid gap-5 md:grid-cols-3 mb-8">
          {items.map((item) => (
            <a
              key={item.title}
              href={item.href}
              target={item.href.startsWith('http') ? '_blank' : undefined}
              rel={
                item.href.startsWith('http') ? 'noopener noreferrer' : undefined
              }
              className="block rounded-2xl border border-border/80 bg-background/60 p-6 hover:border-primary/40 transition-colors"
            >
              <h3 className="font-semibold text-foreground mb-2">{item.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {item.body}
              </p>
            </a>
          ))}
        </div>
        <p className="text-center text-sm text-muted-foreground">
          <a
            href={DOCS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary hover:underline"
          >
            Full documentation
          </a>
          {' · '}
          <a
            href={AVH14_DOCS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary hover:underline"
          >
            Energy meter path
          </a>
          {' · '}
          <a
            href={EDGE_OFFLINE_GATEWAY_DOCS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary hover:underline"
          >
            Offline edge gateway
          </a>
          {' · '}
          <a href="/pricing" className="text-primary hover:underline">
            Pricing &amp; DP/s calculator
          </a>
        </p>
      </div>
    </section>
  );
}

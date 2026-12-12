'use client';

import React, { useEffect, useRef } from 'react';
import Icon from '@/components/ui/AppIcon';
import {
  ARDUINO_SDK_GITHUB_URL,
  DEVICE_CONNECTIVITY_DOCS_URL,
  DOCS_URL,
  EDGE_OFFLINE_GATEWAY_DOCS_URL,
  MOBILE_APP_DOWNLOAD_URL,
  MOBILE_APP_VERSION,
  SDK_INTEGRATIONS_URL,
  SDK_LINUX_SBC_EXAMPLES_URL,
  SDK_STM32_ARDUINO_GUIDE_URL,
} from '@/config/links';

const cards = [
  {
    title: 'ESP32 MQTT quick path',
    description:
      'Flash the SDK, put the device token in secrets.h, and open a live dashboard. Step-by-step on the site and in the docs.',
    href: '/esp32-mqtt',
    cta: 'ESP32 MQTT use case',
    icon: 'CpuChipIcon' as const,
  },
  {
    title: 'Public documentation',
    description:
      'User guides, dashboard widgets, devices, alarms, tenant settings — maintained as a dedicated docs site.',
    href: DOCS_URL,
    cta: 'Open docs.autoconnecto.in',
    icon: 'BookOpenIcon' as const,
  },
  {
    title: 'Autoconnecto Arduino SDK',
    description:
      'ESP32 library for MQTT — telemetry, attributes, RPC, watchdog and reconnect, and batch telemetry. LTE PPP is an ESP32 core 3.x option. Plus gateway and integration scripts.',
    href: ARDUINO_SDK_GITHUB_URL,
    cta: 'Arduino SDK on GitHub',
    icon: 'CodeBracketIcon' as const,
  },
  {
    title: 'STM32 (Arduino core)',
    description:
      'Quick-start guide for STM32 users using Arduino cores: topic contracts, TLS roots, and a template sketch to publish telemetry and receive attributes/RPC.',
    href: SDK_STM32_ARDUINO_GUIDE_URL,
    cta: 'Open STM32 guide',
    icon: 'CommandLineIcon' as const,
  },
  {
    title: 'Linux SBC / gateways',
    description:
      'Installable Python package autoconnecto (pip) for Raspberry Pi and Debian/Ubuntu gateways — MQTT + HTTPS, same contract as ESP32. Examples and systemd unit in the SDK.',
    href: SDK_LINUX_SBC_EXAMPLES_URL,
    cta: 'Open Linux examples',
    icon: 'SignalIcon' as const,
  },
  {
    title: 'Edge offline gateway',
    description:
      'Site-box runtime: local MQTT ingest, disk buffer when the uplink drops, optional forward to Autoconnecto, and simple local thresholds. Download the zip from the docs and run with Node.js.',
    href: EDGE_OFFLINE_GATEWAY_DOCS_URL,
    cta: 'Edge offline guide',
    icon: 'SignalIcon' as const,
  },
  {
    title: 'Industrial integrations',
    description:
      'Gateway scripts for OPC UA and Modbus, plus MQTT bridging. In the app, a gateway can also poll BACnet or take Sparkplug readings. Those protocols stay off until you turn them on.',
    href: SDK_INTEGRATIONS_URL,
    cta: 'Browse integrations',
    icon: 'CodeBracketIcon' as const,
  },
  {
    title: 'Device connectivity',
    description:
      'HTTPS, MQTT on port 8883, MQTT over WebSocket on port 8084, the device WebSocket, gateway child relay, and tenant webhooks. Copy-ready from Check connectivity in the app.',
    href: DEVICE_CONNECTIVITY_DOCS_URL,
    cta: 'Connectivity guide',
    icon: 'SignalIcon' as const,
  },
  {
    title: 'Mobile app (Android APK)',
    description:
      `Monitor live telemetry and manage alarms on the go. Download Android app v${MOBILE_APP_VERSION} — same login and production API as the web app; alarm push when allowed.`,
    href: MOBILE_APP_DOWNLOAD_URL,
    cta: 'Download latest APK',
    icon: 'DevicePhoneMobileIcon' as const,
  },
];

export default function DevelopersSection() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.querySelectorAll<HTMLElement>('.scroll-reveal').forEach((el) => {
              el.classList.remove('hidden-init');
            });
          }
        });
      },
      { rootMargin: '0px 0px -60px 0px', threshold: 0.05 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="developers" ref={sectionRef} className="py-16 relative scroll-mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="scroll-reveal hidden-init flex justify-center mb-6">
          <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-primary">
            <Icon name="CommandLineIcon" size={12} />
            Developers
          </span>
        </div>

        <div className="scroll-reveal hidden-init scroll-reveal-delay-1 text-center mb-12 max-w-2xl mx-auto">
          <h2 className="font-display font-bold text-4xl sm:text-5xl tracking-tight text-foreground mb-4">
            Ship firmware against a{' '}
            <span className="text-gradient-primary">documented platform</span>
          </h2>
          <p className="text-muted-foreground text-lg font-light">
            Public docs for operators, the Autoconnecto Arduino SDK for device firmware, integration webhook samples, and a mobile companion app for field monitoring.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-6">
          {cards.map((card, i) => (
            <a
              key={card.title}
              href={card.href}
              target="_blank"
              rel="noopener noreferrer"
              className={`scroll-reveal hidden-init group relative overflow-hidden rounded-2xl border border-border bg-card p-8 card-glow card-glow-hover transition-all duration-300 flex flex-col gap-4 min-h-[200px] ${
                i === 0
                  ? 'scroll-reveal-delay-2'
                  : i === 1
                    ? 'scroll-reveal-delay-3'
                    : i === 2
                      ? 'scroll-reveal-delay-4'
                      : 'scroll-reveal-delay-5'
              }`}
            >
              <div className="w-11 h-11 rounded-xl bg-primary/15 border border-primary/20 flex items-center justify-center">
                <Icon name={card.icon} size={22} className="text-primary" />
              </div>
              <div>
                <h3 className="font-display font-semibold text-xl text-foreground mb-2 group-hover:text-primary transition-colors">
                  {card.title}
                </h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{card.description}</p>
              </div>
              <span className="mt-auto inline-flex items-center gap-2 text-sm font-semibold text-primary">
                {card.cta}
                <Icon name="ArrowTopRightOnSquareIcon" size={16} />
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

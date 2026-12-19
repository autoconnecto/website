'use client';

import React, { useMemo, useState } from 'react';
import Icon from '@/components/ui/AppIcon';
import {
  FOUNDER_EMAIL,
  SUPPORT_PHONE,
} from '@/config/links';

const WA_BASE = `https://wa.me/${SUPPORT_PHONE.replace(/\D/g, '')}`;

const kits = [
  {
    sku: 'energy-power-quality',
    title: 'Smart Energy & Power Quality Kit',
    price: '₹18,500 + GST',
    tagline: '1-Year All-Inclusive',
    includes: [
      '1× Multispan AVH-14-M1 3-Phase Multifunction Meter',
      '1× USR-DR154 Cellular/RS-485 DTU Gateway',
      '1× DIN-rail SMPS + pre-wired enclosure + terminal block',
      '12 months Autoconnecto Lite',
      'Pre-loaded EnergyFleet pack + AVH-14-M1 preset',
      'Default low-PF / overload alarm rules',
      'QR/token label + 1-page electrician wiring diagram',
    ],
    expansion:
      'Additional meters on the same RS-485 bus at ₹5,500 + GST/meter (covered under Lite up to 50 devices).',
  },
  {
    sku: 'cold-chain-climate',
    title: 'Cold-Chain & Climate Guard Kit',
    price: '₹14,500 + GST',
    tagline: '1-Year All-Inclusive',
    includes: [
      '1× XY-MD02 Industrial Temp & Humidity Sensor',
      '1× USR-DR154 Cellular/RS-485 DTU Gateway',
      '1× DIN-rail SMPS + pre-wired enclosure',
      '12 months Autoconnecto Lite',
      'Pre-loaded ClimateFleet pack + XY-MD02 preset',
      'High-temp drift alerts + scheduled daily CSV report',
    ],
    expansion:
      'Additional sensors on the same RS-485 bus at ₹3,500 + GST/sensor.',
  },
] as const;

type KitSku = (typeof kits)[number]['sku'] | '';

export default function PilotKitsPageContent() {
  const [name, setName] = useState('');
  const [company, setCompany] = useState('');
  const [city, setCity] = useState('');
  const [sku, setSku] = useState<KitSku>('');
  const [contact, setContact] = useState('');
  const [submittedHint, setSubmittedHint] = useState('');

  const kitLabel = useMemo(() => {
    const hit = kits.find((k) => k.sku === sku);
    return hit ? hit.title : 'Not sure — please advise';
  }, [sku]);

  const inquiryBody = useMemo(() => {
    return [
      'Pilot Kit inquiry',
      `Name: ${name || '—'}`,
      `Company: ${company || '—'}`,
      `City: ${city || '—'}`,
      `Kit SKU: ${kitLabel}`,
      `Phone/Email: ${contact || '—'}`,
    ].join('\n');
  }, [name, company, city, kitLabel, contact]);

  const waOrderUrl = `${WA_BASE}?text=${encodeURIComponent(
    `Hello — I want to order a Turnkey Pilot Kit / book a 15-min demo.\n\n${inquiryBody}`
  )}`;

  const mailtoUrl = `mailto:${FOUNDER_EMAIL}?subject=${encodeURIComponent(
    `Pilot Kit inquiry — ${kitLabel}`
  )}&body=${encodeURIComponent(inquiryBody)}`;

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || !contact.trim()) {
      setSubmittedHint('Please add your name and phone or email.');
      return;
    }
    setSubmittedHint('Opening WhatsApp and email so you can send the inquiry…');
    window.open(waOrderUrl, '_blank', 'noopener,noreferrer');
    window.location.href = mailtoUrl;
  }

  return (
    <div className="pt-24 pb-20">
      <section className="max-w-5xl mx-auto px-4 sm:px-6 mb-14 text-center">
        <p className="text-xs sm:text-sm font-semibold tracking-wide text-primary mb-4">
          Turnkey Pilot Kits · Plug-and-play · India shipping
        </p>
        <h1 className="font-display font-bold text-4xl sm:text-5xl tracking-tight text-foreground mb-5">
          Turnkey Pilot Kits
        </h1>
        <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed mb-8">
          Pre-configured, plug-and-play kits with hardware, 12 months Lite, and
          ready dashboards. Commission in about 30 minutes. 30-day 100%
          money-back guarantee.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 mb-8">
          <span className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-4 py-2 text-sm font-semibold text-primary">
            <Icon name="ClockIcon" size={16} />
            30-Minute Commissioning
          </span>
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/40 bg-emerald-500/10 px-4 py-2 text-sm font-semibold text-emerald-300">
            <Icon name="ShieldCheckIcon" size={16} />
            30-Day 100% Money-Back Guarantee
          </span>
        </div>
        <a
          href={waOrderUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-primary text-white font-semibold hover:bg-primary/90 transition"
        >
          Order Pilot Kit / Book 15-Min Demo
          <Icon name="ArrowRightIcon" size={16} />
        </a>
        <p className="mt-3 text-sm text-muted-foreground">
          WhatsApp +91 92121 00555 ·{' '}
          <a href={`mailto:${FOUNDER_EMAIL}`} className="text-primary hover:underline">
            {FOUNDER_EMAIL}
          </a>
        </p>
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 grid md:grid-cols-2 gap-6 mb-16">
        {kits.map((kit) => (
          <article
            key={kit.sku}
            className="rounded-2xl border border-border/70 bg-secondary/30 p-6 sm:p-8 flex flex-col"
          >
            <p className="text-xs font-semibold uppercase tracking-wide text-primary mb-2">
              {kit.tagline}
            </p>
            <h2 className="font-display text-2xl font-bold text-foreground mb-2">
              {kit.title}
            </h2>
            <p className="text-xl font-semibold text-foreground mb-5">{kit.price}</p>
            <ul className="space-y-2.5 text-sm text-muted-foreground mb-5 flex-1">
              {kit.includes.map((line) => (
                <li key={line} className="flex gap-2">
                  <Icon
                    name="CheckCircleIcon"
                    size={16}
                    className="text-primary shrink-0 mt-0.5"
                  />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
            <p className="text-sm text-foreground/80 border-t border-border/50 pt-4">
              <strong className="text-foreground">Expansion:</strong> {kit.expansion}
            </p>
            <button
              type="button"
              onClick={() => setSku(kit.sku)}
              className="mt-5 inline-flex items-center justify-center gap-2 rounded-full border border-border px-4 py-2.5 text-sm font-semibold text-foreground hover:border-primary/40 hover:bg-white/5 transition"
            >
              Select this kit for inquiry
            </button>
          </article>
        ))}
      </section>

      <section
        id="inquiry"
        className="max-w-xl mx-auto px-4 sm:px-6 rounded-2xl border border-border/70 bg-secondary/20 p-6 sm:p-8"
      >
        <h2 className="font-display text-2xl font-bold text-foreground mb-2">
          Order / demo inquiry
        </h2>
        <p className="text-sm text-muted-foreground mb-6">
          Send via WhatsApp and email in one step. We reply from Jaipur on the
          same day during business hours.
        </p>
        <form onSubmit={onSubmit} className="space-y-4">
          <label className="block text-sm">
            <span className="text-muted-foreground mb-1.5 block">Name *</span>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-xl border border-border bg-background px-3 py-2.5 text-foreground"
              autoComplete="name"
              required
            />
          </label>
          <label className="block text-sm">
            <span className="text-muted-foreground mb-1.5 block">Company</span>
            <input
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              className="w-full rounded-xl border border-border bg-background px-3 py-2.5 text-foreground"
              autoComplete="organization"
            />
          </label>
          <label className="block text-sm">
            <span className="text-muted-foreground mb-1.5 block">City</span>
            <input
              value={city}
              onChange={(e) => setCity(e.target.value)}
              className="w-full rounded-xl border border-border bg-background px-3 py-2.5 text-foreground"
              autoComplete="address-level2"
            />
          </label>
          <label className="block text-sm">
            <span className="text-muted-foreground mb-1.5 block">Kit SKU</span>
            <select
              value={sku}
              onChange={(e) => setSku(e.target.value as KitSku)}
              className="w-full rounded-xl border border-border bg-background px-3 py-2.5 text-foreground"
            >
              <option value="">Not sure — please advise</option>
              {kits.map((k) => (
                <option key={k.sku} value={k.sku}>
                  {k.title}
                </option>
              ))}
            </select>
          </label>
          <label className="block text-sm">
            <span className="text-muted-foreground mb-1.5 block">Phone / Email *</span>
            <input
              value={contact}
              onChange={(e) => setContact(e.target.value)}
              className="w-full rounded-xl border border-border bg-background px-3 py-2.5 text-foreground"
              autoComplete="tel"
              required
            />
          </label>
          {submittedHint ? (
            <p className="text-sm text-primary">{submittedHint}</p>
          ) : null}
          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-primary text-white font-semibold hover:bg-primary/90 transition"
            >
              Send inquiry
              <Icon name="ArrowRightIcon" size={16} />
            </button>
            <a
              href={waOrderUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full border border-border font-semibold text-foreground hover:bg-white/5 transition"
            >
              WhatsApp directly
            </a>
          </div>
        </form>
      </section>
    </div>
  );
}

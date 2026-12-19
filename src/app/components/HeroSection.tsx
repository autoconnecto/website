'use client';

import React from 'react';
import Icon from '@/components/ui/AppIcon';
import { APP_LOGIN_URL, DOCS_URL } from '@/config/links';

const trustStrip = [
  'Works with existing panels & meters',
  'Instant phone, Telegram, email & SMS alerts',
  'Plans from ₹999/month (INR)',
  'Hosted in India or on your own servers',
];

export default function HeroSection() {
  return (
    <section className="relative min-h-[90vh] flex items-center pt-20 pb-16 overflow-hidden">
      <div className="absolute inset-0 bg-grid-pattern opacity-30 pointer-events-none" />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 w-full py-16 sm:py-20">
        <div className="text-center">
          <p className="mb-5 text-xs sm:text-sm font-semibold tracking-wide text-primary">
            Built for Indian factories, cold storages &amp; industrial sites · INR
            plans
          </p>

          <h1 className="font-display font-bold text-4xl sm:text-5xl md:text-6xl leading-[1.05] tracking-tight text-foreground mb-6">
            Stop power penalties, diesel theft, and spoilage—before the bill
            arrives.
          </h1>

          <p className="text-base sm:text-lg text-muted-foreground leading-relaxed max-w-2xl mx-auto mb-10">
            Autoconnecto connects to your existing electrical panels, DG sets,
            and cold rooms to give you live visibility and instant phone alerts.
            Catch power-factor drops, unauthorized generator runs, and
            temperature spikes in real time—without replacing your meters or
            writing code.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-3">
            <a
              href="/pilot-kits"
              className="group inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-primary text-white font-semibold hover:bg-primary/90 transition"
            >
              Explore Turnkey Pilot Kits
              <Icon name="ArrowRightIcon" size={16} />
            </a>
            <a
              href={APP_LOGIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-7 py-3 rounded-full border border-border text-foreground font-semibold text-sm hover:bg-white/5 hover:border-primary/30 transition"
            >
              Start 30-Day Free Trial
            </a>
          </div>
          <p className="text-sm text-muted-foreground mb-12">
            <a
              href={DOCS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-primary transition-colors"
            >
              Engineer or system integrator? Read the technical docs →
            </a>
          </p>

          <ul className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-xs sm:text-sm text-muted-foreground max-w-3xl mx-auto">
            {trustStrip.map((item) => (
              <li
                key={item}
                className="inline-flex items-center gap-2 before:content-['·'] before:text-primary/60 first:before:content-none first:before:hidden"
              >
                <span className="text-foreground/90">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

'use client';

import { useState } from 'react';
import { faqSections } from '@/content/faq';
import { DOCS_FAQ_URL } from '@/config/links';
import Icon from '@/components/ui/AppIcon';

export default function FaqPageContent() {
  const [open, setOpen] = useState<string | null>(
    faqSections[0]?.items[0]?.question ?? null
  );

  return (
    <div className="pt-24 pb-20">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        <p className="text-xs font-semibold uppercase tracking-widest text-primary mb-4">
          Autoconnecto
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-semibold text-foreground tracking-tight text-balance">
          FAQ
        </h1>
        <p className="mt-5 text-lg text-muted-foreground leading-relaxed">
          Fifty-plus answers for plant buyers, pricing (DP/s, burst, plans,
          invoices), getting started, connectivity, dashboards and alarms, edge
          and on-prem, data export, and support. No competitor product names.
          The same set lives in docs with deeper links.
        </p>
        <p className="mt-3 text-sm text-muted-foreground">
          <a
            href={DOCS_FAQ_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary hover:underline"
          >
            docs.autoconnecto.in/about/faq →
          </a>
        </p>

        <div className="mt-12 space-y-10">
          {faqSections.map((section) => (
            <section key={section.id} id={section.id} className="scroll-mt-28">
              <h2 className="text-lg font-semibold text-foreground mb-4">
                {section.title}
              </h2>
              <div className="space-y-2">
                {section.items.map((item) => {
                  const isOpen = open === item.question;
                  return (
                    <div
                      key={item.question}
                      className="rounded-2xl border border-border/80 bg-[#0D1829]/40 overflow-hidden"
                    >
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        className="w-full flex items-start justify-between gap-4 px-5 py-4 text-left"
                        onClick={() =>
                          setOpen(isOpen ? null : item.question)
                        }
                      >
                        <span className="text-sm sm:text-base font-medium text-foreground">
                          {item.question}
                        </span>
                        <Icon
                          name={isOpen ? 'ChevronUpIcon' : 'ChevronDownIcon'}
                          size={18}
                          className="text-muted-foreground shrink-0 mt-0.5"
                        />
                      </button>
                      {isOpen ? (
                        <div className="px-5 pb-5">
                          <p className="text-sm text-muted-foreground leading-relaxed">
                            {item.answer}
                          </p>
                          {item.href ? (
                            <a
                              href={item.href}
                              target={
                                item.href.startsWith('http')
                                  ? '_blank'
                                  : undefined
                              }
                              rel={
                                item.href.startsWith('http')
                                  ? 'noopener noreferrer'
                                  : undefined
                              }
                              className="inline-block mt-3 text-sm font-medium text-primary hover:underline"
                            >
                              {item.linkLabel || 'Learn more'} →
                            </a>
                          ) : null}
                        </div>
                      ) : null}
                    </div>
                  );
                })}
              </div>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}

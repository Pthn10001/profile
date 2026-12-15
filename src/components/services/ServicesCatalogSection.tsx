'use client';

import { useState } from 'react';
import { CheckCircle2, Code2, Globe, HelpCircle, MessageSquareText, Wrench } from 'lucide-react';
import type {
  FaqItem,
  ProcessStep,
  ProfileData,
  ServiceIconName,
  ServiceItem,
} from '@/types/portfolio';
import { QuoteContactModal } from '@/components/contact/QuoteContactModal';

interface ServicesCatalogSectionProps {
  services: ServiceItem[];
  processSteps: ProcessStep[];
  faqs: FaqItem[];
  profile: ProfileData;
}

function ServiceIcon({ name }: { name: ServiceIconName }) {
  switch (name) {
    case 'globe':
      return <Globe className="h-5 w-5" aria-hidden="true" />;
    case 'wrench':
      return <Wrench className="h-5 w-5" aria-hidden="true" />;
    case 'code':
    default:
      return <Code2 className="h-5 w-5" aria-hidden="true" />;
  }
}

export function ServicesCatalogSection({
  services,
  processSteps,
  faqs,
  profile,
}: ServicesCatalogSectionProps) {
  const [selectedSubject, setSelectedSubject] = useState<string | null>(null);

  return (
    <div className="space-y-20">
      <section aria-labelledby="services-list-heading" className="space-y-8">
        <h2 id="services-list-heading" className="sr-only">
          Danh sách các nhóm dịch vụ
        </h2>

        <div className="grid gap-6 lg:grid-cols-3">
          {services.map((service) => (
            <article
              key={service.id}
              className="flex flex-col justify-between gap-6 rounded-3xl border border-slate-800 bg-slate-900/75 p-6 transition-all duration-300 hover:border-sky-500/45 sm:p-7"
            >
              <div className="space-y-5">
                <div className="flex items-center justify-between gap-3">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-sky-500/30 bg-sky-500/10 text-sky-400">
                    <ServiceIcon name={service.icon} />
                  </span>
                  <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono text-xs font-medium text-emerald-300">
                    {service.pricingLabel}
                  </span>
                </div>

                <div className="space-y-2">
                  <h3 className="text-xl font-bold text-white">{service.title}</h3>
                  <p className="text-sm leading-relaxed text-slate-400">{service.description}</p>
                </div>

                <div className="space-y-2">
                  <p className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-300">
                    Đầu ra nhận được
                  </p>
                  <ul className="space-y-2 text-sm text-slate-300">
                    {service.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-sky-400"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {service.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-slate-800 bg-slate-950/80 px-2.5 py-1 font-mono text-[11px] text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={() => setSelectedSubject(service.title)}
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-sky-500 px-4 py-3 text-sm font-semibold text-slate-950 transition-colors hover:bg-sky-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300"
              >
                <MessageSquareText className="h-4 w-4" aria-hidden="true" />
                <span>Liên hệ báo giá</span>
              </button>
            </article>
          ))}
        </div>
      </section>

      <section aria-labelledby="process-heading" className="space-y-8">
        <div className="max-w-2xl space-y-2">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-sky-400">
            Quy trình làm việc
          </p>
          <h2 id="process-heading" className="text-2xl font-bold text-white sm:text-3xl">
            4 bước rõ ràng từ ý tưởng đến bàn giao
          </h2>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {processSteps.map((item) => (
            <div
              key={item.step}
              className="space-y-3 rounded-2xl border border-slate-800 bg-slate-900/60 p-5"
            >
              <span className="inline-flex rounded-lg border border-sky-500/30 bg-sky-500/10 px-2.5 py-1 font-mono text-xs font-bold text-sky-300">
                Bước {item.step}
              </span>
              <h3 className="text-base font-semibold text-white">{item.title}</h3>
              <p className="text-sm leading-relaxed text-slate-400">{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section aria-labelledby="faq-heading" className="space-y-6">
        <div className="max-w-2xl space-y-2">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-sky-400">
            Câu hỏi thường gặp
          </p>
          <h2 id="faq-heading" className="text-2xl font-bold text-white sm:text-3xl">
            Giải đáp nhanh trước khi đặt dịch vụ
          </h2>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {faqs.map((faq) => (
            <div
              key={faq.question}
              className="space-y-2 rounded-2xl border border-slate-800 bg-slate-900/60 p-5"
            >
              <h3 className="flex items-start gap-2 text-base font-semibold text-white">
                <HelpCircle
                  className="mt-0.5 h-4 w-4 shrink-0 text-sky-400"
                  aria-hidden="true"
                />
                <span>{faq.question}</span>
              </h3>
              <p className="text-sm leading-relaxed text-slate-400">{faq.answer}</p>
            </div>
          ))}
        </div>
      </section>

      <QuoteContactModal
        subjectTitle={selectedSubject}
        profile={profile}
        onClose={() => setSelectedSubject(null)}
      />
    </div>
  );
}

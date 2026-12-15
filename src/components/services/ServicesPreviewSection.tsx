import Link from 'next/link';
import { ArrowRight, Code2, Globe, Wrench } from 'lucide-react';
import type { ServiceIconName, ServiceItem } from '@/types/portfolio';

interface ServicesPreviewSectionProps {
  services: ServiceItem[];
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

export function ServicesPreviewSection({ services }: ServicesPreviewSectionProps) {
  const featuredServices = services.filter((item) => item.featured);

  return (
    <section className="border-b border-slate-800/70 py-16 sm:py-24">
      <div className="mx-auto max-w-6xl space-y-10 px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl space-y-3">
            <p className="font-mono text-xs font-semibold uppercase tracking-widest text-sky-400">
              Dịch vụ nhận làm
            </p>
            <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Giải pháp Web, Tool hỗ trợ & Code thuê
            </h2>
            <p className="text-base text-slate-400">
              Triển khai gọn gàng theo đúng yêu cầu thực tế, báo giá linh hoạt qua Zalo, Facebook,
              SĐT hoặc Email.
            </p>
          </div>

          <Link
            href="/dich-vu"
            className="inline-flex w-fit items-center gap-2 rounded-xl border border-sky-500/40 bg-sky-500/10 px-4 py-2.5 text-sm font-semibold text-sky-300 transition-colors hover:bg-sky-500/20"
          >
            <span>Xem chi tiết dịch vụ</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {featuredServices.map((service) => (
            <article
              key={service.id}
              className="flex flex-col justify-between gap-5 rounded-2xl border border-slate-800 bg-slate-900/70 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-sky-500/40"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-sky-500/30 bg-sky-500/10 text-sky-400">
                    <ServiceIcon name={service.icon} />
                  </span>
                  <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 font-mono text-[11px] font-medium text-emerald-300">
                    {service.pricingLabel}
                  </span>
                </div>

                <div className="space-y-2">
                  <h3 className="text-lg font-semibold text-white">{service.title}</h3>
                  <p className="text-sm leading-relaxed text-slate-400">{service.subtitle}</p>
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {service.techStack.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-slate-800 bg-slate-950/70 px-2.5 py-1 font-mono text-[11px] text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <Link
                href="/dich-vu"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-sky-400 transition-colors hover:text-sky-300"
              >
                <span>Tìm hiểu & Hỏi báo giá</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

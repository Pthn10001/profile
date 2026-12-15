import type { Metadata } from 'next';
import { profileData } from '@/data/profile';
import { serviceFaqs, servicesData, workProcessSteps } from '@/data/services';
import { ServicesCatalogSection } from '@/components/services/ServicesCatalogSection';

export const metadata: Metadata = {
  title: 'Dịch vụ Thiết kế Web, Tool Hỗ trợ & Code thuê',
  description:
    'Nhận thiết kế website cá nhân/Landing Page, phát triển tool hỗ trợ tự động hóa và dịch vụ code thuê theo yêu cầu. Liên hệ báo giá qua Zalo, Facebook, SĐT hoặc Email.',
};

export default function ServicesPage() {
  return (
    <div className="mx-auto max-w-6xl space-y-12 px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <header className="max-w-3xl space-y-4">
        <p className="font-mono text-xs font-semibold uppercase tracking-widest text-sky-400">
          Dịch vụ & Giải pháp kỹ thuật
        </p>
        <h1 className="text-3xl font-bold tracking-tight text-white sm:text-5xl">
          Thiết kế Web cá nhân, Tool hỗ trợ & Code thuê theo yêu cầu
        </h1>
        <p className="text-base leading-relaxed text-slate-400 sm:text-lg">
          Mỗi dự án đều được tư vấn giải pháp rõ ràng trước khi triển khai. Toàn bộ gói dịch vụ áp
          dụng <strong>Liên hệ báo giá</strong> linh hoạt theo phạm vi thực tế qua Zalo, Facebook,
          Số điện thoại hoặc Email.
        </p>
      </header>

      <ServicesCatalogSection
        services={servicesData}
        processSteps={workProcessSteps}
        faqs={serviceFaqs}
        profile={profileData}
      />
    </div>
  );
}

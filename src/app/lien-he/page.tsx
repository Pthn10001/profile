import type { Metadata } from 'next';
import { profileData } from '@/data/profile';
import { ContactChannelsGrid } from '@/components/contact/ContactChannelsGrid';

export const metadata: Metadata = {
  title: 'Liên hệ & Báo giá trực tiếp',
  description:
    'Liên hệ trực tiếp với Phan Thị Hồng Nhiên qua Zalo (0783 872 425), Facebook, Số điện thoại hoặc Email để trao đổi dịch vụ và hợp tác.',
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-6xl space-y-10 px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <header className="max-w-3xl space-y-4">
        <p className="font-mono text-xs font-semibold uppercase tracking-widest text-sky-400">
          Kết nối trực tiếp 4 kênh
        </p>
        <h1 className="text-3xl font-bold tracking-tight text-white sm:text-5xl">
          Liên hệ & Nhận báo giá nhanh
        </h1>
        <p className="text-base leading-relaxed text-slate-400 sm:text-lg">
          Dù bạn muốn trao đổi về cơ hội tuyển dụng hay cần báo giá thiết kế web, tool hỗ trợ và
          code thuê, hãy chọn kênh thuận tiện nhất bên dưới.
        </p>
      </header>

      <ContactChannelsGrid profile={profileData} />
    </div>
  );
}

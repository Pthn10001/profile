import type { Metadata } from 'next';
import { profileData } from '@/data/profile';
import { ContactChannelsGrid } from '@/components/contact/ContactChannelsGrid';

export const metadata: Metadata = {
  title: 'Liên hệ trực tiếp',
  description:
    'Liên hệ trực tiếp với Phan Thị Hồng Nhiên qua Zalo (0783 872 425), Facebook, Số điện thoại hoặc Email để trao đổi cơ hội hợp tác.',
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-6xl space-y-10 px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <header className="max-w-3xl space-y-3">
        <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#B65C87]">
          Kết nối trực tiếp 4 kênh
        </p>
        <h1 className="font-display text-3xl font-extrabold tracking-tight text-[#6B3E54] sm:text-5xl">
          Liên hệ với mình
        </h1>
        <p className="text-base leading-relaxed text-[#7E5B6E] sm:text-lg">
          Nếu bạn muốn trao đổi về cơ hội thực tập, việc làm hoặc dự án công nghệ thú vị, hãy chọn
          kênh thuận tiện nhất bên dưới nhé.
        </p>
      </header>

      <ContactChannelsGrid profile={profileData} />
    </div>
  );
}

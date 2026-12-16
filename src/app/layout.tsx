import type { Metadata } from 'next';
import { JetBrains_Mono, Nunito, Quicksand } from 'next/font/google';
import { profileData } from '@/data/profile';
import { Navbar } from '@/components/Navbar';
import { ContactFooter } from '@/components/ContactFooter';
import './globals.css';

const nunito = Nunito({
  subsets: ['latin', 'vietnamese'],
  variable: '--font-nunito',
  display: 'swap',
});

const quicksand = Quicksand({
  subsets: ['latin', 'vietnamese'],
  variable: '--font-quicksand',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin', 'vietnamese'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

export const metadata: Metadata = {
  title: {
    default: `${profileData.fullName} — Profile & Dịch vụ Lập trình`,
    template: `%s | ${profileData.fullName}`,
  },
  description: profileData.tagline,
  openGraph: {
    title: `${profileData.fullName} — Profile & Dịch vụ Lập trình`,
    description: profileData.tagline,
    type: 'website',
    locale: 'vi_VN',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="vi"
      className={`${nunito.variable} ${quicksand.variable} ${jetbrainsMono.variable}`}
    >
      <body className="min-h-screen bg-[#FFF7FA] font-sans text-[#5D2A42] antialiased selection:bg-[#F8C8DC]/60 selection:text-[#5D2A42]">
        <div className="flex min-h-screen flex-col">
          <Navbar brandLabel={profileData.brandLabel} />
          <main className="flex-1">{children}</main>
          <ContactFooter profile={profileData} />
        </div>
      </body>
    </html>
  );
}

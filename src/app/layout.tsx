import type { Metadata } from 'next';
import { Inter, JetBrains_Mono } from 'next/font/google';
import { profileData } from '@/data/profile';
import { Navbar } from '@/components/Navbar';
import { ContactFooter } from '@/components/ContactFooter';
import './globals.css';

const inter = Inter({
  subsets: ['latin', 'vietnamese'],
  variable: '--font-inter',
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
    <html lang="vi" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="min-h-screen bg-[#0B1120] font-sans text-slate-100 antialiased selection:bg-sky-500/30 selection:text-sky-200">
        <div className="flex min-h-screen flex-col">
          <Navbar brandLabel={profileData.brandLabel} />
          <main className="flex-1">{children}</main>
          <ContactFooter profile={profileData} />
        </div>
      </body>
    </html>
  );
}

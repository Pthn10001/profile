'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Heart, Menu, X } from 'lucide-react';

interface NavLinkItem {
  href: string;
  label: string;
}

const NAV_LINKS: readonly NavLinkItem[] = [
  { href: '/', label: 'Trang chủ' },
  { href: '/du-an', label: 'Dự án' },
  { href: '/lien-he', label: 'Liên hệ' },
];

interface NavbarProps {
  brandLabel: string;
}

export function Navbar({ brandLabel }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  const handleCloseMenu = () => setMobileMenuOpen(false);

  const isRouteActive = (href: string) => {
    if (href === '/') {
      return pathname === '/';
    }
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className="sticky top-0 z-40 px-3 pt-4 sm:px-6 lg:px-8">
      <div className="mx-auto flex h-[68px] max-w-6xl items-center justify-between rounded-[22px] border border-[#F1DCE5] bg-white/80 px-5 shadow-[0_8px_28px_rgba(197,123,158,0.1)] backdrop-blur-md">
        <Link
          href="/"
          onClick={handleCloseMenu}
          className="font-display inline-flex items-center gap-2 text-base font-extrabold tracking-tight text-[#58364A] transition-colors hover:text-[#B65C87] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#CF7CA4]"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#FCE7EF] text-[#B65C87]">
            <Heart className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
          <span>
            {brandLabel}
            <span className="ml-0.5 text-[#D984AB]">.</span>
          </span>
        </Link>

        <nav aria-label="Điều hướng chính" className="hidden items-center gap-2 md:flex">
          {NAV_LINKS.map((item) => {
            const active = isRouteActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? 'page' : undefined}
                className={`rounded-xl px-4 py-2 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#CF7CA4] ${
                  active
                    ? 'bg-[#FCE7EF]/80 text-[#B65C87]'
                    : 'text-[#896D7E] hover:bg-[#FFF3F8] hover:text-[#58364A]'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden md:block">
          <Link
            href="/lien-he"
            className="inline-flex items-center gap-1.5 rounded-2xl border border-[#F0D7E2] bg-[#FCE7EF]/85 px-4 py-2 text-sm font-bold text-[#6B3E54] transition-colors hover:bg-[#F8D5E4]"
          >
            <span>Cùng làm việc</span>
            <Heart className="h-3.5 w-3.5 text-[#B65C87]" aria-hidden="true" />
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileMenuOpen ? 'Đóng menu điều hướng' : 'Mở menu điều hướng'}
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#F0D7E2] bg-white text-[#58364A] transition-colors hover:bg-[#FCE7EF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#CF7CA4] md:hidden"
        >
          {mobileMenuOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {mobileMenuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Điều hướng di động"
          className="mx-auto mt-2 max-w-6xl rounded-2xl border border-[#F0D7E2] bg-white/95 p-3 shadow-lg backdrop-blur-md md:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => {
              const active = isRouteActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={handleCloseMenu}
                  aria-current={active ? 'page' : undefined}
                  className={`rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors ${
                    active
                      ? 'bg-[#FCE7EF] text-[#B65C87]'
                      : 'text-[#6B3E54] hover:bg-[#FFF3F8]'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}

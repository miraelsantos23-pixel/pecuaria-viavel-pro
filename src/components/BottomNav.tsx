'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

const navItems = [
  { href: '/', icon: 'dashboard', label: 'Dashboard' },
  { href: '/cadastro', icon: 'add_circle', label: 'Cadastro' },
  { href: '/custos', icon: 'payments', label: 'Custos' },
  { href: '/dados', icon: 'leaderboard', label: 'Dados' },
];

export default function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 left-0 w-full flex justify-around items-center px-4 pb-6 pt-3 bg-[#1b4332]/80 backdrop-blur-xl z-50 rounded-t-[1.5rem] shadow-[0_-4px_24px_rgba(25,28,29,0.06)]">
      {navItems.map((item) => {
        const isActive = pathname === item.href;
        return (
          <Link
            key={item.href}
            href={item.href}
            className={`flex flex-col items-center justify-center px-5 py-1.5 rounded-2xl transition-all active:scale-90 duration-150 ${
              isActive
                ? 'bg-[#c1ecd4] text-[#012d1d]'
                : 'text-[#ffffff]/70 hover:bg-[#ffffff]/10'
            }`}
          >
            <span className="material-symbols-outlined" style={{ fontVariationSettings: isActive ? "'FILL' 1" : "'FILL' 0" }}>
              {item.icon}
            </span>
            <span className="font-['Inter'] font-medium text-[10px] uppercase tracking-wider mt-1">
              {item.label}
            </span>
          </Link>
        );
      })}
    </nav>
  );
}

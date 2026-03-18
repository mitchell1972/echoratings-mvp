'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const navItems = [
  { href: '/', label: 'Dashboard', icon: '📊' },
  { href: '/reviews', label: 'Reviews', icon: '💬' },
  { href: '/automation', label: 'Automation', icon: '⚡' },
  { href: '/analytics', label: 'Analytics', icon: '📈' },
  { href: '/onboarding', label: 'Onboarding', icon: '🚀' },
  { href: '/settings', label: 'Settings', icon: '⚙️' },
];

export default function Sidebar() {
  const pathname = usePathname();
  const bp = '/echoratings-mvp';

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex flex-col w-64 bg-slate-900 text-white min-h-screen fixed left-0 top-0">
        <div className="p-6 border-b border-slate-700">
          <h1 className="text-xl font-bold">
            <span className="text-emerald-400">Echo</span>Ratings
          </h1>
          <p className="text-xs text-slate-400 mt-1">AI-Powered Review Management</p>
        </div>
        <nav className="flex-1 p-4 space-y-1">
          {navItems.map(item => {
            const active = pathname === `${bp}${item.href}` || pathname === item.href ||
              (item.href !== '/' && (pathname?.startsWith(`${bp}${item.href}`) || pathname?.startsWith(item.href)));
            return (
              <Link key={item.href} href={item.href}
                className={`flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm transition-all ${active ? 'bg-emerald-600/20 text-emerald-400 font-semibold' : 'text-slate-400 hover:text-white hover:bg-slate-800'}`}>
                <span>{item.icon}</span>
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>
        <div className="p-4 border-t border-slate-700">
          <div className="flex items-center gap-3 px-2">
            <div className="w-8 h-8 rounded-full bg-emerald-600 flex items-center justify-center text-sm">S</div>
            <div>
              <p className="text-sm font-medium">Sunrise Dental</p>
              <p className="text-xs text-slate-400">Growth Plan</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Mobile Bottom Nav */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-slate-900 border-t border-slate-700 z-50">
        <div className="flex items-center justify-around py-2">
          {navItems.slice(0, 5).map(item => {
            const active = pathname === `${bp}${item.href}` || pathname === item.href ||
              (item.href !== '/' && (pathname?.startsWith(`${bp}${item.href}`) || pathname?.startsWith(item.href)));
            return (
              <Link key={item.href} href={item.href}
                className={`flex flex-col items-center gap-0.5 px-2 py-1 ${active ? 'text-emerald-400' : 'text-slate-500'}`}>
                <span className="text-lg">{item.icon}</span>
                <span className="text-[9px]">{item.label}</span>
              </Link>
            );
          })}
        </div>
      </nav>
    </>
  );
}

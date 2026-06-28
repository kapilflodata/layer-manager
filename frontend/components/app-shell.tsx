'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';

const links = [
  { href: '/', label: 'Home' },
  { href: '/login', label: 'Sign in' },
  { href: '/register', label: 'Register' },
  { href: '/projects', label: 'Projects' },
  { href: '/layers', label: 'Layers' },
  { href: '/map', label: 'Map' },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const [token, setToken] = useState<string | null>(null);

  useEffect(() => {
    setToken(typeof window !== 'undefined' ? window.localStorage.getItem('layer_token') : null);
  }, []);

  function logout() {
    window.localStorage.removeItem('layer_token');
    setToken(null);
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <header className="border-b border-slate-800/70 bg-slate-950/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-6 py-4">
          <Link href="/" className="text-lg font-semibold tracking-wide text-cyan-400">
            Layer GIS
          </Link>
          <nav className="flex flex-wrap items-center gap-3 text-sm text-slate-300">
            {links.map((link) => (
              <Link key={link.href} href={link.href} className="rounded-full px-3 py-2 transition hover:bg-slate-900 hover:text-cyan-300">
                {link.label}
              </Link>
            ))}
            {token ? (
              <button type="button" onClick={logout} className="rounded-full bg-slate-900 px-3 py-2 text-slate-200 transition hover:bg-slate-800">
                Logout
              </button>
            ) : null}
          </nav>
        </div>
      </header>
      {children}
    </div>
  );
}

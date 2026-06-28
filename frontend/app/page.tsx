import Link from 'next/link';
import { Layers, Map, ShieldCheck, Sparkles, Table2 } from 'lucide-react';

import { AppShell } from '@/components/app-shell';

const cards = [
  { title: 'Layer Explorer', icon: Layers, description: 'Manage dynamic schemas, styles, and permissions across projects.' },
  { title: 'Map Workspace', icon: Map, description: 'Render layers with Leaflet, MapLibre, or Mapbox adapters.' },
  { title: 'AI Analysis', icon: Sparkles, description: 'Run boundary validation, classification, and spatial search workflows.' },
  { title: 'Attribute Table', icon: Table2, description: 'Browse, filter, export, and edit millions of features with virtualization.' },
];

export default function HomePage() {
  return (
    <AppShell>
      <main className="mx-auto flex max-w-7xl flex-col gap-8 px-6 py-20 lg:px-8">
        <div className="flex items-center gap-3 text-sm font-medium uppercase tracking-[0.35em] text-cyan-400">
          <ShieldCheck size={18} />
          Enterprise AI GIS Platform
        </div>
        <div className="grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
          <div className="space-y-6">
            <h1 className="text-4xl font-semibold leading-tight sm:text-6xl">
              A secure, cloud-ready GIS platform for modern land and asset operations.
            </h1>
            <p className="max-w-2xl text-lg text-slate-400">
              Build organizations, projects, layers, and features with RBAC, dynamic schemas, AI-assisted analysis, and multi-engine map rendering.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link className="rounded-full bg-cyan-500 px-5 py-3 font-medium text-slate-950 transition hover:bg-cyan-400" href="/register">
                Create account
              </Link>
              <Link className="rounded-full border border-slate-700 px-5 py-3 font-medium text-slate-200 transition hover:border-cyan-400" href="/projects">
                Manage projects
              </Link>
            </div>
          </div>
          <div className="rounded-3xl border border-slate-800 bg-slate-900/70 p-6 shadow-2xl shadow-cyan-950/20">
            <div className="mb-4 flex items-center gap-2 text-cyan-400">
              <ShieldCheck size={18} />
              <span className="text-sm font-medium uppercase tracking-[0.3em]">Quick actions</span>
            </div>
            <div className="grid gap-3 text-sm text-slate-300">
              <Link className="rounded-2xl border border-slate-800 bg-slate-950/70 p-4 transition hover:border-cyan-400" href="/login">
                Sign in to the backend-connected workspace
              </Link>
              <Link className="rounded-2xl border border-slate-800 bg-slate-950/70 p-4 transition hover:border-cyan-400" href="/projects">
                Create GIS projects and link them to organizations
              </Link>
              <Link className="rounded-2xl border border-slate-800 bg-slate-950/70 p-4 transition hover:border-cyan-400" href="/layers">
                Upload GeoJSON data and register new layers
              </Link>
            </div>
          </div>
        </div>
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {cards.map((card) => {
            const Icon = card.icon;
            return (
              <div key={card.title} className="rounded-2xl border border-slate-800 bg-slate-900/80 p-5">
                <Icon className="mb-3 text-cyan-400" size={20} />
                <h2 className="mb-2 font-semibold text-slate-100">{card.title}</h2>
                <p className="text-sm text-slate-400">{card.description}</p>
              </div>
            );
          })}
        </div>
      </main>
    </AppShell>
  );
}

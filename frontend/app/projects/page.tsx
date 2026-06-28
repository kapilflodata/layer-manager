'use client';

import { FormEvent, useEffect, useState } from 'react';

import { AppShell } from '@/components/app-shell';
import { api } from '@/lib/api';

type Project = {
  id: number;
  name: string;
  organization_id: number;
};

export default function ProjectsPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [name, setName] = useState('');
  const [organizationId, setOrganizationId] = useState('1');
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState('');

  async function loadProjects() {
    try {
      const data = await api<Project[]>('/api/v1/projects');
      setProjects(data);
    } catch (error) {
      setStatus(error instanceof Error ? error.message : 'Unable to load projects');
    }
  }

  useEffect(() => {
    loadProjects();
  }, []);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setStatus('');

    try {
      const result = await api<Project>('/api/v1/projects', {
        method: 'POST',
        body: JSON.stringify({ name, organization_id: Number(organizationId) }),
      });

      setProjects((current) => [result, ...current]);
      setName('');
      setOrganizationId('1');
      setStatus(`Project created: ${result.name}`);
    } catch (error) {
      setStatus(error instanceof Error ? error.message : 'Unable to create project');
    } finally {
      setLoading(false);
    }
  }

  return (
    <AppShell>
      <div className="mx-auto max-w-6xl px-6 py-16">
        <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="mb-3 text-sm font-medium uppercase tracking-[0.3em] text-cyan-400">Projects</p>
            <h1 className="text-3xl font-semibold text-slate-100">Create and manage GIS projects</h1>
          </div>
          <a className="inline-flex rounded-full border border-slate-700 px-5 py-3 text-sm text-slate-200 transition hover:border-cyan-400" href="/layers">
            Go to layers
          </a>
        </div>

        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <form onSubmit={onSubmit} className="rounded-3xl border border-slate-800 bg-slate-900/80 p-6 shadow-2xl shadow-cyan-950/20">
            <h2 className="text-xl font-semibold text-slate-100">Create a new project</h2>
            <div className="mt-6 space-y-5">
              <div>
                <label className="mb-2 block text-sm text-slate-300" htmlFor="name">
                  Project name
                </label>
                <input
                  id="name"
                  required
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  className="w-full rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3 text-slate-100 outline-none"
                  placeholder="North field survey"
                />
              </div>
              <div>
                <label className="mb-2 block text-sm text-slate-300" htmlFor="organizationId">
                  Organization ID
                </label>
                <input
                  id="organizationId"
                  type="number"
                  required
                  value={organizationId}
                  onChange={(event) => setOrganizationId(event.target.value)}
                  className="w-full rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3 text-slate-100 outline-none"
                />
              </div>
              {status ? <p className="rounded-2xl border border-cyan-700/30 bg-cyan-950/40 px-4 py-3 text-sm text-cyan-200">{status}</p> : null}
              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-full bg-cyan-500 px-5 py-3 font-medium text-slate-950 transition hover:bg-cyan-400 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? 'Creating...' : 'Create project'}
              </button>
            </div>
          </form>

          <div className="space-y-4">
            {projects.length === 0 ? (
              <div className="rounded-3xl border border-slate-800 bg-slate-900/80 p-6 text-sm text-slate-400">
                No projects yet. Create one from the form.
              </div>
            ) : (
              projects.map((project) => (
                <div key={project.id} className="rounded-3xl border border-slate-800 bg-slate-900/80 p-6">
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <h3 className="text-lg font-semibold text-slate-100">{project.name}</h3>
                      <p className="mt-1 text-sm text-slate-400">Org ID: {project.organization_id}</p>
                    </div>
                    <span className="rounded-full border border-cyan-700/40 bg-cyan-950/40 px-3 py-1 text-sm text-cyan-200">
                      #{project.id}
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </AppShell>
  );
}

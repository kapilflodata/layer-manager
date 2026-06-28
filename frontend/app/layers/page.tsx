'use client';

import { ChangeEvent, FormEvent, useEffect, useMemo, useState } from 'react';

import { AppShell } from '@/components/app-shell';
import { api } from '@/lib/api';

type Layer = {
  id: number;
  name: string;
  project_id: number;
  editable: boolean;
};

export default function LayersPage() {
  const [layers, setLayers] = useState<Layer[]>([]);
  const [name, setName] = useState('');
  const [projectId, setProjectId] = useState('1');
  const [geometryType, setGeometryType] = useState('Polygon');
  const [layerType, setLayerType] = useState('Custom Layers');
  const [editable, setEditable] = useState(true);
  const [fileName, setFileName] = useState('');
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState('');

  async function loadLayers() {
    try {
      const data = await api<Layer[]>('/api/v1/layers');
      setLayers(data);
    } catch (error) {
      setStatus(error instanceof Error ? error.message : 'Unable to load layers');
    }
  }

  useEffect(() => {
    loadLayers();
  }, []);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setStatus('');

    try {
      const result = await api<Layer>('/api/v1/layers', {
        method: 'POST',
        body: JSON.stringify({
          project_id: Number(projectId),
          name,
          geometry_type: geometryType,
          layer_type: layerType,
          editable,
        }),
      });

      setLayers((current) => [result, ...current]);
      setName('');
      setProjectId('1');
      setGeometryType('Polygon');
      setLayerType('Custom Layers');
      setEditable(true);
      setStatus(`Layer created: ${result.name}`);
    } catch (error) {
      setStatus(error instanceof Error ? error.message : 'Unable to create layer');
    } finally {
      setLoading(false);
    }
  }

  async function onFileChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) {
      return;
    }

    setFileName(file.name);

    const text = await file.text();
    try {
      const parsed = JSON.parse(text);
      const geometry = parsed?.features?.[0]?.geometry?.type;
      if (geometry) {
        const mapped = geometry === 'Point' ? 'Point' : geometry === 'LineString' ? 'LineString' : 'Polygon';
        setGeometryType(mapped);
      }
    } catch {
      // Ignore invalid JSON uploads and keep the default geometry.
    }
  }

  const fileHint = useMemo(() => {
    if (!fileName) {
      return 'Optional: upload a GeoJSON file to infer the geometry type.';
    }

    return `Loaded ${fileName} — geometry will default to ${geometryType}.`;
  }, [fileName, geometryType]);

  return (
    <AppShell>
      <div className="mx-auto max-w-6xl px-6 py-16">
        <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="mb-3 text-sm font-medium uppercase tracking-[0.3em] text-cyan-400">Layers</p>
            <h1 className="text-3xl font-semibold text-slate-100">Upload and register layers</h1>
          </div>
          <a className="inline-flex rounded-full border border-slate-700 px-5 py-3 text-sm text-slate-200 transition hover:border-cyan-400" href="/projects">
            Back to projects
          </a>
        </div>

        <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
          <form onSubmit={onSubmit} className="rounded-3xl border border-slate-800 bg-slate-900/80 p-6 shadow-2xl shadow-cyan-950/20">
            <h2 className="text-xl font-semibold text-slate-100">Create a new layer</h2>
            <div className="mt-6 space-y-5">
              <div>
                <label className="mb-2 block text-sm text-slate-300" htmlFor="layerName">
                  Layer name
                </label>
                <input
                  id="layerName"
                  required
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  className="w-full rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3 text-slate-100 outline-none"
                  placeholder="Road assets"
                />
              </div>
              <div>
                <label className="mb-2 block text-sm text-slate-300" htmlFor="projectId">
                  Project ID
                </label>
                <input
                  id="projectId"
                  type="number"
                  required
                  value={projectId}
                  onChange={(event) => setProjectId(event.target.value)}
                  className="w-full rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3 text-slate-100 outline-none"
                />
              </div>
              <div>
                <label className="mb-2 block text-sm text-slate-300" htmlFor="geometryType">
                  Geometry type
                </label>
                <select
                  id="geometryType"
                  value={geometryType}
                  onChange={(event) => setGeometryType(event.target.value)}
                  className="w-full rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3 text-slate-100 outline-none"
                >
                  <option value="Point">Point</option>
                  <option value="LineString">LineString</option>
                  <option value="Polygon">Polygon</option>
                </select>
              </div>
              <div>
                <label className="mb-2 block text-sm text-slate-300" htmlFor="layerType">
                  Layer type
                </label>
                <input
                  id="layerType"
                  value={layerType}
                  onChange={(event) => setLayerType(event.target.value)}
                  className="w-full rounded-2xl border border-slate-700 bg-slate-950 px-4 py-3 text-slate-100 outline-none"
                />
              </div>
              <div className="rounded-2xl border border-slate-800 bg-slate-950/70 p-4">
                <label className="mb-2 block text-sm text-slate-300" htmlFor="datasetFile">
                  Upload GeoJSON file
                </label>
                <input id="datasetFile" type="file" accept=".geojson,.json" onChange={onFileChange} className="w-full text-sm text-slate-400" />
                <p className="mt-2 text-sm text-slate-400">{fileHint}</p>
              </div>
              <label className="flex items-center gap-3 rounded-2xl border border-slate-800 bg-slate-950/70 px-4 py-3 text-sm text-slate-300">
                <input type="checkbox" checked={editable} onChange={(event) => setEditable(event.target.checked)} />
                Editable layer
              </label>
              {status ? <p className="rounded-2xl border border-cyan-700/30 bg-cyan-950/40 px-4 py-3 text-sm text-cyan-200">{status}</p> : null}
              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-full bg-cyan-500 px-5 py-3 font-medium text-slate-950 transition hover:bg-cyan-400 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? 'Creating...' : 'Create layer'}
              </button>
            </div>
          </form>

          <div className="space-y-4">
            {layers.length === 0 ? (
              <div className="rounded-3xl border border-slate-800 bg-slate-900/80 p-6 text-sm text-slate-400">
                No layers yet. Register one from the form.
              </div>
            ) : (
              layers.map((layer) => (
                <div key={layer.id} className="rounded-3xl border border-slate-800 bg-slate-900/80 p-6">
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <h3 className="text-lg font-semibold text-slate-100">{layer.name}</h3>
                      <p className="mt-1 text-sm text-slate-400">Project ID: {layer.project_id}</p>
                    </div>
                    <span className="rounded-full border border-cyan-700/40 bg-cyan-950/40 px-3 py-1 text-sm text-cyan-200">
                      {layer.editable ? 'Editable' : 'Read-only'}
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

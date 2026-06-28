'use client';

import { ChangeEvent, useEffect, useMemo, useState } from 'react';
import { CircleMarker, GeoJSON, LayersControl, LayerGroup, MapContainer, TileLayer } from 'react-leaflet';
import type { LatLngExpression } from 'leaflet';

import { AppShell } from '@/components/app-shell';

type LayerStyle = {
  color: string;
  fillColor: string;
  weight: number;
  opacity: number;
  fillOpacity: number;
  radius: number;
};

type LayerItem = {
  id: string;
  name: string;
  groupId: string;
  geojson: Record<string, unknown>;
  style: LayerStyle;
};

type LayerGroupItem = {
  id: string;
  name: string;
};

const defaultStyle: LayerStyle = {
  color: '#38bdf8',
  fillColor: '#38bdf8',
  weight: 2,
  opacity: 0.9,
  fillOpacity: 0.25,
  radius: 8,
};

const initialGroups: LayerGroupItem[] = [{ id: 'group-admin', name: 'Administrative' }];

const initialLayers: LayerItem[] = [];

function buildSampleGeoJSON() {
  return {
    type: 'FeatureCollection',
    features: [
      {
        type: 'Feature',
        properties: { name: 'Sample area' },
        geometry: {
          type: 'Polygon',
          coordinates: [
            [
              [77.0, 28.5],
              [77.1, 28.5],
              [77.1, 28.6],
              [77.0, 28.6],
              [77.0, 28.5],
            ],
          ],
        },
      },
    ],
  };
}

export function MapEditor() {
  const [groups, setGroups] = useState<LayerGroupItem[]>(initialGroups);
  const [layers, setLayers] = useState<LayerItem[]>(initialLayers);
  const [groupName, setGroupName] = useState('');
  const [layerName, setLayerName] = useState('');
  const [selectedGroupId, setSelectedGroupId] = useState(initialGroups[0]?.id ?? '');
  const [selectedLayerId, setSelectedLayerId] = useState<string | null>(null);
  const [geojsonText, setGeojsonText] = useState(JSON.stringify(buildSampleGeoJSON(), null, 2));
  const [status, setStatus] = useState('Load or paste GeoJSON to visualize it.');

  useEffect(() => {
    if (typeof window === 'undefined') return;

    const saved = window.localStorage.getItem('layer-map-state');
    if (!saved) return;

    try {
      const parsed = JSON.parse(saved) as { groups?: LayerGroupItem[]; layers?: LayerItem[] };
      if (parsed.groups?.length) setGroups(parsed.groups);
      if (parsed.layers?.length) {
        setLayers(parsed.layers);
        setSelectedGroupId(parsed.layers[0]?.groupId ?? parsed.groups?.[0]?.id ?? '');
        setSelectedLayerId(parsed.layers[0]?.id ?? null);
      }
    } catch {
      // ignore invalid storage data
    }
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    window.localStorage.setItem('layer-map-state', JSON.stringify({ groups, layers }));
  }, [groups, layers]);

  const selectedLayer = useMemo(() => layers.find((layer) => layer.id === selectedLayerId) ?? null, [layers, selectedLayerId]);

  function addGroup() {
    const name = groupName.trim();
    if (!name) return;

    const nextGroup: LayerGroupItem = { id: `group-${Date.now()}`, name };
    setGroups((current) => [...current, nextGroup]);
    setSelectedGroupId(nextGroup.id);
    setGroupName('');
  }

  function createLayer() {
    const name = layerName.trim();
    if (!name || !selectedGroupId) return;

    try {
      const parsed = JSON.parse(geojsonText);
      const nextLayer: LayerItem = {
        id: `layer-${Date.now()}`,
        name,
        groupId: selectedGroupId,
        geojson: parsed,
        style: { ...defaultStyle },
      };

      setLayers((current) => [...current, nextLayer]);
      setSelectedLayerId(nextLayer.id);
      setLayerName('');
      setStatus(`Added ${name} to the map.`);
    } catch {
      setStatus('GeoJSON is invalid. Please paste a valid FeatureCollection or Feature object.');
    }
  }

  function updateSelectedLayer(partial: Partial<LayerItem>) {
    if (!selectedLayerId) return;
    setLayers((current) => current.map((layer) => (layer.id === selectedLayerId ? { ...layer, ...partial } : layer)));
  }

  function updateSelectedStyle(partial: Partial<LayerStyle>) {
    if (!selectedLayerId) return;
    setLayers((current) =>
      current.map((layer) => (layer.id === selectedLayerId ? { ...layer, style: { ...layer.style, ...partial } } : layer)),
    );
  }

  function handleGeojsonUpload(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      const text = reader.result as string;
      setGeojsonText(text);
      setStatus(`Loaded ${file.name}`);
    };
    reader.readAsText(file);
  }

  const center: LatLngExpression = [20.5937, 78.9629];

  return (
    <AppShell>
      <div className="mx-auto grid max-w-7xl gap-8 px-6 py-16 lg:grid-cols-[0.95fr_1.05fr]">
        <section className="space-y-6 rounded-3xl border border-slate-800 bg-slate-900/80 p-6 shadow-2xl shadow-cyan-950/20">
          <div>
            <p className="mb-3 text-sm font-medium uppercase tracking-[0.3em] text-cyan-400">Map workspace</p>
            <h1 className="text-3xl font-semibold text-slate-100">Render GeoJSON layers and style them by attribute</h1>
            <p className="mt-3 text-sm text-slate-400">
              Group layers into overlay sets, assign colors and opacity, and render them directly on the map.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-950/70 p-4">
            <div className="mb-3 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-slate-100">Create a group</h2>
            </div>
            <div className="flex gap-3">
              <input
                value={groupName}
                onChange={(event) => setGroupName(event.target.value)}
                className="flex-1 rounded-2xl border border-slate-700 bg-slate-900 px-4 py-3 text-slate-100 outline-none"
                placeholder="Infrastructure"
              />
              <button type="button" onClick={addGroup} className="rounded-full bg-cyan-500 px-4 py-3 font-medium text-slate-950 transition hover:bg-cyan-400">
                Add group
              </button>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-950/70 p-4">
            <div className="mb-3 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-slate-100">Add a layer</h2>
            </div>
            <div className="space-y-4">
              <input
                value={layerName}
                onChange={(event) => setLayerName(event.target.value)}
                className="w-full rounded-2xl border border-slate-700 bg-slate-900 px-4 py-3 text-slate-100 outline-none"
                placeholder="Road network"
              />
              <select
                value={selectedGroupId}
                onChange={(event) => setSelectedGroupId(event.target.value)}
                className="w-full rounded-2xl border border-slate-700 bg-slate-900 px-4 py-3 text-slate-100 outline-none"
              >
                {groups.map((group) => (
                  <option key={group.id} value={group.id}>
                    {group.name}
                  </option>
                ))}
              </select>
              <label className="block text-sm text-slate-300">
                <span className="mb-2 block">Upload GeoJSON</span>
                <input type="file" accept=".geojson,.json" onChange={handleGeojsonUpload} className="w-full text-sm text-slate-400" />
              </label>
              <textarea
                rows={10}
                value={geojsonText}
                onChange={(event) => setGeojsonText(event.target.value)}
                className="w-full rounded-2xl border border-slate-700 bg-slate-900 px-4 py-3 font-mono text-sm text-slate-100 outline-none"
              />
              <button type="button" onClick={createLayer} className="w-full rounded-full bg-cyan-500 px-5 py-3 font-medium text-slate-950 transition hover:bg-cyan-400">
                Render layer on map
              </button>
              <p className="text-sm text-slate-400">{status}</p>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-800 bg-slate-950/70 p-4">
            <h2 className="text-lg font-semibold text-slate-100">Layer list</h2>
            <div className="mt-4 space-y-3">
              {layers.length === 0 ? (
                <p className="text-sm text-slate-400">No layers yet. Add one to begin.</p>
              ) : (
                layers.map((layer) => {
                  const groupName = groups.find((item) => item.id === layer.groupId)?.name ?? 'Ungrouped';
                  return (
                    <button
                      key={layer.id}
                      type="button"
                      onClick={() => setSelectedLayerId(layer.id)}
                      className={`flex w-full items-center justify-between rounded-2xl border px-4 py-3 text-left ${selectedLayerId === layer.id ? 'border-cyan-400 bg-slate-900' : 'border-slate-800 bg-slate-950/60'}`}
                    >
                      <div>
                        <div className="font-medium text-slate-100">{layer.name}</div>
                        <div className="text-sm text-slate-400">Group: {groupName}</div>
                      </div>
                      <span className="rounded-full border border-cyan-700/40 bg-cyan-950/40 px-3 py-1 text-sm text-cyan-200">{layer.geojson?.type ?? 'GeoJSON'}</span>
                    </button>
                  );
                })
              )}
            </div>
          </div>
        </section>

        <section className="space-y-6">
          <div className="overflow-hidden rounded-3xl border border-slate-800 bg-slate-900/80 shadow-2xl shadow-cyan-950/20">
            <div className="h-[520px] w-full">
              <MapContainer center={center} zoom={5} scrollWheelZoom className="h-full w-full">
                <TileLayer attribution="&copy; OpenStreetMap contributors" url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
                <LayersControl position="topright">
                  {groups.map((group) => {
                    const groupLayers = layers.filter((layer) => layer.groupId === group.id);
                    if (groupLayers.length === 0) return null;

                    return (
                      <LayersControl.Overlay key={group.id} checked name={group.name}>
                        <LayerGroup>
                          {groupLayers.map((layer) => (
                            <GeoJSON
                              key={layer.id}
                              data={layer.geojson as any}
                              style={() => ({
                                color: layer.style.color,
                                fillColor: layer.style.fillColor,
                                weight: layer.style.weight,
                                opacity: layer.style.opacity,
                                fillOpacity: layer.style.fillOpacity,
                              })}
                              pointToLayer={(feature, latlng) => (
                                <CircleMarker center={latlng} radius={layer.style.radius} pathOptions={{ color: layer.style.color, fillColor: layer.style.fillColor, fillOpacity: layer.style.fillOpacity }} />
                              )}
                            />
                          ))}
                        </LayerGroup>
                      </LayersControl.Overlay>
                    );
                  })}
                </LayersControl>
              </MapContainer>
            </div>
          </div>

          <div className="rounded-3xl border border-slate-800 bg-slate-900/80 p-6 shadow-2xl shadow-cyan-950/20">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-xl font-semibold text-slate-100">Style selected layer</h2>
              <span className="text-sm text-slate-400">{selectedLayer ? selectedLayer.name : 'Select a layer'}</span>
            </div>
            {selectedLayer ? (
              <div className="grid gap-4 md:grid-cols-2">
                <label className="text-sm text-slate-300">
                  <span className="mb-2 block">Stroke color</span>
                  <input type="color" value={selectedLayer.style.color} onChange={(event) => updateSelectedStyle({ color: event.target.value })} className="h-11 w-full rounded-2xl border border-slate-700 bg-slate-950 p-1" />
                </label>
                <label className="text-sm text-slate-300">
                  <span className="mb-2 block">Fill color</span>
                  <input type="color" value={selectedLayer.style.fillColor} onChange={(event) => updateSelectedStyle({ fillColor: event.target.value })} className="h-11 w-full rounded-2xl border border-slate-700 bg-slate-950 p-1" />
                </label>
                <label className="text-sm text-slate-300">
                  <span className="mb-2 block">Weight</span>
                  <input type="range" min="1" max="10" value={selectedLayer.style.weight} onChange={(event) => updateSelectedStyle({ weight: Number(event.target.value) })} className="w-full" />
                </label>
                <label className="text-sm text-slate-300">
                  <span className="mb-2 block">Opacity</span>
                  <input type="range" min="0.1" max="1" step="0.1" value={selectedLayer.style.opacity} onChange={(event) => updateSelectedStyle({ opacity: Number(event.target.value) })} className="w-full" />
                </label>
                <label className="text-sm text-slate-300">
                  <span className="mb-2 block">Fill opacity</span>
                  <input type="range" min="0.1" max="1" step="0.1" value={selectedLayer.style.fillOpacity} onChange={(event) => updateSelectedStyle({ fillOpacity: Number(event.target.value) })} className="w-full" />
                </label>
                <label className="text-sm text-slate-300">
                  <span className="mb-2 block">Point radius</span>
                  <input type="range" min="3" max="16" value={selectedLayer.style.radius} onChange={(event) => updateSelectedStyle({ radius: Number(event.target.value) })} className="w-full" />
                </label>
              </div>
            ) : (
              <p className="text-sm text-slate-400">Select a layer from the list to change its styling.</p>
            )}
          </div>
        </section>
      </div>
    </AppShell>
  );
}

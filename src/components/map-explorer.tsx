"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { Map as MapInstance, Marker } from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";
import type { ProjectStats, PublicProject } from "@/lib/data";
import { createMapStyle } from "@/lib/map-style";
import { loadMaps, observeMap } from "@/lib/maps";
import { ProjectSidebar } from "./project-sidebar";

const EMPTY_COVERS: Record<string, string> = {};

export function MapExplorer({ projects, stats, covers = EMPTY_COVERS }: {
  projects: PublicProject[];
  stats: Record<string, ProjectStats>;
  covers?: Record<string, string>;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<MapInstance | null>(null);
  const lastMarkerRef = useRef<HTMLButtonElement | null>(null);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [state, setState] = useState<"loading" | "ready" | "error">("loading");
  const [attempt, setAttempt] = useState(0);
  const active = projects.find((p) => p.id === activeId) ?? null;
  const hasLocations = projects.some((p) => p.latitude !== null && p.longitude !== null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    let cancelled = false;
    let map: MapInstance | undefined;
    let stopObserving: (() => void) | undefined;
    const markers: { pin: Marker; body: HTMLElement }[] = [];

    async function init() {
      try {
        const sdk = await loadMaps();
        if (cancelled) return;
        map = new sdk.Map({
          container: container!, style: createMapStyle(), center: [55.18, 24.98],
          zoom: 9.8, minZoom: 8.5, maxZoom: 16, attributionControl: false,
          dragRotate: false, pitchWithRotate: false, touchPitch: false,
        });
        mapRef.current = map;
        map.touchZoomRotate.disableRotation();
        map.addControl(new sdk.NavigationControl({ showCompass: false }), "bottom-right");
        map.addControl(new sdk.AttributionControl({ compact: true }), "bottom-left");
        stopObserving = observeMap(map, setState);
        const located = projects.filter((p): p is PublicProject & { latitude: number; longitude: number } =>
          p.latitude !== null && p.longitude !== null);
        if (located.length) {
          const bounds = new sdk.LngLatBounds();
          for (const p of located) bounds.extend([p.longitude, p.latitude]);
          map.fitBounds(bounds, {
            padding: { top: container!.clientWidth < 768 ? 240 : 180, bottom: 90, left: container!.clientWidth < 768 ? 85 : 120, right: container!.clientWidth < 768 ? 85 : 120 },
            maxZoom: 11.5, duration: 0,
          });
        }
        for (const project of located) {
          const el = document.createElement("button");
          el.type = "button";
          el.className = "evera-map-marker group flex flex-col items-center cursor-pointer";
          el.setAttribute("aria-label", `Open ${project.name}`);
          el.setAttribute("aria-expanded", "false");
          const body = document.createElement("span");
          body.className = "mk-body flex flex-col items-center transition-transform duration-300 motion-reduce:transition-none";
          const cover = covers[project.id];
          if (cover) {
            const frame = document.createElement("span");
            frame.className = "block overflow-hidden rounded-xl border-2 border-white shadow-[0_4px_16px_rgba(44,55,50,0.3)] transition-transform group-hover:-translate-y-1 group-hover:scale-[1.04] motion-reduce:transition-none";
            const photo = document.createElement("img");
            photo.src = cover;
            photo.alt = "";
            photo.draggable = false;
            photo.className = "block h-16 w-24 object-cover";
            frame.append(photo);
            body.append(frame);
          }
          const label = document.createElement("span");
          label.className = `${cover ? "-mt-2.5 relative" : ""} rounded-xl border border-brand/40 bg-card px-3 py-1 text-center font-display text-[13px] font-medium tracking-tight text-foreground shadow-[0_2px_10px_rgba(44,55,50,0.14)]`;
          const title = document.createElement("span");
          title.className = "block";
          title.textContent = project.name;
          label.append(title);
          // Verified marketing location from the public project record. This
          // stays readable even when the basemap lacks an English suburb name.
          if (project.location) {
            const location = document.createElement("span");
            location.className = "block max-w-44 text-[10px] font-normal text-muted-foreground";
            location.textContent = project.location;
            label.append(location);
          }
          body.append(label);
          const dot = document.createElement("span");
          dot.className = "mt-1 block size-3 rounded-full border-2 border-white bg-brand shadow-[0_1px_4px_rgba(44,55,50,0.35)]";
          el.append(body, dot);
          el.addEventListener("click", (event) => {
            event.stopPropagation();
            lastMarkerRef.current = el;
            setActiveId(project.id);
          });
          const pin = new sdk.Marker({ element: el, anchor: "bottom" })
            .setLngLat([project.longitude, project.latitude]).addTo(map);
          markers.push({ pin, body });
        }
        const declutter = () => {
          if (!map) return;
          const shift = markers.map(() => 0);
          for (let i = 0; i < markers.length; i++) {
            for (let j = i + 1; j < markers.length; j++) {
              const a = map.project(markers[i].pin.getLngLat());
              const b = map.project(markers[j].pin.getLngLat());
              const dx = b.x - a.x;
              const width = Math.max(150, (markers[i].body.offsetWidth + markers[j].body.offsetWidth) / 2);
              if (Math.abs(dx) >= width || Math.abs(b.y - a.y) >= 140) continue;
              const need = (width - Math.abs(dx)) / 2 + 8;
              const dir = dx >= 0 ? 1 : -1;
              shift[i] -= dir * need;
              shift[j] += dir * need;
            }
          }
          markers.forEach(({ body }, i) => {
            body.style.transform = shift[i] ? `translateX(${Math.round(shift[i])}px)` : "";
          });
        };
        map.on("load", declutter);
        map.on("move", declutter);
        map.on("resize", declutter);
        declutter();
        map.on("click", () => setActiveId(null));
      } catch {
        if (!cancelled) setState("error");
      }
    }
    void init();
    return () => {
      cancelled = true;
      stopObserving?.();
      markers.forEach(({ pin }) => pin.remove());
      map?.remove();
      mapRef.current = null;
      lastMarkerRef.current = null;
    };
  }, [projects, covers, attempt]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map || active?.latitude == null || active.longitude == null) return;
    const frame = map.getContainer();
    const focus = () => {
      const desktop = frame.clientWidth >= 768;
      map.easeTo({
        center: [active.longitude!, active.latitude!], zoom: 13,
        offset: desktop ? [-190, 0] : [0, -frame.clientHeight * 0.22],
        duration: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 650,
      });
    };
    focus();
    map.on("resize", focus);
    const button = lastMarkerRef.current;
    button?.setAttribute("aria-expanded", "true");
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape") { setActiveId(null); button?.focus(); }
    };
    window.addEventListener("keydown", escape);
    return () => {
      button?.setAttribute("aria-expanded", "false");
      map.off("resize", focus);
      window.removeEventListener("keydown", escape);
    };
  }, [active]);

  return (
    <div className="evera-map relative h-dvh w-full overflow-hidden" data-project-open={Boolean(active)}>
      <div ref={containerRef} className="h-full w-full bg-muted" aria-label="Evera projects across Dubai" />
      <header className={`pointer-events-none absolute top-0 right-0 left-0 z-10 flex items-start justify-between p-5 lg:p-7 ${active ? "max-md:hidden" : ""}`}>
        <div className="pointer-events-auto rounded-xl border bg-card/90 px-5 py-3.5 shadow-[0_2px_14px_rgba(44,55,50,0.08)] backdrop-blur">
          <p className="text-[10px] font-medium tracking-[0.22em] text-brand uppercase">Evera Developments</p>
          <h1 className="font-display mt-0.5 text-xl leading-tight font-medium tracking-tight">Our projects, <em className="text-brand">across Dubai</em></h1>
          <p className="mt-0.5 text-[12px] text-muted-foreground">{projects.length} developments · tap a marker to explore</p>
        </div>
      </header>
      {state === "loading" && hasLocations && <p role="status" className="absolute top-36 left-5 rounded-xl bg-card/90 px-4 py-2 text-xs text-muted-foreground">Loading map…</p>}
      {(state === "error" || !hasLocations) && (
        <div className="absolute inset-x-5 top-36 z-10 mx-auto max-h-[65dvh] max-w-sm overflow-auto rounded-xl border bg-card p-5 shadow-sm">
          <p role="status" className="text-sm">{state === "error" ? "The map couldn’t load. You can still explore our projects." : "Explore our projects."}</p>
          {state === "error" && <button type="button" onClick={() => { setState("loading"); setActiveId(null); setAttempt((n) => n + 1); }} className="mt-3 rounded-lg border px-3 py-2 text-sm">Retry map</button>}
          <ul className="mt-3 space-y-2">{projects.map((project) => <li key={project.id}><Link className="text-sm text-brand underline underline-offset-4" href={`/projects/${project.slug}`}>{project.name}</Link></li>)}</ul>
        </div>
      )}
      <ProjectSidebar project={active} stats={active ? stats[active.id] : undefined}
        cover={active ? (covers[active.id] ?? null) : null}
        onClose={() => { setActiveId(null); lastMarkerRef.current?.focus(); }} />
    </div>
  );
}

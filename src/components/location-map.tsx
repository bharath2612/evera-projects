"use client";

import { useEffect, useRef, useState } from "react";
import type { Map as MapInstance } from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";
import { createMapStyle } from "@/lib/map-style";
import { loadMaps, observeMap } from "@/lib/maps";

export function LocationMap({ latitude, longitude }: { latitude: number; longitude: number }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [state, setState] = useState<"loading" | "ready" | "error">("loading");
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    let cancelled = false;
    let map: MapInstance | undefined;
    let stopObserving: (() => void) | undefined;
    async function init() {
      try {
        const sdk = await loadMaps();
        if (cancelled) return;
        map = new sdk.Map({
          container: container!, style: createMapStyle(), center: [longitude, latitude], zoom: 13,
          cooperativeGestures: true, attributionControl: false,
          dragRotate: false, pitchWithRotate: false, touchPitch: false,
        });
        map.touchZoomRotate.disableRotation();
        map.addControl(new sdk.NavigationControl({ showCompass: false }), "top-right");
        map.addControl(new sdk.AttributionControl({ compact: true }), "bottom-left");
        stopObserving = observeMap(map, setState);
        const element = document.createElement("span");
        element.className = "block size-3.5 rounded-full bg-brand ring-4 ring-brand/25";
        new sdk.Marker({ element }).setLngLat([longitude, latitude]).addTo(map);
      } catch {
        if (!cancelled) setState("error");
      }
    }
    const observer = new IntersectionObserver((entries) => {
      if (entries.some((entry) => entry.isIntersecting)) { observer.disconnect(); void init(); }
    }, { rootMargin: "200px" });
    observer.observe(container);
    return () => { cancelled = true; observer.disconnect(); stopObserving?.(); map?.remove(); };
  }, [latitude, longitude, attempt]);

  return (
    <div className="evera-map relative">
      <div ref={containerRef} data-location-map aria-label="Project location"
        className="h-64 w-full overflow-hidden rounded-lg border bg-muted sm:h-72" />
      {state === "loading" && <p role="status" className="pointer-events-none absolute top-3 left-3 rounded-lg bg-card/90 px-3 py-2 text-xs text-muted-foreground">Loading map…</p>}
      {state === "error" && <div className="absolute inset-8 flex flex-col items-center justify-center gap-3 rounded-xl border bg-card/95 p-4 text-center text-sm">
        <p role="status">The location map couldn’t load.</p>
        <button type="button" onClick={() => { setState("loading"); setAttempt((n) => n + 1); }} className="rounded-lg border px-3 py-2">Retry map</button>
        <a className="text-brand underline" href={`https://www.openstreetmap.org/?mlat=${latitude}&mlon=${longitude}#map=16/${latitude}/${longitude}`} target="_blank" rel="noopener noreferrer">View location on OpenStreetMap</a>
      </div>}
    </div>
  );
}

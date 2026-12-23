import type { Map as MapInstance } from "maplibre-gl";

export async function loadMaps() {
  const sdk = await import("maplibre-gl");
  if (sdk.getRTLTextPluginStatus() === "unavailable") {
    // MapLibre 5 needs the official RTL plugin for Arabic fallback labels.
    void sdk.setRTLTextPlugin(
      "https://unpkg.com/@mapbox/mapbox-gl-rtl-text@0.3.0/dist/mapbox-gl-rtl-text.js", true,
    ).catch(() => console.error("Arabic map labels could not be loaded."));
  }
  return sdk;
}

/** Report a stalled/failed map while allowing late tile responses to recover. */
export function observeMap(map: MapInstance, onState: (state: "ready" | "error") => void) {
  let resourceFailed = false;
  const timeout = window.setTimeout(() => onState("error"), 20000);
  const ready = () => {
    window.clearTimeout(timeout);
    if (!resourceFailed) onState("ready");
  };
  const failed = () => { resourceFailed = true; onState("error"); };
  map.on("load", ready);
  map.on("idle", ready);
  map.on("error", failed);
  return () => {
    window.clearTimeout(timeout);
    map.off("load", ready);
    map.off("idle", ready);
    map.off("error", failed);
  };
}

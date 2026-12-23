import type { ExpressionSpecification, LayerSpecification, StyleSpecification } from "maplibre-gl";

// The approved palette from docs/google-maps-setup.md. These are the same
// bronze/evergreen mixes (and documented green/rail exception), not new colours.
export const MAP_PALETTE = {
  land: "#fbfaf9", building: "#f7f4f2", local: "#ffffff", casing: "#f0ece9",
  arterial: "#eeeae6", arterialCasing: "#e2dad3", highway: "#d7cdc4",
  highwayCasing: "#c9bbaf", park: "#d5ede2", water: "#c7d4ce",
  rail: "#597e6e", label: "#424c47", secondary: "#757d79",
};

const name: ExpressionSpecification = ["coalesce",
  ["get", "name:en"], ["get", "name_en"], ["get", "name:latin"], ["get", "name"], "",
];
const textPaint = {
  "text-color": MAP_PALETTE.label,
  "text-halo-color": "#ffffff",
  "text-halo-width": 1.5,
};
const source = { source: "openmaptiles" };

/** A local, versioned style; only public tiles and glyphs come from OpenFreeMap. */
export function createMapStyle(): StyleSpecification {
  const layers: LayerSpecification[] = [
    { id: "land", type: "background", paint: { "background-color": MAP_PALETTE.land } },
    { id: "greenery", type: "fill", ...source, "source-layer": "landcover",
      filter: ["match", ["get", "class"], ["wood", "grass"], true, false],
      paint: { "fill-color": MAP_PALETTE.park, "fill-opacity": 0.7 } },
    { id: "parks", type: "fill", ...source, "source-layer": "park",
      paint: { "fill-color": MAP_PALETTE.park } },
    { id: "water", type: "fill", ...source, "source-layer": "water",
      filter: ["!=", ["get", "brunnel"], "tunnel"],
      paint: { "fill-color": MAP_PALETTE.water } },
    { id: "waterways", type: "line", ...source, "source-layer": "waterway",
      paint: { "line-color": MAP_PALETTE.water, "line-width": 1.5 } },
    { id: "buildings", type: "fill", ...source, "source-layer": "building", minzoom: 12,
      paint: { "fill-color": MAP_PALETTE.building, "fill-outline-color": MAP_PALETTE.casing } },
    { id: "runways", type: "line", ...source, "source-layer": "aeroway",
      filter: ["==", ["geometry-type"], "LineString"],
      paint: { "line-color": MAP_PALETTE.arterialCasing,
        "line-width": ["interpolate", ["exponential", 1.5], ["zoom"], 10, 1, 16, 16] } },
  ];
  for (const [id, classes, colour, casing, width] of [
    ["local-roads", ["minor", "service", "track", "path"], MAP_PALETTE.local, MAP_PALETTE.casing, 1],
    ["arterials", ["primary", "secondary", "tertiary", "trunk"], MAP_PALETTE.arterial, MAP_PALETTE.arterialCasing, 2],
    ["highways", ["motorway"], MAP_PALETTE.highway, MAP_PALETTE.highwayCasing, 3],
  ] as const) {
    for (const outline of [true, false]) {
      layers.push({
        id: `${id}-${outline ? "casing" : "fill"}`, type: "line", ...source,
        "source-layer": "transportation", minzoom: id === "local-roads" ? 12 : 8,
        filter: ["all", ["==", ["geometry-type"], "LineString"],
          ["match", ["get", "class"], [...classes], true, false]],
        layout: { "line-cap": "round", "line-join": "round" },
        paint: { "line-color": outline ? casing : colour,
          "line-opacity": ["case", ["==", ["get", "brunnel"], "tunnel"], 0.5, 1],
          "line-width": ["interpolate", ["exponential", 1.4], ["zoom"],
            8, width * 0.2 + (outline ? 0.5 : 0),
            12, width + (outline ? 1 : 0), 16, width * 4 + (outline ? 2 : 0)] },
      });
    }
  }
  layers.push(
    { id: "rail", type: "line", ...source, "source-layer": "transportation", minzoom: 10,
      filter: ["match", ["get", "class"], ["rail", "transit"], true, false],
      paint: { "line-color": MAP_PALETTE.rail, "line-width": 1.5, "line-dasharray": [3, 1] } },
    { id: "road-names", type: "symbol", ...source, "source-layer": "transportation_name", minzoom: 12,
      layout: { "symbol-placement": "line", "text-field": name,
        "text-font": ["Noto Sans Regular"], "text-size": 11, "symbol-spacing": 350 },
      paint: textPaint },
    { id: "route-numbers", type: "symbol", ...source, "source-layer": "transportation_name", minzoom: 9,
      filter: ["all", ["has", "ref"], ["match", ["get", "class"], ["motorway", "trunk"], true, false]],
      layout: { "symbol-placement": "line", "text-field": ["get", "ref"],
        "text-font": ["Noto Sans Regular"], "text-size": 10, "symbol-spacing": 250,
        "text-rotation-alignment": "viewport" }, paint: { ...textPaint, "text-halo-width": 2 } },
    { id: "water-names", type: "symbol", ...source, "source-layer": "water_name",
      filter: ["==", ["geometry-type"], "Point"],
      layout: { "text-field": name, "text-font": ["Noto Sans Italic"], "text-size": 12 },
      paint: { ...textPaint, "text-color": MAP_PALETTE.secondary } },
    { id: "airports", type: "symbol", ...source, "source-layer": "aerodrome_label", minzoom: 9,
      layout: { "text-field": name, "text-font": ["Noto Sans Regular"], "text-size": 12,
        "text-max-width": 12 }, paint: textPaint },
    { id: "places", type: "symbol", ...source, "source-layer": "place", minzoom: 8,
      filter: ["match", ["get", "class"], ["country", "continent", "state"], false, true],
      layout: { "text-field": name, "text-font": ["Noto Sans Regular"], "text-max-width": 10,
        "text-size": ["interpolate", ["linear"], ["zoom"], 8, 11, 14, 14],
        "text-padding": 5, "text-letter-spacing": 0.04 }, paint: textPaint },
  );
  return {
    version: 8, name: "Evera — Dubai", glyphs: "https://tiles.openfreemap.org/fonts/{fontstack}/{range}.pbf",
    sources: { openmaptiles: { type: "vector", url: "https://tiles.openfreemap.org/planet",
      attribution: '<a href="https://openfreemap.org/">OpenFreeMap</a> © <a href="https://openmaptiles.org/">OpenMapTiles</a> Data from <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>' } },
    layers,
  };
}

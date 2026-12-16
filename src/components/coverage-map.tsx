"use client";

import type { GeoJsonObject } from "geojson";
import type { Topology } from "topojson-specification";
import { ComposableMap, Geographies, Geography, Marker } from "react-simple-maps";
import countriesTopology from "world-atlas/countries-110m.json";
import { countriesServed, serviceAreas, siteConfig } from "@/lib/site-config";
import { cn } from "@/lib/utils";

const countries = countriesTopology as unknown as Topology;

// ISO 3166-1 numeric codes for the countries we serve, matching the ids used
// in the world-atlas TopoJSON. Order mirrors `countriesServed`.
const servedCountryIds: Record<string, (typeof countriesServed)[number]> = {
  "404": "Kenya",
  "800": "Uganda",
  "834": "Tanzania",
  "646": "Rwanda",
  "108": "Burundi",
  "728": "South Sudan",
  "180": "DR Congo",
};

// Real-world coordinates ([longitude, latitude]) for Nairobi HQ and the
// Kenyan hubs listed in `serviceAreas`.
const hubCoordinates: Record<(typeof serviceAreas)[number], [number, number]> = {
  Nairobi: [36.8219, -1.2921],
  Mombasa: [39.6682, -4.0435],
  Kisumu: [34.7617, -0.0917],
  Nakuru: [36.0667, -0.3031],
  Eldoret: [35.2698, 0.5143],
  Thika: [37.0833, -1.0333],
};

export function CoverageMap() {
  return (
    <div className="overflow-hidden rounded-lg border bg-gradient-to-br from-amber-50 via-white to-white">
      {/* Capping the map's own width (rather than the card's) keeps it from
          scaling to its full ~1.3:1 aspect ratio at the card's full width —
          on a laptop-width screen that made it well over 800px tall. Mobile
          is unaffected since the viewport width is already far below this
          cap. */}
      <div className="mx-auto max-w-2xl">
        <ComposableMap
          projection="geoMercator"
          projectionConfig={{ center: [27, 1], scale: 580 }}
          width={800}
          height={620}
          className="h-auto w-full"
          role="img"
          aria-label="Map of East Africa highlighting the seven countries Katieno Enterprises serves, with Nairobi headquarters and Kenyan regional hubs marked"
        >
        {/* react-simple-maps' GeographiesProps type omits TopoJSON Topology even
            though it's handled at runtime (see its own Topology-detection
            branch) — this cast works around that type gap. */}
        <Geographies geography={countries as unknown as GeoJsonObject}>
          {({ geographies }) =>
            geographies.map((geo) => {
              const servedName = servedCountryIds[String(geo.id)];
              return (
                <Geography
                  key={geo.rsmKey}
                  geography={geo}
                  className={cn(
                    "cursor-default outline-none transition-colors",
                    servedName
                      ? "fill-amber-400 stroke-amber-600 hover:fill-amber-500"
                      : "fill-gray-200 stroke-white hover:fill-gray-300",
                  )}
                  strokeWidth={servedName ? 0.75 : 0.5}
                >
                  <title>{servedName ?? (geo.properties as { name?: string })?.name}</title>
                </Geography>
              );
            })
          }
        </Geographies>

        {/* Several hubs sit close together in central Kenya, so static text
            labels would overlap at any practical map scale. The circles
            carry a native <title> tooltip instead, and every hub is already
            named in the card list below the map. */}
        {serviceAreas.map((hub) => {
          const isHq = hub === "Nairobi";
          return (
            <Marker key={hub} coordinates={hubCoordinates[hub]}>
              <circle
                r={isHq ? 7 : 4.5}
                className={isHq ? "fill-slate-800" : "fill-orange-600"}
                stroke="#fff"
                strokeWidth={1.5}
              />
              <title>{isHq ? `${hub} (Headquarters)` : hub}</title>
            </Marker>
          );
        })}
        </ComposableMap>
      </div>

      <div className="flex flex-wrap items-center gap-x-6 gap-y-2 border-t bg-white px-4 py-3 text-xs text-muted-foreground">
        <span className="flex items-center gap-1.5">
          <span className="size-3 rounded-sm bg-amber-400" aria-hidden="true" />
          Countries served
        </span>
        <span className="flex items-center gap-1.5">
          <span className="size-2.5 rounded-full bg-orange-600" aria-hidden="true" />
          Regional hub
        </span>
        <span className="flex items-center gap-1.5">
          <span className="size-3 rounded-full bg-slate-800" aria-hidden="true" />
          {siteConfig.name} HQ (Nairobi)
        </span>
      </div>
    </div>
  );
}

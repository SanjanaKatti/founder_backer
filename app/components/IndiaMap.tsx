"use client";

import { useEffect } from "react";
import {
  CircleMarker,
  MapContainer,
  Popup,
  TileLayer,
  Tooltip,
  useMap,
} from "react-leaflet";
import type { LatLngBoundsExpression } from "leaflet";
import "leaflet/dist/leaflet.css";
import {
  INDIA_MAP_CENTER,
  INDIA_MAP_ZOOM,
  mapCities,
  type MapCity,
} from "@/app/data/portfolio";

const INDIA_BOUNDS: LatLngBoundsExpression = [
  [6.0, 68.0],
  [37.5, 97.5],
];

const TILE_URL =
  "https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png";
const TILE_ATTRIBUTION =
  '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions">CARTO</a>';

type Props = {
  cityCounts: Record<string, number>;
  selectedCity: string | null;
  onCitySelect: (city: string | null) => void;
};

function MapController({ selectedCity }: { selectedCity: string | null }) {
  const map = useMap();

  useEffect(() => {
    if (selectedCity) {
      const city = mapCities.find((c) => c.name === selectedCity);
      if (city) {
        map.flyTo([city.lat, city.lng], 7, { duration: 0.8 });
      }
    } else {
      map.flyTo(INDIA_MAP_CENTER, INDIA_MAP_ZOOM, { duration: 0.8 });
    }
  }, [selectedCity, map]);

  return null;
}

function CityMarker({
  city,
  count,
  isActive,
  hasCompanies,
  onSelect,
}: {
  city: MapCity;
  count: number;
  isActive: boolean;
  hasCompanies: boolean;
  onSelect: () => void;
}) {
  const radius = hasCompanies ? Math.min(8 + count * 2.5, 22) : 6;
  const fill = isActive ? "#e8c547" : hasCompanies ? "#c9a227" : "#64748b";

  return (
    <CircleMarker
      center={[city.lat, city.lng]}
      radius={radius}
      pathOptions={{
        color: "#0a1628",
        fillColor: fill,
        fillOpacity: hasCompanies ? 0.9 : 0.35,
        weight: isActive ? 3 : 2,
      }}
      eventHandlers={{
        click: () => hasCompanies && onSelect(),
      }}
    >
      <Tooltip direction="top" offset={[0, -4]} opacity={0.95}>
        <span className="font-medium">{city.name}</span>
        {count > 0 && (
          <span>
            {" "}
            · {count} {count === 1 ? "company" : "companies"}
          </span>
        )}
      </Tooltip>
      {hasCompanies && (
        <Popup>
          <div className="text-sm">
            <p className="font-semibold text-navy">{city.name}</p>
            <p className="mt-1 text-muted">
              {count} portfolio {count === 1 ? "company" : "companies"}
            </p>
          </div>
        </Popup>
      )}
    </CircleMarker>
  );
}

export default function IndiaMap({
  cityCounts,
  selectedCity,
  onCitySelect,
}: Props) {
  return (
    <MapContainer
      center={INDIA_MAP_CENTER}
      zoom={INDIA_MAP_ZOOM}
      minZoom={4}
      maxZoom={10}
      maxBounds={INDIA_BOUNDS}
      maxBoundsViscosity={0.85}
      scrollWheelZoom={false}
      className="india-map h-[420px] w-full rounded-lg"
      aria-label="Interactive map of India showing portfolio company locations"
    >
      <TileLayer url={TILE_URL} attribution={TILE_ATTRIBUTION} />
      <MapController selectedCity={selectedCity} />

      {mapCities.map((city) => {
        const count = cityCounts[city.name] ?? 0;
        const hasCompanies = count > 0;
        const isActive = selectedCity === city.name;

        return (
          <CityMarker
            key={city.name}
            city={city}
            count={count}
            isActive={isActive}
            hasCompanies={hasCompanies}
            onSelect={() => onCitySelect(isActive ? null : city.name)}
          />
        );
      })}
    </MapContainer>
  );
}

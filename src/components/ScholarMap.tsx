"use client";

import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import type { LatLngTuple } from "leaflet";
import { Icon, Marker as LeafletMarker, latLngBounds } from "leaflet";
import "leaflet/dist/leaflet.css";
import { useMemo } from "react";

type ScholarLocation = {
  id: string;
  name: string;
  coords: LatLngTuple;
  birth: string;
  death: string;
  home: string;
  restingPlace?: string;
  specialties: string[];
};

const markerIcon = new Icon({
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -32],
  shadowSize: [41, 41],
});

LeafletMarker.prototype.options.icon = markerIcon;

interface ScholarMapProps {
  scholars: ScholarLocation[];
}

const FALLBACK_CENTER: LatLngTuple = [30, 15];

export default function ScholarMap({ scholars }: ScholarMapProps) {
  const bounds = useMemo(() => {
    if (scholars.length === 0) {
      return undefined;
    }

    return latLngBounds(scholars.map((scholar) => scholar.coords));
  }, [scholars]);

  const center = useMemo<LatLngTuple>(() => {
    if (scholars.length === 0) {
      return FALLBACK_CENTER;
    }

    const [latSum, lngSum] = scholars.reduce<LatLngTuple>(
      (totals, scholar) => [
        totals[0] + scholar.coords[0],
        totals[1] + scholar.coords[1],
      ],
      [0, 0]
    );

    return [latSum / scholars.length, lngSum / scholars.length];
  }, [scholars]);

  return (
    <MapContainer
      center={center}
      bounds={bounds}
      boundsOptions={{ padding: [40, 40] }}
      zoom={4}
      scrollWheelZoom={false}
      className="h-full w-full rounded-2xl shadow-lg shadow-slate-900/30"
    >
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution="&copy; <a href='https://www.openstreetmap.org/copyright'>OpenStreetMap</a> contributors"
      />
      {scholars.map((scholar) => (
        <Marker key={scholar.id} position={scholar.coords}>
          <Popup>
            <div className="space-y-1 text-sm">
              <p className="font-semibold text-slate-900">{scholar.name}</p>
              <p className="text-xs text-slate-600">
                {scholar.birth} – {scholar.death}
              </p>
              <p className="text-xs text-slate-700">
                Anchored in {scholar.home}
                {scholar.restingPlace ? ` · Resting in ${scholar.restingPlace}` : ""}
              </p>
              <p className="text-[11px] uppercase tracking-wide text-slate-500">
                {scholar.specialties.join(" · ")}
              </p>
            </div>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}
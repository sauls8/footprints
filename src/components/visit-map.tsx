"use client";

import { useEffect, useRef } from "react";
import "leaflet/dist/leaflet.css";
import type { Visit } from "@/lib/types";

interface VisitMapProps {
  visits: Visit[];
  onSelect?: (id: string) => void;
  onPickLocation?: (lat: number, lng: number) => void;
  focus?: { lat: number; lng: number } | null;
}

export function VisitMap({
  visits,
  onSelect,
  onPickLocation,
  focus,
}: VisitMapProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<import("leaflet").Map | null>(null);
  const markersRef = useRef<import("leaflet").LayerGroup | null>(null);
  const onSelectRef = useRef(onSelect);
  const onPickRef = useRef(onPickLocation);

  useEffect(() => {
    onSelectRef.current = onSelect;
    onPickRef.current = onPickLocation;
  }, [onSelect, onPickLocation]);

  useEffect(() => {
    let cancelled = false;

    async function setup() {
      const L = await import("leaflet");
      if (cancelled || !containerRef.current || mapRef.current) return;

      const map = L.map(containerRef.current, {
        zoomControl: false,
        attributionControl: false,
      }).setView([30.3, -40], 2);

      L.tileLayer("https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png", {
        maxZoom: 19,
      }).addTo(map);

      L.control.zoom({ position: "bottomright" }).addTo(map);
      markersRef.current = L.layerGroup().addTo(map);

      map.on("click", (event: import("leaflet").LeafletMouseEvent) => {
        onPickRef.current?.(event.latlng.lat, event.latlng.lng);
      });

      mapRef.current = map;
    }

    void setup();

    return () => {
      cancelled = true;
      mapRef.current?.remove();
      mapRef.current = null;
    };
  }, []);

  useEffect(() => {
    async function draw() {
      const L = await import("leaflet");
      const map = mapRef.current;
      const group = markersRef.current;
      if (!map || !group) return;

      group.clearLayers();
      const icon = L.divIcon({
        className: "footprint-pin",
        html: `<span class="pin"></span>`,
        iconSize: [18, 18],
        iconAnchor: [9, 9],
      });

      visits.forEach((visit) => {
        const marker = L.marker([visit.lat, visit.lng], { icon });
        marker.on("click", (event) => {
          L.DomEvent.stopPropagation(event);
          onSelectRef.current?.(visit.id);
        });
        marker.bindTooltip(visit.placeName, { direction: "top", offset: [0, -8] });
        group.addLayer(marker);
      });
    }

    void draw();
  }, [visits]);

  useEffect(() => {
    if (!focus || !mapRef.current) return;
    mapRef.current.setView([focus.lat, focus.lng], 11, { animate: true });
  }, [focus]);

  return (
    <div className="relative h-full min-h-[280px] w-full overflow-hidden">
      <div ref={containerRef} className="h-full w-full" />
    </div>
  );
}

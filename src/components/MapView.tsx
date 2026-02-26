import { useEffect, useRef, useCallback } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { CHENNAI_CENTER, floodZones, metroStations, type ChennaiLocation } from "@/data/chennaiData";

const severityColors: Record<string, string> = {
  severe: "#ef4444",
  moderate: "#f97316",
  mild: "#eab308",
};

interface MapViewProps {
  showFloodLayer: boolean;
  showTraffic: boolean;
  showMetro: boolean;
  rainMode: boolean;
  routeFrom: ChennaiLocation | null;
  routeTo: ChennaiLocation | null;
  routeType: string;
}

const MapView = ({ showFloodLayer, showMetro, rainMode, routeFrom, routeTo, routeType }: MapViewProps) => {
  const mapRef = useRef<L.Map | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const floodLayerRef = useRef<L.LayerGroup>(L.layerGroup());
  const metroLayerRef = useRef<L.LayerGroup>(L.layerGroup());
  const routeLayerRef = useRef<L.LayerGroup>(L.layerGroup());

  // Init map
  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    const map = L.map(containerRef.current, {
      center: CHENNAI_CENTER,
      zoom: 12,
      zoomControl: false,
    });

    L.tileLayer("https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png", {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a>',
    }).addTo(map);

    L.control.zoom({ position: "bottomright" }).addTo(map);

    floodLayerRef.current.addTo(map);
    metroLayerRef.current.addTo(map);
    routeLayerRef.current.addTo(map);

    mapRef.current = map;

    return () => {
      map.remove();
      mapRef.current = null;
    };
  }, []);

  // Flood layer
  useEffect(() => {
    const layer = floodLayerRef.current;
    layer.clearLayers();
    if (!showFloodLayer) return;

    floodZones.forEach((zone) => {
      L.circle(zone.center, {
        radius: zone.radius,
        color: severityColors[zone.severity],
        fillColor: severityColors[zone.severity],
        fillOpacity: rainMode ? 0.45 : 0.25,
        weight: 2,
      })
        .bindPopup(
          `<div style="font-family:Inter,sans-serif;font-size:13px">
            <strong>${zone.name}</strong><br/>
            <span style="display:inline-block;margin-top:4px;padding:2px 8px;border-radius:4px;font-size:11px;font-weight:600;color:white;background:${severityColors[zone.severity]}">${zone.severity.toUpperCase()}</span>
            <p style="margin-top:4px;color:#888">${zone.description}</p>
          </div>`
        )
        .addTo(layer);
    });
  }, [showFloodLayer, rainMode]);

  // Metro layer
  useEffect(() => {
    const layer = metroLayerRef.current;
    layer.clearLayers();
    if (!showMetro) return;

    metroStations.forEach((station) => {
      const color = station.line === "blue" ? "#3b82f6" : "#22c55e";
      L.circleMarker(station.coords, {
        radius: 6,
        color: "white",
        weight: 2,
        fillColor: color,
        fillOpacity: 1,
      })
        .bindPopup(
          `<div style="font-family:Inter,sans-serif;font-size:13px">
            <strong>🚇 ${station.name}</strong><br/>
            <span style="font-size:11px">${station.line === "blue" ? "Blue Line" : "Green Line"}</span>
          </div>`
        )
        .addTo(layer);
    });
  }, [showMetro]);

  // Route
  useEffect(() => {
    const layer = routeLayerRef.current;
    layer.clearLayers();
    if (!routeFrom || !routeTo) return;

    // Start marker
    L.marker(routeFrom.coords).bindPopup(`📍 Start: ${routeFrom.name}`).addTo(layer);
    L.marker(routeTo.coords).bindPopup(`🏁 End: ${routeTo.name}`).addTo(layer);

    if (routeType === "safest" || rainMode) {
      // Safe route (curved to avoid flood zones)
      const mid: L.LatLngTuple = [
        (routeFrom.coords[0] + routeTo.coords[0]) / 2 + 0.015,
        (routeFrom.coords[1] + routeTo.coords[1]) / 2 - 0.02,
      ];
      L.polyline([routeFrom.coords, mid, routeTo.coords], {
        color: "#22c55e",
        weight: 5,
        opacity: 0.9,
        dashArray: "10 6",
      }).addTo(layer);
    } else {
      L.polyline([routeFrom.coords, routeTo.coords], {
        color: "#2dd4bf",
        weight: 5,
        opacity: 0.9,
      }).addTo(layer);
    }

    // Fit bounds
    const map = mapRef.current;
    if (map) {
      const bounds = L.latLngBounds([routeFrom.coords, routeTo.coords]);
      map.fitBounds(bounds.pad(0.3));
    }
  }, [routeFrom, routeTo, routeType, rainMode]);

  // Fix default marker icons
  useEffect(() => {
    delete (L.Icon.Default.prototype as any)._getIconUrl;
    L.Icon.Default.mergeOptions({
      iconRetinaUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png",
      iconUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png",
      shadowUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png",
    });
  }, []);

  return <div ref={containerRef} className="h-full w-full" />;
};

export default MapView;

import type { LatLngTuple } from "leaflet";

export interface FloodZone {
  id: string;
  name: string;
  center: LatLngTuple;
  radius: number; // meters
  severity: "severe" | "moderate" | "mild";
  description: string;
}

export interface Alert {
  id: string;
  type: "waterlogging" | "road_closed" | "heavy_rain" | "info";
  message: string;
  location: string;
  time: string;
  icon: string;
}

export interface ChennaiLocation {
  name: string;
  coords: LatLngTuple;
  type: "area" | "landmark" | "hospital" | "college" | "metro" | "bus_stand" | "railway";
}

export const CHENNAI_CENTER: LatLngTuple = [13.0827, 80.2707];
export const CHENNAI_BOUNDS: [LatLngTuple, LatLngTuple] = [
  [12.85, 80.05],
  [13.25, 80.35],
];

export const floodZones: FloodZone[] = [
  { id: "fz1", name: "Velachery", center: [12.9815, 80.2180], radius: 1200, severity: "severe", description: "Historically severe flooding, low-lying area near Pallikaranai marshland" },
  { id: "fz2", name: "T. Nagar – Pondy Bazaar", center: [13.0418, 80.2341], radius: 800, severity: "moderate", description: "Moderate waterlogging during heavy rains" },
  { id: "fz3", name: "Tambaram", center: [12.9249, 80.1278], radius: 1000, severity: "severe", description: "Near Adyar River overflow zone" },
  { id: "fz4", name: "Kodambakkam", center: [13.0521, 80.2255], radius: 600, severity: "moderate", description: "Drainage overflow area" },
  { id: "fz5", name: "Mylapore", center: [13.0368, 80.2676], radius: 500, severity: "mild", description: "Minor waterlogging near canal" },
  { id: "fz6", name: "Porur", center: [13.0355, 80.1564], radius: 900, severity: "severe", description: "Porur lake overflow zone" },
  { id: "fz7", name: "Ambattur", center: [13.0982, 80.1620], radius: 700, severity: "moderate", description: "Industrial drainage overflow" },
  { id: "fz8", name: "Mudichur", center: [12.9100, 80.0700], radius: 800, severity: "severe", description: "Low-lying flood plain" },
  { id: "fz9", name: "Adyar", center: [13.0067, 80.2565], radius: 600, severity: "mild", description: "River bank area, minor flooding" },
  { id: "fz10", name: "Nungambakkam", center: [13.0569, 80.2425], radius: 500, severity: "mild", description: "Occasional waterlogging" },
  { id: "fz11", name: "Saidapet", center: [13.0215, 80.2230], radius: 650, severity: "moderate", description: "Near Adyar river, moderate risk" },
  { id: "fz12", name: "Chromepet", center: [12.9516, 80.1419], radius: 700, severity: "moderate", description: "Low drainage capacity area" },
];

export const alerts: Alert[] = [
  { id: "a1", type: "waterlogging", message: "Waterlogging reported in Velachery Main Road", location: "Velachery", time: "10 min ago", icon: "⚠️" },
  { id: "a2", type: "road_closed", message: "Road closed near T. Nagar Bus Terminus", location: "T. Nagar", time: "25 min ago", icon: "🚧" },
  { id: "a3", type: "heavy_rain", message: "Heavy rainfall alert for Tambaram region", location: "Tambaram", time: "5 min ago", icon: "🌧️" },
  { id: "a4", type: "waterlogging", message: "Knee-deep water on Porur-Kundrathur Road", location: "Porur", time: "15 min ago", icon: "⚠️" },
  { id: "a5", type: "info", message: "MTC buses rerouted via ECR due to flooding", location: "OMR", time: "30 min ago", icon: "ℹ️" },
  { id: "a6", type: "heavy_rain", message: "IMD issues red alert for North Chennai", location: "North Chennai", time: "2 min ago", icon: "🌧️" },
];

export const metroStations: { name: string; coords: LatLngTuple; line: "blue" | "green" }[] = [
  { name: "Wimco Nagar", coords: [13.1688, 80.3069], line: "blue" },
  { name: "Washermanpet", coords: [13.1273, 80.2817], line: "blue" },
  { name: "Chennai Central", coords: [13.0827, 80.2755], line: "blue" },
  { name: "Government Estate", coords: [13.0680, 80.2700], line: "blue" },
  { name: "Saidapet", coords: [13.0215, 80.2230], line: "blue" },
  { name: "Alandur", coords: [13.0020, 80.2010], line: "blue" },
  { name: "St. Thomas Mount", coords: [12.9942, 80.1987], line: "blue" },
  { name: "Airport", coords: [12.9821, 80.1636], line: "blue" },
  { name: "Koyambedu", coords: [13.0694, 80.1948], line: "green" },
  { name: "Ashok Nagar", coords: [13.0388, 80.2130], line: "green" },
  { name: "Alandur (Interchange)", coords: [13.0020, 80.2010], line: "green" },
  { name: "Nehru Park", coords: [13.0478, 80.2499], line: "green" },
  { name: "AG-DMS", coords: [13.0597, 80.2505], line: "green" },
];

export const chennaiLocations: ChennaiLocation[] = [
  { name: "Anna Nagar", coords: [13.0850, 80.2101], type: "area" },
  { name: "T. Nagar", coords: [13.0418, 80.2341], type: "area" },
  { name: "Velachery", coords: [12.9815, 80.2180], type: "area" },
  { name: "Tambaram", coords: [12.9249, 80.1278], type: "area" },
  { name: "OMR (IT Corridor)", coords: [12.9400, 80.2300], type: "area" },
  { name: "ECR", coords: [12.9600, 80.2600], type: "area" },
  { name: "Porur", coords: [13.0355, 80.1564], type: "area" },
  { name: "Poonamallee", coords: [13.0467, 80.1004], type: "area" },
  { name: "Adyar", coords: [13.0067, 80.2565], type: "area" },
  { name: "Mylapore", coords: [13.0368, 80.2676], type: "area" },
  { name: "Marina Beach", coords: [13.0500, 80.2824], type: "landmark" },
  { name: "Fort St. George", coords: [13.0798, 80.2878], type: "landmark" },
  { name: "Valluvar Kottam", coords: [13.0506, 80.2342], type: "landmark" },
  { name: "Kapaleeshwarar Temple", coords: [13.0339, 80.2695], type: "landmark" },
  { name: "Chennai Central Station", coords: [13.0827, 80.2755], type: "railway" },
  { name: "Egmore Station", coords: [13.0732, 80.2609], type: "railway" },
  { name: "Tambaram Station", coords: [12.9249, 80.1278], type: "railway" },
  { name: "CMBT (Bus Terminus)", coords: [13.0694, 80.1948], type: "bus_stand" },
  { name: "T. Nagar Bus Terminus", coords: [13.0420, 80.2340], type: "bus_stand" },
  { name: "Apollo Hospital", coords: [13.0100, 80.2270], type: "hospital" },
  { name: "Govt. General Hospital", coords: [13.0788, 80.2745], type: "hospital" },
  { name: "SRMIST", coords: [12.8231, 80.0441], type: "college" },
  { name: "Anna University", coords: [13.0108, 80.2354], type: "college" },
  { name: "IIT Madras", coords: [12.9916, 80.2336], type: "college" },
  { name: "Loyola College", coords: [13.0541, 80.2340], type: "college" },
  { name: "Alandur Metro", coords: [13.0020, 80.2010], type: "metro" },
  { name: "Koyambedu Metro", coords: [13.0694, 80.1948], type: "metro" },
  { name: "Airport Metro", coords: [12.9821, 80.1636], type: "metro" },
  { name: "North Chennai", coords: [13.1500, 80.2800], type: "area" },
  { name: "Central Chennai", coords: [13.0700, 80.2700], type: "area" },
  { name: "South Chennai", coords: [12.9500, 80.2200], type: "area" },
  { name: "Guindy", coords: [13.0067, 80.2206], type: "area" },
  { name: "Kodambakkam", coords: [13.0521, 80.2255], type: "area" },
  { name: "Nungambakkam", coords: [13.0569, 80.2425], type: "area" },
  { name: "Chromepet", coords: [12.9516, 80.1419], type: "area" },
];

export const sampleRoutePoints: { from: ChennaiLocation; to: ChennaiLocation; waypoints: LatLngTuple[] }[] = [
  {
    from: chennaiLocations.find(l => l.name === "Anna Nagar")!,
    to: chennaiLocations.find(l => l.name === "Velachery")!,
    waypoints: [
      [13.0850, 80.2101], [13.0700, 80.2200], [13.0521, 80.2255],
      [13.0418, 80.2341], [13.0215, 80.2230], [13.0020, 80.2100],
      [12.9815, 80.2180],
    ],
  },
];

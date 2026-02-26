import { useState, useMemo } from "react";
import { Search, MapPin, Navigation } from "lucide-react";
import { chennaiLocations, type ChennaiLocation } from "@/data/chennaiData";

interface SearchPanelProps {
  onSelectFrom: (loc: ChennaiLocation) => void;
  onSelectTo: (loc: ChennaiLocation) => void;
  routeType: string;
  onRouteTypeChange: (type: string) => void;
}

const typeIcons: Record<string, string> = {
  area: "📍", landmark: "🏛️", hospital: "🏥", college: "🎓",
  metro: "🚇", bus_stand: "🚌", railway: "🚂",
};

const SearchPanel = ({ onSelectFrom, onSelectTo, routeType, onRouteTypeChange }: SearchPanelProps) => {
  const [fromQuery, setFromQuery] = useState("");
  const [toQuery, setToQuery] = useState("");
  const [activeField, setActiveField] = useState<"from" | "to" | null>(null);

  const activeQuery = activeField === "from" ? fromQuery : toQuery;

  const suggestions = useMemo(() => {
    if (!activeQuery || activeQuery.length < 1) return [];
    const q = activeQuery.toLowerCase();
    return chennaiLocations.filter((l) => l.name.toLowerCase().includes(q)).slice(0, 8);
  }, [activeQuery, activeField]);

  const handleSelect = (loc: ChennaiLocation) => {
    if (activeField === "from") {
      setFromQuery(loc.name);
      onSelectFrom(loc);
    } else {
      setToQuery(loc.name);
      onSelectTo(loc);
    }
    setActiveField(null);
  };

  const routeTypes = [
    { key: "fastest", label: "Fastest", icon: "⚡" },
    { key: "shortest", label: "Shortest", icon: "📏" },
    { key: "safest", label: "Safest", icon: "🛡️" },
    { key: "low_traffic", label: "Low Traffic", icon: "🟢" },
  ];

  return (
    <div className="space-y-3">
      {/* Logo */}
      <div className="mb-4">
        <h1 className="text-xl font-brand font-bold text-primary tracking-tight">Chennai 9.0</h1>
        <p className="text-xs text-muted-foreground">Navigate Smart. Travel Safe.</p>
      </div>

      {/* From */}
      <div className="relative">
        <div className="flex items-center gap-2 rounded-lg bg-secondary px-3 py-2.5">
          <MapPin className="h-4 w-4 text-primary shrink-0" />
          <input
            className="flex-1 bg-transparent text-sm text-foreground placeholder:text-muted-foreground outline-none"
            placeholder="From — e.g. Anna Nagar"
            value={fromQuery}
            onChange={(e) => { setFromQuery(e.target.value); setActiveField("from"); }}
            onFocus={() => setActiveField("from")}
          />
        </div>
      </div>

      {/* To */}
      <div className="relative">
        <div className="flex items-center gap-2 rounded-lg bg-secondary px-3 py-2.5">
          <Navigation className="h-4 w-4 text-accent shrink-0" />
          <input
            className="flex-1 bg-transparent text-sm text-foreground placeholder:text-muted-foreground outline-none"
            placeholder="To — e.g. Velachery"
            value={toQuery}
            onChange={(e) => { setToQuery(e.target.value); setActiveField("to"); }}
            onFocus={() => setActiveField("to")}
          />
        </div>
      </div>

      {/* Suggestions dropdown */}
      {activeField && suggestions.length > 0 && (
        <div className="rounded-lg border border-border bg-card shadow-lg overflow-hidden">
          {suggestions.map((loc) => (
            <button
              key={loc.name}
              className="w-full flex items-center gap-2 px-3 py-2 text-left text-sm text-card-foreground hover:bg-secondary transition-colors"
              onClick={() => handleSelect(loc)}
            >
              <span>{typeIcons[loc.type] || "📍"}</span>
              <span>{loc.name}</span>
              <span className="ml-auto text-xs text-muted-foreground capitalize">{loc.type.replace("_", " ")}</span>
            </button>
          ))}
        </div>
      )}

      {/* Route type selector */}
      <div>
        <p className="text-xs text-muted-foreground mb-2 font-medium uppercase tracking-wider">Route Type</p>
        <div className="grid grid-cols-2 gap-1.5">
          {routeTypes.map((rt) => (
            <button
              key={rt.key}
              onClick={() => onRouteTypeChange(rt.key)}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-md text-xs font-medium transition-all ${
                routeType === rt.key
                  ? "bg-primary text-primary-foreground shadow-md"
                  : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
              }`}
            >
              <span>{rt.icon}</span>
              {rt.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default SearchPanel;

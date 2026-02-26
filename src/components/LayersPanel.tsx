import { Layers, Droplets, Car, Train, CloudRain } from "lucide-react";

interface LayersPanelProps {
  showFloodLayer: boolean;
  onToggleFlood: () => void;
  showTraffic: boolean;
  onToggleTraffic: () => void;
  showMetro: boolean;
  onToggleMetro: () => void;
  rainMode: boolean;
  onToggleRainMode: () => void;
}

const LayersPanel = ({
  showFloodLayer, onToggleFlood,
  showTraffic, onToggleTraffic,
  showMetro, onToggleMetro,
  rainMode, onToggleRainMode,
}: LayersPanelProps) => {
  const layers = [
    { label: "Flood Risk", active: showFloodLayer, toggle: onToggleFlood, icon: Droplets, color: "text-flood-severe" },
    { label: "Traffic", active: showTraffic, toggle: onToggleTraffic, icon: Car, color: "text-traffic-low" },
    { label: "Metro Lines", active: showMetro, toggle: onToggleMetro, icon: Train, color: "text-metro-blue" },
  ];

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2">
        <Layers className="h-4 w-4 text-muted-foreground" />
        <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Map Layers</p>
      </div>

      <div className="space-y-1.5">
        {layers.map((layer) => (
          <button
            key={layer.label}
            onClick={layer.toggle}
            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-md text-sm transition-all ${
              layer.active
                ? "bg-primary/10 text-foreground border border-primary/30"
                : "bg-secondary/50 text-muted-foreground hover:bg-secondary"
            }`}
          >
            <layer.icon className={`h-4 w-4 ${layer.active ? layer.color : ""}`} />
            <span className="flex-1 text-left">{layer.label}</span>
            <div className={`w-8 h-4 rounded-full transition-colors ${layer.active ? "bg-primary" : "bg-muted"}`}>
              <div className={`w-3.5 h-3.5 rounded-full bg-card shadow-sm transition-transform mt-[1px] ${layer.active ? "translate-x-[17px]" : "translate-x-[1px]"}`} />
            </div>
          </button>
        ))}
      </div>

      {/* Rain Mode - Special */}
      <button
        onClick={onToggleRainMode}
        className={`w-full flex items-center gap-3 px-3 py-3 rounded-lg text-sm font-medium transition-all ${
          rainMode
            ? "bg-accent/20 text-accent border border-accent/40 shadow-md"
            : "bg-secondary text-muted-foreground hover:bg-secondary/80 border border-transparent"
        }`}
      >
        <CloudRain className={`h-5 w-5 ${rainMode ? "text-accent animate-pulse-alert" : ""}`} />
        <div className="flex-1 text-left">
          <span className="block">Rain Smart Mode</span>
          <span className="block text-xs opacity-70">Auto-avoid waterlogged roads</span>
        </div>
        <div className={`w-8 h-4 rounded-full transition-colors ${rainMode ? "bg-accent" : "bg-muted"}`}>
          <div className={`w-3.5 h-3.5 rounded-full bg-card shadow-sm transition-transform mt-[1px] ${rainMode ? "translate-x-[17px]" : "translate-x-[1px]"}`} />
        </div>
      </button>

      {/* Flood Legend */}
      {showFloodLayer && (
        <div className="space-y-1.5 pt-2 border-t border-border">
          <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Flood Risk</p>
          <div className="flex items-center gap-2 text-xs">
            <span className="w-3 h-3 rounded-full bg-flood-severe" /> Severe
          </div>
          <div className="flex items-center gap-2 text-xs">
            <span className="w-3 h-3 rounded-full bg-flood-moderate" /> Moderate
          </div>
          <div className="flex items-center gap-2 text-xs">
            <span className="w-3 h-3 rounded-full bg-flood-mild" /> Mild
          </div>
        </div>
      )}
    </div>
  );
};

export default LayersPanel;

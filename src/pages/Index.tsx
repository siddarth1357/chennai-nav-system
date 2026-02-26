import { useState, useEffect } from "react";
import MapView from "@/components/MapView";
import SearchPanel from "@/components/SearchPanel";
import LayersPanel from "@/components/LayersPanel";
import AlertsPanel from "@/components/AlertsPanel";
import { type ChennaiLocation } from "@/data/chennaiData";
import { Menu, X } from "lucide-react";

const Index = () => {
  const [showFloodLayer, setShowFloodLayer] = useState(true);
  const [showTraffic, setShowTraffic] = useState(false);
  const [showMetro, setShowMetro] = useState(true);
  const [rainMode, setRainMode] = useState(false);
  const [routeFrom, setRouteFrom] = useState<ChennaiLocation | null>(null);
  const [routeTo, setRouteTo] = useState<ChennaiLocation | null>(null);
  const [routeType, setRouteType] = useState("fastest");
  const [sidebarOpen, setSidebarOpen] = useState(true);

  useEffect(() => {
    document.documentElement.classList.add("dark");
    return () => document.documentElement.classList.remove("dark");
  }, []);

  return (
    <div className="h-screen w-screen overflow-hidden bg-background flex relative">
      {/* Sidebar */}
      <div
        className={`absolute top-0 left-0 z-[1000] h-full w-[340px] max-w-[85vw] glass-panel transition-transform duration-300 flex flex-col ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex-1 overflow-y-auto p-4 space-y-5">
          <SearchPanel
            onSelectFrom={setRouteFrom}
            onSelectTo={setRouteTo}
            routeType={routeType}
            onRouteTypeChange={setRouteType}
          />
          <div className="border-t border-border pt-4">
            <LayersPanel
              showFloodLayer={showFloodLayer}
              onToggleFlood={() => setShowFloodLayer(!showFloodLayer)}
              showTraffic={showTraffic}
              onToggleTraffic={() => setShowTraffic(!showTraffic)}
              showMetro={showMetro}
              onToggleMetro={() => setShowMetro(!showMetro)}
              rainMode={rainMode}
              onToggleRainMode={() => setRainMode(!rainMode)}
            />
          </div>
          <div className="border-t border-border pt-4">
            <AlertsPanel />
          </div>
        </div>

        {/* Rain mode status bar */}
        {rainMode && (
          <div className="px-4 py-2.5 bg-accent/10 border-t border-accent/20 text-xs text-accent font-medium flex items-center gap-2">
            <span className="animate-pulse-alert">🌧️</span>
            Rain Smart Mode Active — Avoiding waterlogged areas
          </div>
        )}
      </div>

      {/* Toggle button */}
      <button
        onClick={() => setSidebarOpen(!sidebarOpen)}
        className={`absolute top-4 z-[1001] glass-panel rounded-lg p-2 transition-all ${
          sidebarOpen ? "left-[350px]" : "left-4"
        }`}
      >
        {sidebarOpen ? <X className="h-5 w-5 text-foreground" /> : <Menu className="h-5 w-5 text-foreground" />}
      </button>

      {/* Map */}
      <div className="flex-1 h-full">
        <MapView
          showFloodLayer={showFloodLayer}
          showTraffic={showTraffic}
          showMetro={showMetro}
          rainMode={rainMode}
          routeFrom={routeFrom}
          routeTo={routeTo}
          routeType={routeType}
        />
      </div>
    </div>
  );
};

export default Index;

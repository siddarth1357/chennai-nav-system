import { Bell } from "lucide-react";
import { alerts } from "@/data/chennaiData";

const alertBgMap: Record<string, string> = {
  waterlogging: "border-l-flood-severe bg-flood-severe/5",
  road_closed: "border-l-flood-moderate bg-flood-moderate/5",
  heavy_rain: "border-l-metro-blue bg-metro-blue/5",
  info: "border-l-primary bg-primary/5",
};

const AlertsPanel = () => {
  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2">
        <Bell className="h-4 w-4 text-accent" />
        <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">Live Alerts</p>
        <span className="ml-auto bg-destructive text-destructive-foreground text-[10px] font-bold px-1.5 py-0.5 rounded-full animate-pulse-alert">
          {alerts.length}
        </span>
      </div>

      <div className="space-y-2 max-h-[280px] overflow-y-auto pr-1">
        {alerts.map((alert) => (
          <div
            key={alert.id}
            className={`border-l-[3px] rounded-md px-3 py-2.5 animate-slide-in ${alertBgMap[alert.type] || ""}`}
          >
            <div className="flex items-start gap-2">
              <span className="text-base">{alert.icon}</span>
              <div className="flex-1 min-w-0">
                <p className="text-xs font-medium text-foreground leading-tight">{alert.message}</p>
                <p className="text-[10px] text-muted-foreground mt-1">
                  📍 {alert.location} · {alert.time}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AlertsPanel;

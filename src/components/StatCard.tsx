import { cn } from "@/lib/utils";
import { LucideIcon } from "lucide-react";

interface StatCardProps {
  title: string;
  value: string | number;
  change?: string;
  icon: LucideIcon;
  variant?: "default" | "primary" | "success" | "warning" | "info" | "gradient" | "ocean";
  sparkData?: number[];
}

const variantStyles = {
  default: "bg-card text-card-foreground border-border",
  primary: "bg-primary/5 text-foreground border-primary/15",
  success: "bg-success/5 text-foreground border-success/15",
  warning: "bg-warning/5 text-foreground border-warning/15",
  info: "bg-info/5 text-foreground border-info/15",
  gradient: "gradient-primary text-primary-foreground border-transparent",
  ocean: "gradient-ocean text-primary-foreground border-transparent",
};

const iconStyles = {
  default: "bg-muted text-muted-foreground",
  primary: "bg-primary/10 text-primary",
  success: "bg-success/10 text-success",
  warning: "bg-warning/10 text-warning",
  info: "bg-info/10 text-info",
  gradient: "bg-primary-foreground/20 text-primary-foreground",
  ocean: "bg-primary-foreground/20 text-primary-foreground",
};

const isLight = (v: string) => v === "gradient" || v === "ocean";

function MiniSparkline({ data, light }: { data: number[]; light: boolean }) {
  const max = Math.max(...data);
  const min = Math.min(...data);
  const range = max - min || 1;
  const w = 60;
  const h = 24;
  const points = data.map((v, i) => `${(i / (data.length - 1)) * w},${h - ((v - min) / range) * h}`).join(" ");
  return (
    <svg width={w} height={h} className="mt-1.5">
      <polyline
        points={points}
        fill="none"
        stroke={light ? "rgba(255,255,255,0.6)" : "hsl(var(--primary))"}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function StatCard({ title, value, change, icon: Icon, variant = "default", sparkData }: StatCardProps) {
  const light = isLight(variant);
  return (
    <div
      className={cn(
        "rounded-2xl p-4 md:p-5 border shadow-card transition-all duration-300 hover:shadow-elevated hover:-translate-y-1 group relative overflow-hidden",
        variantStyles[variant]
      )}
    >
      {light && (
        <div className="absolute top-0 right-0 w-24 h-24 rounded-full bg-primary-foreground/5 -translate-y-8 translate-x-8" />
      )}
      <div className="flex items-start justify-between relative">
        <div className="space-y-1">
          <p className={cn("text-[11px] font-semibold uppercase tracking-wider", light ? "text-primary-foreground/75" : "text-muted-foreground")}>{title}</p>
          <p className="text-2xl md:text-3xl font-display font-extrabold tracking-tight">{value}</p>
          {change && (
            <p className={cn("text-[11px] font-medium", light ? "text-primary-foreground/70" : "text-muted-foreground")}>
              {change}
            </p>
          )}
          {sparkData && <MiniSparkline data={sparkData} light={light} />}
        </div>
        <div className={cn("p-2.5 rounded-xl transition-all duration-300 group-hover:scale-110 group-hover:rotate-3", iconStyles[variant])}>
          <Icon className="w-5 h-5" />
        </div>
      </div>
    </div>
  );
}

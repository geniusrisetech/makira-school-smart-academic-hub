import { cn } from "@/lib/utils";
import { LucideIcon } from "lucide-react";

interface StatCardProps {
  title: string;
  value: string | number;
  change?: string;
  icon: LucideIcon;
  variant?: "default" | "primary" | "success" | "warning" | "info";
}

const variantStyles = {
  default: "bg-card text-card-foreground border-border",
  primary: "gradient-primary text-primary-foreground border-transparent",
  success: "bg-success/8 text-foreground border-success/20",
  warning: "bg-warning/8 text-foreground border-warning/20",
  info: "bg-info/8 text-foreground border-info/20",
};

const iconStyles = {
  default: "bg-muted text-muted-foreground",
  primary: "bg-primary-foreground/20 text-primary-foreground",
  success: "bg-success/15 text-success",
  warning: "bg-warning/15 text-warning",
  info: "bg-info/15 text-info",
};

export function StatCard({ title, value, change, icon: Icon, variant = "default" }: StatCardProps) {
  return (
    <div
      className={cn(
        "rounded-2xl p-4 md:p-5 border shadow-card transition-all duration-300 hover:shadow-elevated hover:-translate-y-0.5 group",
        variantStyles[variant]
      )}
    >
      <div className="flex items-start justify-between">
        <div className="space-y-1.5">
          <p className={cn("text-xs font-medium", variant === "primary" ? "text-primary-foreground/80" : "text-muted-foreground")}>{title}</p>
          <p className="text-2xl font-display font-bold tracking-tight">{value}</p>
          {change && (
            <p className={cn("text-[11px] font-medium", variant === "primary" ? "text-primary-foreground/70" : "text-muted-foreground")}>
              {change}
            </p>
          )}
        </div>
        <div className={cn("p-2.5 rounded-xl transition-transform duration-300 group-hover:scale-110", iconStyles[variant])}>
          <Icon className="w-5 h-5" />
        </div>
      </div>
    </div>
  );
}

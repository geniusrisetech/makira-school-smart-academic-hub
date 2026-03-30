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
  default: "bg-card text-card-foreground",
  primary: "gradient-primary text-primary-foreground",
  success: "bg-success/10 text-success border-success/20",
  warning: "bg-warning/10 text-warning border-warning/20",
  info: "bg-info/10 text-info border-info/20",
};

const iconBg = {
  default: "bg-muted",
  primary: "bg-primary-foreground/20",
  success: "bg-success/20",
  warning: "bg-warning/20",
  info: "bg-info/20",
};

export function StatCard({ title, value, change, icon: Icon, variant = "default" }: StatCardProps) {
  return (
    <div
      className={cn(
        "rounded-xl p-5 border shadow-card transition-all duration-200 hover:shadow-elevated",
        variantStyles[variant]
      )}
    >
      <div className="flex items-start justify-between">
        <div className="space-y-1">
          <p className={cn("text-sm font-medium", variant === "primary" ? "text-primary-foreground/80" : "text-muted-foreground")}>{title}</p>
          <p className="text-2xl font-display font-bold">{value}</p>
          {change && (
            <p className={cn("text-xs font-medium", variant === "primary" ? "text-primary-foreground/70" : "text-muted-foreground")}>
              {change}
            </p>
          )}
        </div>
        <div className={cn("p-2.5 rounded-lg", iconBg[variant])}>
          <Icon className="w-5 h-5" />
        </div>
      </div>
    </div>
  );
}

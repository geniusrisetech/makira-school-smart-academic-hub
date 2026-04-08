import { useLocation, Link } from "react-router-dom";
import { useAppContext } from "./AppLayout";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard, BookOpen, PenTool, MessageSquare,
  BrainCircuit, BarChart3, Users, CreditCard, Calendar, Settings
} from "lucide-react";

const studentNav = [
  { label: "Início", icon: LayoutDashboard, path: "/" },
  { label: "Notas", icon: PenTool, path: "/grades" },
  { label: "Calendário", icon: Calendar, path: "/calendar" },
  { label: "IA", icon: BrainCircuit, path: "/ai-assistant" },
  { label: "Mais", icon: Settings, path: "/settings" },
];

const teacherNav = [
  { label: "Início", icon: LayoutDashboard, path: "/" },
  { label: "Turmas", icon: BookOpen, path: "/classes" },
  { label: "Notas", icon: PenTool, path: "/grades" },
  { label: "IA", icon: BrainCircuit, path: "/ai-assistant" },
  { label: "Mais", icon: Settings, path: "/settings" },
];

const managerNav = [
  { label: "Início", icon: LayoutDashboard, path: "/" },
  { label: "Académico", icon: Users, path: "/students" },
  { label: "Finanças", icon: CreditCard, path: "/payments" },
  { label: "Relatórios", icon: BarChart3, path: "/reports" },
  { label: "Mais", icon: Settings, path: "/settings" },
];

export function MobileBottomNav() {
  const { role } = useAppContext();
  const location = useLocation();

  const nav = role === "student" ? studentNav : role === "teacher" ? teacherNav : managerNav;

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 lg:hidden bg-card/95 glass border-t border-border safe-area-bottom">
      <div className="flex items-center justify-around px-1 py-1">
        {nav.map((item) => {
          const active = location.pathname === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              className={cn(
                "flex flex-col items-center gap-0.5 py-2 px-3 rounded-xl transition-all duration-200 min-w-[56px]",
                active ? "text-primary" : "text-muted-foreground"
              )}
            >
              <div className={cn(
                "p-1.5 rounded-xl transition-all duration-200",
                active && "bg-primary/10"
              )}>
                <item.icon className={cn("w-5 h-5", active && "text-primary")} />
              </div>
              <span className={cn("text-[10px] font-medium", active && "font-semibold")}>{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}

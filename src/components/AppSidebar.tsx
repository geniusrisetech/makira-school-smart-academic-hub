import { useLocation, Link } from "react-router-dom";
import { useAppContext } from "./AppLayout";
import { cn } from "@/lib/utils";
import { useState } from "react";
import {
  LayoutDashboard, Users, GraduationCap, BookOpen, ClipboardList,
  CreditCard, MessageSquare, BarChart3, Settings,
  BrainCircuit, Calendar, PenTool, Upload, ChevronLeft,
  ChevronRight, School, UserCog, BookOpenCheck, ChevronDown,
  FileText, Clock, Zap
} from "lucide-react";

interface MenuItem {
  label: string;
  icon: any;
  path: string;
  roles: string[];
  badge?: string;
}

interface MenuGroup {
  label: string;
  icon: any;
  items: MenuItem[];
}

const menuGroups: MenuGroup[] = [
  {
    label: "Principal",
    icon: LayoutDashboard,
    items: [
      { label: "Dashboard", icon: LayoutDashboard, path: "/", roles: ["student", "teacher", "manager"] },
      { label: "Calendário", icon: Calendar, path: "/calendar", roles: ["student", "teacher", "manager"] },
    ],
  },
  {
    label: "Gestão Académica",
    icon: BookOpen,
    items: [
      { label: "Estudantes", icon: Users, path: "/students", roles: ["teacher", "manager"] },
      { label: "Docentes", icon: GraduationCap, path: "/teachers", roles: ["manager"] },
      { label: "Cursos", icon: BookOpen, path: "/courses", roles: ["manager"] },
      { label: "Disciplinas", icon: BookOpenCheck, path: "/subjects", roles: ["teacher", "manager"] },
      { label: "Turmas", icon: School, path: "/classes", roles: ["teacher", "manager"] },
      { label: "Matrículas", icon: ClipboardList, path: "/enrollments", roles: ["manager"] },
    ],
  },
  {
    label: "Avaliações",
    icon: PenTool,
    items: [
      { label: "Notas", icon: PenTool, path: "/grades", roles: ["student", "teacher", "manager"] },
      { label: "Presenças", icon: Clock, path: "/attendance", roles: ["student", "teacher", "manager"] },
      { label: "Exames", icon: FileText, path: "/exams", roles: ["student", "teacher", "manager"] },
      { label: "Trabalhos", icon: Upload, path: "/assignments", roles: ["student", "teacher", "manager"], badge: "3" },
    ],
  },
  {
    label: "Financeiro",
    icon: CreditCard,
    items: [
      { label: "Propinas", icon: CreditCard, path: "/payments", roles: ["student", "manager"] },
    ],
  },
  {
    label: "Ferramentas",
    icon: BrainCircuit,
    items: [
      { label: "Assistente IA", icon: BrainCircuit, path: "/ai-assistant", roles: ["student", "teacher"], badge: "IA" },
      { label: "Mensagens", icon: MessageSquare, path: "/messages", roles: ["student", "teacher", "manager"] },
      { label: "Relatórios", icon: BarChart3, path: "/reports", roles: ["manager"] },
    ],
  },
  {
    label: "Sistema",
    icon: Settings,
    items: [
      { label: "Utilizadores", icon: UserCog, path: "/user-management", roles: ["manager"] },
      { label: "Configurações", icon: Settings, path: "/settings", roles: ["student", "teacher", "manager"] },
    ],
  },
];

export function AppSidebar() {
  const { role, sidebarOpen, setSidebarOpen } = useAppContext();
  const location = useLocation();

  const filteredGroups = menuGroups
    .map((group) => ({
      ...group,
      items: group.items.filter((item) => item.roles.includes(role)),
    }))
    .filter((group) => group.items.length > 0);

  const [collapsedGroups, setCollapsedGroups] = useState<Set<string>>(new Set());

  const toggleGroup = (label: string) => {
    setCollapsedGroups((prev) => {
      const next = new Set(prev);
      if (next.has(label)) next.delete(label);
      else next.add(label);
      return next;
    });
  };

  return (
    <>
      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-foreground/40 z-30 lg:hidden glass"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <aside
        className={cn(
          "fixed lg:sticky top-0 left-0 z-40 h-screen flex flex-col gradient-sidebar transition-all duration-300 ease-in-out border-r border-sidebar-border/50",
          sidebarOpen ? "w-[260px]" : "w-0 lg:w-[68px]",
          !sidebarOpen && "overflow-hidden lg:overflow-visible"
        )}
      >
        {/* Logo */}
        <div className="h-16 flex items-center px-4 gap-3 flex-shrink-0">
          <div className="w-9 h-9 rounded-xl gradient-primary flex items-center justify-center flex-shrink-0 shadow-glow">
            <Zap className="w-5 h-5 text-primary-foreground" />
          </div>
          {sidebarOpen && (
            <div className="min-w-0">
              <span className="font-display font-extrabold text-base text-primary-foreground whitespace-nowrap block tracking-tight">
                Makira School
              </span>
              <span className="text-[10px] text-sidebar-foreground/40 block -mt-0.5 font-medium">Sistema Académico</span>
            </div>
          )}
        </div>

        {/* Nav */}
        <nav className="flex-1 py-3 px-2 overflow-y-auto custom-scroll space-y-1">
          {filteredGroups.map((group, gi) => {
            const isCollapsed = collapsedGroups.has(group.label);
            const hasActiveItem = group.items.some((item) => location.pathname === item.path);

            return (
              <div key={group.label}>
                {gi > 0 && !sidebarOpen && <div className="h-px bg-sidebar-border/50 mx-2 my-2" />}
                {sidebarOpen && (
                  <button
                    onClick={() => toggleGroup(group.label)}
                    className={cn(
                      "w-full flex items-center justify-between px-3 py-2 rounded-lg text-[10px] font-bold uppercase tracking-[0.1em] transition-colors",
                      hasActiveItem ? "text-sidebar-primary" : "text-sidebar-foreground/30 hover:text-sidebar-foreground/50"
                    )}
                  >
                    <span>{group.label}</span>
                    <ChevronDown
                      className={cn(
                        "w-3 h-3 transition-transform duration-200",
                        isCollapsed && "-rotate-90"
                      )}
                    />
                  </button>
                )}

                {(!isCollapsed || !sidebarOpen) && (
                  <div className="space-y-0.5">
                    {group.items.map((item) => {
                      const active = location.pathname === item.path;
                      return (
                        <Link
                          key={item.path}
                          to={item.path}
                          onClick={() => {
                            if (window.innerWidth < 1024) setSidebarOpen(false);
                          }}
                          title={!sidebarOpen ? item.label : undefined}
                          className={cn(
                            "group flex items-center gap-3 px-3 py-2 rounded-xl text-[13px] font-medium transition-all duration-200 relative",
                            active
                              ? "bg-sidebar-accent text-sidebar-accent-foreground"
                              : "text-sidebar-foreground/55 hover:bg-sidebar-accent/30 hover:text-sidebar-foreground"
                          )}
                        >
                          {active && (
                            <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-5 rounded-r-full gradient-primary" />
                          )}
                          <item.icon className={cn("w-[18px] h-[18px] flex-shrink-0 transition-colors", active && "text-sidebar-primary")} />
                          {sidebarOpen && (
                            <>
                              <span className="whitespace-nowrap flex-1">{item.label}</span>
                              {item.badge && (
                                <span className={cn(
                                  "text-[9px] font-bold px-1.5 py-0.5 rounded-full",
                                  item.badge === "IA"
                                    ? "gradient-accent text-primary-foreground"
                                    : "bg-sidebar-primary/20 text-sidebar-primary"
                                )}>
                                  {item.badge}
                                </span>
                              )}
                            </>
                          )}
                        </Link>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        {/* User card */}
        {sidebarOpen && (
          <div className="mx-3 mb-2 p-3 rounded-xl bg-sidebar-accent/20 border border-sidebar-border/50">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg gradient-primary flex items-center justify-center text-primary-foreground text-xs font-bold flex-shrink-0 shadow-glow">
                M
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-xs font-semibold text-sidebar-foreground truncate">Makira Admin</p>
                <p className="text-[10px] text-sidebar-foreground/40 capitalize font-medium">{role === "manager" ? "Gestor" : role === "teacher" ? "Docente" : "Estudante"}</p>
              </div>
            </div>
          </div>
        )}

        {/* Collapse toggle */}
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="hidden lg:flex items-center justify-center h-11 border-t border-sidebar-border/50 text-sidebar-foreground/30 hover:text-sidebar-foreground/60 transition-colors flex-shrink-0"
        >
          {sidebarOpen ? <ChevronLeft className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
        </button>
      </aside>
    </>
  );
}

import { useLocation, Link } from "react-router-dom";
import { useAppContext } from "./AppLayout";
import { cn } from "@/lib/utils";
import { useState } from "react";
import {
  LayoutDashboard, Users, GraduationCap, BookOpen, ClipboardList,
  CreditCard, MessageSquare, BarChart3, Settings,
  BrainCircuit, Calendar, PenTool, Upload, ChevronLeft,
  ChevronRight, School, UserCog, BookOpenCheck, ChevronDown,
  FileText, Clock, Zap, Activity, ShieldCheck, Briefcase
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
    ],
  },
  {
    label: "Administração",
    icon: ShieldCheck,
    items: [
      { label: "Relatórios", icon: BarChart3, path: "/reports", roles: ["manager"] },
      { label: "Auditoria", icon: Activity, path: "/audit", roles: ["manager"] },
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
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-foreground/30 z-30 lg:hidden glass"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <aside
        className={cn(
          "fixed lg:sticky top-0 left-0 z-40 h-screen flex-col gradient-sidebar transition-all duration-300 ease-in-out border-r border-sidebar-border/30 hidden lg:flex",
          sidebarOpen ? "w-[240px]" : "w-[64px]"
        )}
      >
        {/* Logo */}
        <div className="h-14 flex items-center px-4 gap-3 flex-shrink-0">
          <div className="w-8 h-8 rounded-xl gradient-primary flex items-center justify-center flex-shrink-0">
            <Zap className="w-4 h-4 text-primary-foreground" />
          </div>
          {sidebarOpen && (
            <span className="font-display font-bold text-sm text-sidebar-primary-foreground whitespace-nowrap tracking-tight">
              Makira School
            </span>
          )}
        </div>

        {/* Nav */}
        <nav className="flex-1 py-2 px-2 overflow-y-auto custom-scroll space-y-0.5">
          {filteredGroups.map((group, gi) => {
            const isCollapsed = collapsedGroups.has(group.label);
            const hasActiveItem = group.items.some((item) => location.pathname === item.path);

            return (
              <div key={group.label}>
                {gi > 0 && !sidebarOpen && <div className="h-px bg-sidebar-border/30 mx-2 my-2" />}
                {sidebarOpen && (
                  <button
                    onClick={() => toggleGroup(group.label)}
                    className={cn(
                      "w-full flex items-center justify-between px-3 py-2 rounded-lg text-[10px] font-bold uppercase tracking-[0.08em] transition-colors",
                      hasActiveItem ? "text-sidebar-primary" : "text-sidebar-foreground/30 hover:text-sidebar-foreground/50"
                    )}
                  >
                    <span>{group.label}</span>
                    <ChevronDown className={cn("w-3 h-3 transition-transform duration-200", isCollapsed && "-rotate-90")} />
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
                          title={!sidebarOpen ? item.label : undefined}
                          className={cn(
                            "group flex items-center gap-3 px-3 py-2 rounded-xl text-[13px] font-medium transition-all duration-200 relative",
                            active
                              ? "bg-sidebar-accent text-sidebar-primary-foreground"
                              : "text-sidebar-foreground/50 hover:bg-sidebar-accent/40 hover:text-sidebar-foreground"
                          )}
                        >
                          {active && (
                            <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-4 rounded-r-full bg-primary" />
                          )}
                          <item.icon className={cn("w-[18px] h-[18px] flex-shrink-0", active && "text-primary")} />
                          {sidebarOpen && (
                            <>
                              <span className="whitespace-nowrap flex-1">{item.label}</span>
                              {item.badge && (
                                <span className={cn(
                                  "text-[9px] font-bold px-1.5 py-0.5 rounded-full",
                                  item.badge === "IA"
                                    ? "gradient-primary text-primary-foreground"
                                    : "bg-primary/20 text-primary"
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

        {/* User */}
        {sidebarOpen && (
          <div className="mx-2 mb-2 p-3 rounded-xl bg-sidebar-accent/20">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg gradient-primary flex items-center justify-center text-primary-foreground text-xs font-bold flex-shrink-0">
                M
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-xs font-semibold text-sidebar-foreground truncate">Makira Admin</p>
                <p className="text-[10px] text-sidebar-foreground/40 capitalize font-medium">{role === "manager" ? "Gestor" : role === "teacher" ? "Docente" : "Estudante"}</p>
              </div>
            </div>
          </div>
        )}

        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="hidden lg:flex items-center justify-center h-10 border-t border-sidebar-border/30 text-sidebar-foreground/30 hover:text-sidebar-foreground/60 transition-colors flex-shrink-0"
        >
          {sidebarOpen ? <ChevronLeft className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
        </button>
      </aside>

      {/* Mobile sidebar drawer */}
      {sidebarOpen && (
        <aside className="fixed top-0 left-0 z-40 h-screen w-[280px] flex flex-col gradient-sidebar lg:hidden animate-slide-in-left">
          <div className="h-14 flex items-center justify-between px-4 flex-shrink-0">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl gradient-primary flex items-center justify-center">
                <Zap className="w-4 h-4 text-primary-foreground" />
              </div>
              <span className="font-display font-bold text-sm text-sidebar-primary-foreground">Makira School</span>
            </div>
            <button onClick={() => setSidebarOpen(false)} className="p-1.5 rounded-lg text-sidebar-foreground/50 hover:text-sidebar-foreground">
              <ChevronLeft className="w-5 h-5" />
            </button>
          </div>
          <nav className="flex-1 py-2 px-2 overflow-y-auto custom-scroll space-y-0.5">
            {filteredGroups.map((group) => (
              <div key={group.label}>
                <p className="px-3 py-2 text-[10px] font-bold uppercase tracking-[0.08em] text-sidebar-foreground/30">{group.label}</p>
                {group.items.map((item) => {
                  const active = location.pathname === item.path;
                  return (
                    <Link
                      key={item.path}
                      to={item.path}
                      onClick={() => setSidebarOpen(false)}
                      className={cn(
                        "flex items-center gap-3 px-3 py-2.5 rounded-xl text-[13px] font-medium transition-all relative",
                        active ? "bg-sidebar-accent text-sidebar-primary-foreground" : "text-sidebar-foreground/50 hover:bg-sidebar-accent/40"
                      )}
                    >
                      {active && <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-4 rounded-r-full bg-primary" />}
                      <item.icon className={cn("w-[18px] h-[18px]", active && "text-primary")} />
                      <span className="flex-1">{item.label}</span>
                      {item.badge && (
                        <span className="text-[9px] font-bold px-1.5 py-0.5 rounded-full bg-primary/20 text-primary">{item.badge}</span>
                      )}
                    </Link>
                  );
                })}
              </div>
            ))}
          </nav>
        </aside>
      )}
    </>
  );
}

import { useLocation, Link } from "react-router-dom";
import { useAppContext } from "./AppLayout";
import { cn } from "@/lib/utils";
import { useState } from "react";
import {
  LayoutDashboard, Users, GraduationCap, BookOpen, ClipboardList,
  CreditCard, MessageSquare, BarChart3, Settings,
  BrainCircuit, Calendar, PenTool, Upload, ChevronLeft,
  ChevronRight, School, UserCog, BookOpenCheck, ChevronDown,
  FileText, Clock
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
      { label: "Assistente IA", icon: BrainCircuit, path: "/ai-assistant", roles: ["student", "teacher"] },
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
          className="fixed inset-0 bg-foreground/30 z-30 lg:hidden glass"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <aside
        className={cn(
          "fixed lg:sticky top-0 left-0 z-40 h-screen flex flex-col gradient-sidebar transition-all duration-300 ease-in-out",
          sidebarOpen ? "w-[270px]" : "w-0 lg:w-[68px]",
          !sidebarOpen && "overflow-hidden lg:overflow-visible"
        )}
      >
        {/* Logo */}
        <div className="h-16 flex items-center px-4 gap-3 flex-shrink-0">
          <div className="w-9 h-9 rounded-xl gradient-accent flex items-center justify-center flex-shrink-0 shadow-glow">
            <GraduationCap className="w-5 h-5 text-primary-foreground" />
          </div>
          {sidebarOpen && (
            <div className="min-w-0">
              <span className="font-display font-bold text-base text-primary-foreground whitespace-nowrap block">
                Makira School
              </span>
              <span className="text-[10px] text-sidebar-foreground/50 block -mt-0.5">Sistema Académico</span>
            </div>
          )}
        </div>

        {/* Nav */}
        <nav className="flex-1 py-2 px-2 overflow-y-auto custom-scroll space-y-0.5">
          {filteredGroups.map((group) => {
            const isCollapsed = collapsedGroups.has(group.label);
            const hasActiveItem = group.items.some((item) => location.pathname === item.path);

            return (
              <div key={group.label} className="mb-1">
                {sidebarOpen ? (
                  <button
                    onClick={() => toggleGroup(group.label)}
                    className={cn(
                      "w-full flex items-center justify-between px-3 py-2 rounded-lg text-[11px] font-semibold uppercase tracking-wider transition-colors",
                      hasActiveItem ? "text-sidebar-accent-foreground" : "text-sidebar-foreground/40 hover:text-sidebar-foreground/60"
                    )}
                  >
                    <div className="flex items-center gap-2">
                      <group.icon className="w-3.5 h-3.5" />
                      <span>{group.label}</span>
                    </div>
                    <ChevronDown
                      className={cn(
                        "w-3 h-3 transition-transform duration-200",
                        isCollapsed && "-rotate-90"
                      )}
                    />
                  </button>
                ) : (
                  <div className="h-px bg-sidebar-border mx-2 my-2" />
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
                            "group flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 relative",
                            active
                              ? "bg-sidebar-accent text-sidebar-accent-foreground shadow-glow"
                              : "text-sidebar-foreground/60 hover:bg-sidebar-accent/40 hover:text-sidebar-foreground"
                          )}
                        >
                          {active && (
                            <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-5 rounded-r-full bg-sidebar-primary" />
                          )}
                          <item.icon className={cn("w-[18px] h-[18px] flex-shrink-0", active && "text-sidebar-primary")} />
                          {sidebarOpen && (
                            <>
                              <span className="whitespace-nowrap flex-1">{item.label}</span>
                              {item.badge && (
                                <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-sidebar-primary text-sidebar-primary-foreground">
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
          <div className="mx-3 mb-2 p-3 rounded-xl bg-sidebar-accent/30 border border-sidebar-border">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg gradient-accent flex items-center justify-center text-primary-foreground text-xs font-bold flex-shrink-0">
                M
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-xs font-semibold text-sidebar-foreground truncate">Makira Admin</p>
                <p className="text-[10px] text-sidebar-foreground/50 capitalize">{role === "manager" ? "Gestor" : role === "teacher" ? "Docente" : "Estudante"}</p>
              </div>
            </div>
          </div>
        )}

        {/* Collapse toggle */}
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="hidden lg:flex items-center justify-center h-11 border-t border-sidebar-border text-sidebar-foreground/40 hover:text-sidebar-foreground transition-colors flex-shrink-0"
        >
          {sidebarOpen ? <ChevronLeft className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
        </button>
      </aside>
    </>
  );
}

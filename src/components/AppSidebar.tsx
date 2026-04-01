import { useLocation, Link } from "react-router-dom";
import { useAppContext } from "./AppLayout";
import { cn } from "@/lib/utils";
import { useState } from "react";
import {
  LayoutDashboard, Users, GraduationCap, BookOpen, ClipboardList,
  CreditCard, FileText, MessageSquare, BarChart3, Settings,
  BrainCircuit, Calendar, PenTool, Upload, ChevronLeft,
  ChevronRight, School, UserCog, BookOpenCheck, ChevronDown
} from "lucide-react";

interface MenuItem {
  label: string;
  icon: any;
  path: string;
  roles: string[];
}

interface MenuGroup {
  label: string;
  items: MenuItem[];
}

const menuGroups: MenuGroup[] = [
  {
    label: "Principal",
    items: [
      { label: "Dashboard", icon: LayoutDashboard, path: "/", roles: ["student", "teacher", "manager"] },
      { label: "Calendário", icon: Calendar, path: "/calendar", roles: ["student", "teacher", "manager"] },
    ],
  },
  {
    label: "Gestão Académica",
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
    items: [
      { label: "Notas", icon: PenTool, path: "/grades", roles: ["student", "teacher", "manager"] },
      { label: "Presenças", icon: Calendar, path: "/attendance", roles: ["student", "teacher", "manager"] },
      { label: "Testes Online", icon: FileText, path: "/exams", roles: ["student", "teacher", "manager"] },
      { label: "Trabalhos", icon: Upload, path: "/assignments", roles: ["student", "teacher", "manager"] },
    ],
  },
  {
    label: "Financeiro",
    items: [
      { label: "Propinas", icon: CreditCard, path: "/payments", roles: ["student", "manager"] },
    ],
  },
  {
    label: "Ferramentas",
    items: [
      { label: "Assistente IA", icon: BrainCircuit, path: "/ai-assistant", roles: ["student", "teacher"] },
      { label: "Mensagens", icon: MessageSquare, path: "/messages", roles: ["student", "teacher", "manager"] },
      { label: "Relatórios", icon: BarChart3, path: "/reports", roles: ["manager"] },
    ],
  },
  {
    label: "Sistema",
    items: [
      { label: "Utilizadores", icon: UserCog, path: "/user-management", roles: ["manager"] },
      { label: "Configurações", icon: Settings, path: "/settings", roles: ["student", "teacher", "manager"] },
    ],
  },
];

export function AppSidebar() {
  const { role, sidebarOpen, setSidebarOpen } = useAppContext();
  const location = useLocation();

  // Filter groups to only show items the role can access, and remove empty groups
  const filteredGroups = menuGroups
    .map((group) => ({
      ...group,
      items: group.items.filter((item) => item.roles.includes(role)),
    }))
    .filter((group) => group.items.length > 0);

  // Track which groups are collapsed (all open by default)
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
          className="fixed inset-0 bg-foreground/20 z-30 lg:hidden glass"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <aside
        className={cn(
          "fixed lg:sticky top-0 left-0 z-40 h-screen flex flex-col bg-sidebar border-r border-sidebar-border transition-all duration-300 ease-in-out",
          sidebarOpen ? "w-64" : "w-0 lg:w-16",
          !sidebarOpen && "overflow-hidden lg:overflow-visible"
        )}
      >
        {/* Logo */}
        <div className="h-16 flex items-center px-4 border-b border-sidebar-border gap-3">
          <div className="w-8 h-8 rounded-lg gradient-primary flex items-center justify-center flex-shrink-0">
            <GraduationCap className="w-5 h-5 text-primary-foreground" />
          </div>
          {sidebarOpen && (
            <span className="font-display font-bold text-lg text-sidebar-foreground whitespace-nowrap">
              Makira School
            </span>
          )}
        </div>

        {/* Nav */}
        <nav className="flex-1 py-3 px-2 overflow-y-auto space-y-1">
          {filteredGroups.map((group) => {
            const isCollapsed = collapsedGroups.has(group.label);
            const hasActiveItem = group.items.some((item) => location.pathname === item.path);

            return (
              <div key={group.label} className="mb-1">
                {/* Group header — only show label when sidebar is open */}
                {sidebarOpen ? (
                  <button
                    onClick={() => toggleGroup(group.label)}
                    className="w-full flex items-center justify-between px-3 py-2 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground/60 hover:text-muted-foreground transition-colors"
                  >
                    <span>{group.label}</span>
                    <ChevronDown
                      className={cn(
                        "w-3.5 h-3.5 transition-transform duration-200",
                        isCollapsed && "-rotate-90"
                      )}
                    />
                  </button>
                ) : (
                  <div className="h-px bg-sidebar-border mx-2 my-2" />
                )}

                {/* Group items */}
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
                          className={cn(
                            "flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200",
                            active
                              ? "bg-sidebar-accent text-sidebar-accent-foreground shadow-card"
                              : "text-sidebar-foreground/70 hover:bg-sidebar-accent/50 hover:text-sidebar-foreground"
                          )}
                        >
                          <item.icon className={cn("w-4.5 h-4.5 flex-shrink-0", active && "text-primary")} />
                          {sidebarOpen && <span className="whitespace-nowrap">{item.label}</span>}
                        </Link>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        {/* Collapse toggle (desktop) */}
        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="hidden lg:flex items-center justify-center h-12 border-t border-sidebar-border text-muted-foreground hover:text-foreground transition-colors"
        >
          {sidebarOpen ? <ChevronLeft className="w-5 h-5" /> : <ChevronRight className="w-5 h-5" />}
        </button>
      </aside>
    </>
  );
}

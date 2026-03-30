import { useLocation, Link } from "react-router-dom";
import { useAppContext } from "./AppLayout";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard, Users, GraduationCap, BookOpen, ClipboardList,
  CreditCard, FileText, MessageSquare, BarChart3, Settings,
  BrainCircuit, Calendar, PenTool, Upload, ChevronLeft,
  ChevronRight, School, UserCog, BookOpenCheck
} from "lucide-react";

const menuItems = [
  { label: "Dashboard", icon: LayoutDashboard, path: "/", roles: ["student", "teacher", "manager"] },
  { label: "Estudantes", icon: Users, path: "/students", roles: ["teacher", "manager"] },
  { label: "Docentes", icon: GraduationCap, path: "/teachers", roles: ["manager"] },
  { label: "Cursos", icon: BookOpen, path: "/courses", roles: ["manager"] },
  { label: "Disciplinas", icon: BookOpenCheck, path: "/subjects", roles: ["teacher", "manager"] },
  { label: "Turmas", icon: School, path: "/classes", roles: ["teacher", "manager"] },
  { label: "Matrículas", icon: ClipboardList, path: "/enrollments", roles: ["manager"] },
  { label: "Notas", icon: PenTool, path: "/grades", roles: ["student", "teacher", "manager"] },
  { label: "Presenças", icon: Calendar, path: "/attendance", roles: ["student", "teacher", "manager"] },
  { label: "Propinas", icon: CreditCard, path: "/payments", roles: ["student", "manager"] },
  { label: "Testes Online", icon: FileText, path: "/exams", roles: ["student", "teacher", "manager"] },
  { label: "Trabalhos", icon: Upload, path: "/assignments", roles: ["student", "teacher", "manager"] },
  { label: "Assistente IA", icon: BrainCircuit, path: "/ai-assistant", roles: ["student", "teacher"] },
  { label: "Mensagens", icon: MessageSquare, path: "/messages", roles: ["student", "teacher", "manager"] },
  { label: "Relatórios", icon: BarChart3, path: "/reports", roles: ["manager"] },
  { label: "Utilizadores", icon: UserCog, path: "/user-management", roles: ["manager"] },
  { label: "Configurações", icon: Settings, path: "/settings", roles: ["student", "teacher", "manager"] },
];

export function AppSidebar() {
  const { role, sidebarOpen, setSidebarOpen } = useAppContext();
  const location = useLocation();
  const filtered = menuItems.filter((item) => item.roles.includes(role));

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
        <nav className="flex-1 py-4 px-2 overflow-y-auto space-y-1">
          {filtered.map((item) => {
            const active = location.pathname === item.path;
            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => {
                  if (window.innerWidth < 1024) setSidebarOpen(false);
                }}
                className={cn(
                  "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200",
                  active
                    ? "bg-sidebar-accent text-sidebar-accent-foreground shadow-card"
                    : "text-sidebar-foreground/70 hover:bg-sidebar-accent/50 hover:text-sidebar-foreground"
                )}
              >
                <item.icon className={cn("w-5 h-5 flex-shrink-0", active && "text-primary")} />
                {sidebarOpen && <span className="whitespace-nowrap">{item.label}</span>}
              </Link>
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

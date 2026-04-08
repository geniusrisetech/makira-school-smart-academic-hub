import { useAppContext } from "./AppLayout";
import { Menu, Bell, Search, Sun, Moon, X } from "lucide-react";
import { useState, useEffect, useRef } from "react";

const notifications = [
  { text: "Nova nota publicada — Matemática", time: "Há 5 min", type: "info" },
  { text: "Trabalho entregue — Ana Silva", time: "Há 30 min", type: "success" },
  { text: "Pagamento pendente — 15.000 MZN", time: "Há 1h", type: "warning" },
  { text: "Teste agendado — Física (15/04)", time: "Há 2h", type: "info" },
];

const typeDot: Record<string, string> = {
  info: "bg-primary",
  success: "bg-success",
  warning: "bg-warning",
};

export function TopBar() {
  const { role, setRole, sidebarOpen, setSidebarOpen } = useAppContext();
  const [dark, setDark] = useState(false);
  const [searchFocused, setSearchFocused] = useState(false);
  const [showNotif, setShowNotif] = useState(false);
  const notifRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (notifRef.current && !notifRef.current.contains(e.target as Node)) setShowNotif(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <header className="h-14 border-b border-border bg-card/80 glass flex items-center px-3 md:px-5 gap-2 sticky top-0 z-20">
      <button
        onClick={() => setSidebarOpen(!sidebarOpen)}
        className="lg:hidden p-2 rounded-xl hover:bg-muted transition-colors text-muted-foreground"
      >
        <Menu className="w-5 h-5" />
      </button>

      {/* Search */}
      <div className={`flex-1 max-w-md hidden sm:flex items-center gap-2 px-3 py-2 rounded-xl border transition-all duration-300 ${searchFocused ? 'border-primary/30 bg-card shadow-glow' : 'border-transparent bg-muted/50'}`}>
        <Search className="w-3.5 h-3.5 text-muted-foreground" />
        <input
          type="text"
          placeholder="Pesquisar..."
          onFocus={() => setSearchFocused(true)}
          onBlur={() => setSearchFocused(false)}
          className="bg-transparent outline-none text-sm flex-1 text-foreground placeholder:text-muted-foreground/60"
        />
        <kbd className="hidden md:inline text-[10px] text-muted-foreground/40 px-1.5 py-0.5 rounded-md border border-border font-mono">⌘K</kbd>
      </div>

      <div className="flex-1 sm:hidden" />

      {/* Role switcher */}
      <div className="hidden sm:flex items-center bg-muted/50 rounded-xl p-0.5 border border-border/50">
        {(["manager", "teacher", "student"] as const).map((r) => (
          <button
            key={r}
            onClick={() => setRole(r)}
            className={`text-[11px] px-3 py-1.5 rounded-lg font-semibold transition-all duration-200 ${
              role === r
                ? "bg-card text-foreground shadow-sm border border-border/50"
                : "text-muted-foreground hover:text-foreground border border-transparent"
            }`}
          >
            {r === "manager" ? "Gestor" : r === "teacher" ? "Docente" : "Estudante"}
          </button>
        ))}
      </div>

      {/* Mobile role switcher - compact */}
      <div className="sm:hidden">
        <select
          value={role}
          onChange={(e) => setRole(e.target.value as any)}
          className="text-[11px] px-2 py-1.5 rounded-lg bg-muted/50 border border-border/50 text-foreground font-semibold"
        >
          <option value="manager">Gestor</option>
          <option value="teacher">Docente</option>
          <option value="student">Estudante</option>
        </select>
      </div>

      <button
        onClick={() => setDark(!dark)}
        className="p-2 rounded-xl hover:bg-muted transition-all duration-200 text-muted-foreground hover:text-foreground"
      >
        {dark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
      </button>

      {/* Notifications */}
      <div className="relative" ref={notifRef}>
        <button
          onClick={() => setShowNotif(!showNotif)}
          className="p-2 rounded-xl hover:bg-muted transition-all duration-200 text-muted-foreground hover:text-foreground relative"
        >
          <Bell className="w-4 h-4" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-primary ring-2 ring-card" />
        </button>

        {showNotif && (
          <div className="absolute right-0 top-full mt-2 w-80 bg-card border border-border rounded-2xl shadow-prominent overflow-hidden animate-scale-in z-50">
            <div className="flex items-center justify-between p-3 border-b border-border">
              <h4 className="font-display font-bold text-sm">Notificações</h4>
              <button onClick={() => setShowNotif(false)} className="p-1 rounded-lg hover:bg-muted text-muted-foreground">
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
            <div className="max-h-64 overflow-y-auto custom-scroll">
              {notifications.map((n, i) => (
                <div key={i} className="flex items-start gap-3 p-3 hover:bg-muted/50 transition-colors cursor-pointer border-b border-border/50 last:border-0">
                  <span className={`w-2 h-2 rounded-full mt-1.5 flex-shrink-0 ${typeDot[n.type]}`} />
                  <div className="min-w-0">
                    <p className="text-sm text-foreground">{n.text}</p>
                    <p className="text-[10px] text-muted-foreground mt-0.5">{n.time}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="p-2 border-t border-border">
              <button className="w-full text-xs text-primary font-semibold py-1.5 rounded-lg hover:bg-primary/5 transition-colors">
                Ver todas
              </button>
            </div>
          </div>
        )}
      </div>

      <div className="w-8 h-8 rounded-xl gradient-primary flex items-center justify-center text-primary-foreground text-xs font-bold shadow-glow cursor-pointer hover:scale-105 transition-transform">
        M
      </div>
    </header>
  );
}

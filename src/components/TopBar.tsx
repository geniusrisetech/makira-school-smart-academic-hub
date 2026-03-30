import { useAppContext } from "./AppLayout";
import { Menu, Bell, Search, Sun, Moon } from "lucide-react";
import { useState, useEffect } from "react";

export function TopBar() {
  const { role, setRole, sidebarOpen, setSidebarOpen } = useAppContext();
  const [dark, setDark] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  const roleLabels = { student: "Estudante", teacher: "Docente", manager: "Gestor" };

  return (
    <header className="h-16 border-b border-border bg-card/80 glass flex items-center px-4 gap-3 sticky top-0 z-20">
      <button
        onClick={() => setSidebarOpen(!sidebarOpen)}
        className="lg:hidden p-2 rounded-lg hover:bg-muted transition-colors text-muted-foreground"
      >
        <Menu className="w-5 h-5" />
      </button>

      {/* Search */}
      <div className="flex-1 max-w-md hidden sm:flex items-center gap-2 px-3 py-2 bg-muted rounded-lg">
        <Search className="w-4 h-4 text-muted-foreground" />
        <input
          type="text"
          placeholder="Pesquisar..."
          className="bg-transparent outline-none text-sm flex-1 text-foreground placeholder:text-muted-foreground"
        />
      </div>

      <div className="flex-1 sm:hidden" />

      {/* Role switcher (demo) */}
      <select
        value={role}
        onChange={(e) => setRole(e.target.value as any)}
        className="text-xs bg-muted border-none rounded-lg px-2 py-1.5 text-foreground font-medium outline-none"
      >
        <option value="manager">Gestor</option>
        <option value="teacher">Docente</option>
        <option value="student">Estudante</option>
      </select>

      <button
        onClick={() => setDark(!dark)}
        className="p-2 rounded-lg hover:bg-muted transition-colors text-muted-foreground"
      >
        {dark ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
      </button>

      <button className="p-2 rounded-lg hover:bg-muted transition-colors text-muted-foreground relative">
        <Bell className="w-5 h-5" />
        <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-destructive" />
      </button>

      {/* Avatar */}
      <div className="w-9 h-9 rounded-full gradient-primary flex items-center justify-center text-primary-foreground text-sm font-bold">
        M
      </div>
    </header>
  );
}

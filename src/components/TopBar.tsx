import { useAppContext } from "./AppLayout";
import { Menu, Bell, Search, Sun, Moon, Sparkles } from "lucide-react";
import { useState, useEffect } from "react";

export function TopBar() {
  const { role, setRole, sidebarOpen, setSidebarOpen } = useAppContext();
  const [dark, setDark] = useState(false);
  const [searchFocused, setSearchFocused] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  return (
    <header className="h-14 border-b border-border bg-card/60 glass flex items-center px-3 md:px-5 gap-2 sticky top-0 z-20">
      <button
        onClick={() => setSidebarOpen(!sidebarOpen)}
        className="lg:hidden p-2 rounded-xl hover:bg-muted transition-colors text-muted-foreground"
      >
        <Menu className="w-5 h-5" />
      </button>

      {/* Search */}
      <div className={`flex-1 max-w-sm hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl border transition-all duration-200 ${searchFocused ? 'border-primary/50 bg-card shadow-glow' : 'border-transparent bg-muted'}`}>
        <Search className="w-3.5 h-3.5 text-muted-foreground" />
        <input
          type="text"
          placeholder="Pesquisar..."
          onFocus={() => setSearchFocused(true)}
          onBlur={() => setSearchFocused(false)}
          className="bg-transparent outline-none text-sm flex-1 text-foreground placeholder:text-muted-foreground"
        />
        <kbd className="hidden md:inline text-[10px] text-muted-foreground/50 px-1.5 py-0.5 rounded border border-border">⌘K</kbd>
      </div>

      <div className="flex-1 sm:hidden" />

      {/* Role switcher */}
      <div className="flex items-center gap-1.5 bg-muted rounded-xl p-0.5">
        {(["manager", "teacher", "student"] as const).map((r) => (
          <button
            key={r}
            onClick={() => setRole(r)}
            className={`text-[11px] px-2.5 py-1.5 rounded-lg font-medium transition-all duration-200 ${
              role === r
                ? "bg-card text-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {r === "manager" ? "Gestor" : r === "teacher" ? "Docente" : "Estudante"}
          </button>
        ))}
      </div>

      <button
        onClick={() => setDark(!dark)}
        className="p-2 rounded-xl hover:bg-muted transition-colors text-muted-foreground"
      >
        {dark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
      </button>

      <button className="p-2 rounded-xl hover:bg-muted transition-colors text-muted-foreground relative">
        <Bell className="w-4 h-4" />
        <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-primary ring-2 ring-card animate-pulse" />
      </button>

      {/* Avatar */}
      <div className="w-8 h-8 rounded-xl gradient-primary flex items-center justify-center text-primary-foreground text-xs font-bold shadow-glow">
        M
      </div>
    </header>
  );
}

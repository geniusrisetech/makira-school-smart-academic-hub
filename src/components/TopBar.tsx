import { useAppContext } from "./AppLayout";
import { Menu, Bell, Search, Sun, Moon, X, Check, Trash2 } from "lucide-react";
import { useState, useEffect, useRef, useCallback } from "react";
import { toast } from "sonner";

interface Notification {
  id: number;
  text: string;
  time: string;
  type: "info" | "success" | "warning";
  read: boolean;
}

const initialNotifications: Notification[] = [
  { id: 1, text: "Nova nota publicada — Matemática", time: "Há 5 min", type: "info", read: false },
  { id: 2, text: "Trabalho entregue — Ana Silva", time: "Há 30 min", type: "success", read: false },
  { id: 3, text: "Pagamento pendente — 15.000 MZN", time: "Há 1h", type: "warning", read: false },
  { id: 4, text: "Teste agendado — Física (15/04)", time: "Há 2h", type: "info", read: false },
];

const typeDot: Record<string, string> = {
  info: "bg-primary",
  success: "bg-success",
  warning: "bg-warning",
};

const typeToast: Record<string, (msg: string) => void> = {
  info: (msg) => toast.info(msg),
  success: (msg) => toast.success(msg),
  warning: (msg) => toast.warning(msg),
};

export function TopBar() {
  const { role, setRole, sidebarOpen, setSidebarOpen } = useAppContext();
  const [dark, setDark] = useState(false);
  const [searchFocused, setSearchFocused] = useState(false);
  const [showNotif, setShowNotif] = useState(false);
  const [notifications, setNotifications] = useState<Notification[]>(initialNotifications);
  const notifRef = useRef<HTMLDivElement>(null);
  const shownToastRef = useRef(false);

  const unreadCount = notifications.filter((n) => !n.read).length;

  // Show toast notifications on first load
  useEffect(() => {
    if (shownToastRef.current) return;
    shownToastRef.current = true;
    const unread = notifications.filter((n) => !n.read);
    if (unread.length > 0) {
      setTimeout(() => {
        toast(`Você tem ${unread.length} notificações não lidas`, {
          description: unread[0].text,
          action: {
            label: "Ver todas",
            onClick: () => setShowNotif(true),
          },
          duration: 6000,
        });
      }, 1500);
    }
  }, []);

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

  const markAsRead = useCallback((id: number) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
    toast.success("Notificação marcada como lida");
  }, []);

  const markAllRead = useCallback(() => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
    toast.success("Todas as notificações marcadas como lidas");
  }, []);

  const removeNotification = useCallback((id: number) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
    toast("Notificação removida");
  }, []);

  const clearAll = useCallback(() => {
    setNotifications([]);
    setShowNotif(false);
    toast("Todas as notificações foram limpas");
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
            onClick={() => {
              setRole(r);
              toast.info(`Perfil alterado para ${r === "manager" ? "Gestor" : r === "teacher" ? "Docente" : "Estudante"}`);
            }}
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

      {/* Mobile role switcher */}
      <div className="sm:hidden">
        <select
          value={role}
          onChange={(e) => {
            const r = e.target.value as any;
            setRole(r);
            toast.info(`Perfil: ${r === "manager" ? "Gestor" : r === "teacher" ? "Docente" : "Estudante"}`);
          }}
          className="text-[11px] px-2 py-1.5 rounded-lg bg-muted/50 border border-border/50 text-foreground font-semibold"
        >
          <option value="manager">Gestor</option>
          <option value="teacher">Docente</option>
          <option value="student">Estudante</option>
        </select>
      </div>

      <button
        onClick={() => {
          setDark(!dark);
          toast(dark ? "Modo claro activado ☀️" : "Modo escuro activado 🌙");
        }}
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
          {unreadCount > 0 && (
            <>
              <span className="absolute top-1 right-1 w-4 h-4 rounded-full bg-destructive text-destructive-foreground text-[9px] font-bold flex items-center justify-center ring-2 ring-card">
                {unreadCount}
              </span>
              <span className="absolute top-1 right-1 w-4 h-4 rounded-full bg-destructive animate-ping opacity-30" />
            </>
          )}
        </button>

        {showNotif && (
          <div className="absolute right-0 top-full mt-2 w-80 sm:w-96 bg-card border border-border rounded-2xl shadow-prominent overflow-hidden animate-scale-in z-50">
            <div className="flex items-center justify-between p-3 border-b border-border">
              <div className="flex items-center gap-2">
                <h4 className="font-display font-bold text-sm">Notificações</h4>
                {unreadCount > 0 && (
                  <span className="text-[10px] font-bold px-1.5 py-0.5 rounded-full bg-destructive/10 text-destructive">
                    {unreadCount} novas
                  </span>
                )}
              </div>
              <div className="flex items-center gap-1">
                {unreadCount > 0 && (
                  <button onClick={markAllRead} className="p-1.5 rounded-lg hover:bg-muted text-muted-foreground" title="Marcar todas como lidas">
                    <Check className="w-3.5 h-3.5" />
                  </button>
                )}
                {notifications.length > 0 && (
                  <button onClick={clearAll} className="p-1.5 rounded-lg hover:bg-muted text-muted-foreground" title="Limpar todas">
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                )}
                <button onClick={() => setShowNotif(false)} className="p-1.5 rounded-lg hover:bg-muted text-muted-foreground">
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
            <div className="max-h-72 overflow-y-auto custom-scroll">
              {notifications.length === 0 ? (
                <div className="p-6 text-center">
                  <Bell className="w-8 h-8 text-muted-foreground/30 mx-auto mb-2" />
                  <p className="text-sm text-muted-foreground">Sem notificações</p>
                </div>
              ) : (
                notifications.map((n) => (
                  <div
                    key={n.id}
                    className={`flex items-start gap-3 p-3 hover:bg-muted/50 transition-colors cursor-pointer border-b border-border/50 last:border-0 group ${
                      !n.read ? "bg-primary/5" : ""
                    }`}
                    onClick={() => {
                      if (!n.read) markAsRead(n.id);
                      typeToast[n.type]?.(n.text);
                    }}
                  >
                    <span className={`w-2 h-2 rounded-full mt-1.5 flex-shrink-0 ${!n.read ? typeDot[n.type] : "bg-muted-foreground/30"}`} />
                    <div className="min-w-0 flex-1">
                      <p className={`text-sm ${!n.read ? "text-foreground font-medium" : "text-muted-foreground"}`}>{n.text}</p>
                      <p className="text-[10px] text-muted-foreground mt-0.5">{n.time}</p>
                    </div>
                    <button
                      onClick={(e) => { e.stopPropagation(); removeNotification(n.id); }}
                      className="p-1 rounded-lg hover:bg-muted text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  </div>
                ))
              )}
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

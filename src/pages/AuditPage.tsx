import { PageHeader } from "@/components/PageComponents";
import { useState } from "react";
import { Activity, Search, Filter, Download, Eye, User, Clock, Shield } from "lucide-react";

const auditLogs = [
  { id: 1, user: "Admin Sistema", action: "Alterou permissões", target: "Prof. João Silva", module: "Utilizadores", timestamp: "2025-04-08 10:30", severity: "high" },
  { id: 2, user: "Maria Financeiro", action: "Emitiu recibo", target: "Estudante #1234", module: "Pagamentos", timestamp: "2025-04-08 09:45", severity: "low" },
  { id: 3, user: "Prof. João Silva", action: "Publicou notas", target: "Turma A - Matemática", module: "Notas", timestamp: "2025-04-08 08:20", severity: "medium" },
  { id: 4, user: "Admin Sistema", action: "Eliminou conta", target: "Utilizador #567", module: "Utilizadores", timestamp: "2025-04-07 17:00", severity: "high" },
  { id: 5, user: "Secretaria Geral", action: "Matriculou estudante", target: "Ana Machel", module: "Matrículas", timestamp: "2025-04-07 14:30", severity: "low" },
  { id: 6, user: "Admin Sistema", action: "Alterou configurações", target: "Sistema", module: "Configurações", timestamp: "2025-04-07 11:00", severity: "high" },
  { id: 7, user: "Prof. Ana Costa", action: "Registou presenças", target: "Turma B - Física", module: "Presenças", timestamp: "2025-04-07 08:00", severity: "low" },
  { id: 8, user: "Maria Financeiro", action: "Gerou relatório", target: "Relatório Mensal", module: "Relatórios", timestamp: "2025-04-06 16:45", severity: "low" },
];

const severityStyle: Record<string, string> = {
  high: "bg-destructive/10 text-destructive",
  medium: "bg-warning/10 text-warning",
  low: "bg-primary/10 text-primary",
};

const stats = [
  { label: "Ações Hoje", value: "47", icon: Activity },
  { label: "Utilizadores Ativos", value: "12", icon: User },
  { label: "Alertas Críticos", value: "3", icon: Shield },
  { label: "Último Backup", value: "06:00", icon: Clock },
];

export default function AuditPage() {
  const [search, setSearch] = useState("");
  const [filterModule, setFilterModule] = useState("all");

  const modules = [...new Set(auditLogs.map(l => l.module))];
  const filtered = auditLogs.filter(l =>
    (filterModule === "all" || l.module === filterModule) &&
    (l.user.toLowerCase().includes(search.toLowerCase()) || l.action.toLowerCase().includes(search.toLowerCase()) || l.target.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="space-y-4 md:space-y-6 animate-fade-in">
      <PageHeader title="Auditoria do Sistema" description="Monitorização de atividades e segurança">
        <button className="px-3 py-2 rounded-xl bg-card border border-border text-sm font-medium flex items-center gap-2 shadow-card hover:shadow-elevated transition-all">
          <Download className="w-4 h-4" /> Exportar
        </button>
      </PageHeader>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 md:gap-3">
        {stats.map((s) => (
          <div key={s.label} className="bg-card border border-border rounded-xl p-3 md:p-4 shadow-card">
            <div className="flex items-center gap-2">
              <div className="p-2 rounded-xl bg-primary/10">
                <s.icon className="w-4 h-4 text-primary" />
              </div>
              <div>
                <p className="text-[10px] text-muted-foreground uppercase font-medium">{s.label}</p>
                <p className="text-lg font-display font-bold text-foreground">{s.value}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-2">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Pesquisar logs..." className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-card border border-border text-sm text-foreground placeholder:text-muted-foreground outline-none focus:ring-2 focus:ring-ring" />
        </div>
        <select value={filterModule} onChange={(e) => setFilterModule(e.target.value)} className="px-3 py-2.5 rounded-xl bg-card border border-border text-sm text-foreground">
          <option value="all">Todos os módulos</option>
          {modules.map(m => <option key={m} value={m}>{m}</option>)}
        </select>
      </div>

      {/* Logs table */}
      <div className="bg-card border border-border rounded-xl shadow-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/30">
                <th className="text-left p-3 font-medium text-muted-foreground text-xs">Data/Hora</th>
                <th className="text-left p-3 font-medium text-muted-foreground text-xs">Utilizador</th>
                <th className="text-left p-3 font-medium text-muted-foreground text-xs hidden sm:table-cell">Ação</th>
                <th className="text-left p-3 font-medium text-muted-foreground text-xs hidden md:table-cell">Alvo</th>
                <th className="text-left p-3 font-medium text-muted-foreground text-xs hidden lg:table-cell">Módulo</th>
                <th className="text-center p-3 font-medium text-muted-foreground text-xs">Nível</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((l) => (
                <tr key={l.id} className="border-b border-border last:border-0 hover:bg-muted/20 transition-colors">
                  <td className="p-3 text-xs text-muted-foreground whitespace-nowrap">{l.timestamp}</td>
                  <td className="p-3 text-xs font-medium text-foreground">{l.user}</td>
                  <td className="p-3 text-xs text-foreground hidden sm:table-cell">{l.action}</td>
                  <td className="p-3 text-xs text-muted-foreground hidden md:table-cell">{l.target}</td>
                  <td className="p-3 hidden lg:table-cell"><span className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-muted text-muted-foreground">{l.module}</span></td>
                  <td className="p-3 text-center"><span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${severityStyle[l.severity]}`}>{l.severity === "high" ? "Alto" : l.severity === "medium" ? "Médio" : "Baixo"}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

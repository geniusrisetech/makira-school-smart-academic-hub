import { PageHeader, DataCard } from "@/components/PageComponents";
import { StatCard } from "@/components/StatCard";
import { useAppContext } from "@/components/AppLayout";
import { useState } from "react";
import {
  Calendar, CheckCircle, XCircle, Clock, Search,
  Filter, Download, Users, AlertTriangle, BarChart3
} from "lucide-react";
import {
  ResponsiveContainer, BarChart, Bar, XAxis, YAxis,
  CartesianGrid, Tooltip
} from "recharts";

// === Data ===
const classAttendance = [
  { id: 1, student: "Ana Maria Silva", date: "10/04/2025", status: "Presente", subject: "Matemática I", time: "08:00" },
  { id: 2, student: "João Pedro Santos", date: "10/04/2025", status: "Falta", subject: "Matemática I", time: "08:00" },
  { id: 3, student: "Maria Fernanda Costa", date: "10/04/2025", status: "Presente", subject: "Matemática I", time: "08:00" },
  { id: 4, student: "Carlos Alberto Mendes", date: "10/04/2025", status: "Justificada", subject: "Programação", time: "10:00" },
  { id: 5, student: "Sofia Beatriz Lopes", date: "10/04/2025", status: "Presente", subject: "Programação", time: "10:00" },
  { id: 6, student: "Pedro Miguel Nunes", date: "10/04/2025", status: "Falta", subject: "Física", time: "14:00" },
  { id: 7, student: "Beatriz Helena Tavares", date: "09/04/2025", status: "Presente", subject: "Inglês Técnico", time: "08:00" },
  { id: 8, student: "Ana Maria Silva", date: "09/04/2025", status: "Presente", subject: "Álgebra Linear", time: "10:00" },
  { id: 9, student: "João Pedro Santos", date: "09/04/2025", status: "Presente", subject: "Álgebra Linear", time: "10:00" },
  { id: 10, student: "Carlos Alberto Mendes", date: "09/04/2025", status: "Falta", subject: "Química Geral", time: "14:00" },
];

const weeklyData = [
  { day: "Seg", presentes: 92, faltas: 8 },
  { day: "Ter", presentes: 88, faltas: 12 },
  { day: "Qua", presentes: 85, faltas: 15 },
  { day: "Qui", presentes: 90, faltas: 10 },
  { day: "Sex", presentes: 87, faltas: 13 },
];

const myAttendance = [
  { subject: "Matemática I", total: 30, present: 28, absent: 1, justified: 1, rate: 93 },
  { subject: "Programação", total: 28, present: 27, absent: 1, justified: 0, rate: 96 },
  { subject: "Física", total: 26, present: 22, absent: 3, justified: 1, rate: 85 },
  { subject: "Inglês Técnico", total: 24, present: 24, absent: 0, justified: 0, rate: 100 },
  { subject: "Álgebra Linear", total: 28, present: 25, absent: 2, justified: 1, rate: 89 },
  { subject: "Química Geral", total: 22, present: 20, absent: 1, justified: 1, rate: 91 },
];

type Tab = "registar" | "historico" | "estatisticas";

export default function AttendancePage() {
  const { role } = useAppContext();
  const [tab, setTab] = useState<Tab>(role === "student" ? "historico" : "registar");
  const [search, setSearch] = useState("");
  const [dateFilter, setDateFilter] = useState("10/04/2025");

  const tabs: { key: Tab; label: string; show: boolean }[] = [
    { key: "registar", label: "Registar Presenças", show: role !== "student" },
    { key: "historico", label: role === "student" ? "As Minhas Presenças" : "Histórico", show: true },
    { key: "estatisticas", label: "Estatísticas", show: role !== "student" },
  ];

  const visibleTabs = tabs.filter((t) => t.show);

  const filtered = classAttendance.filter(
    (a) =>
      a.student.toLowerCase().includes(search.toLowerCase()) &&
      a.date === dateFilter
  );

  const statusIcon = (status: string) => {
    if (status === "Presente") return <CheckCircle className="w-4 h-4 text-success" />;
    if (status === "Falta") return <XCircle className="w-4 h-4 text-destructive" />;
    return <Clock className="w-4 h-4 text-warning" />;
  };

  const statusBadge = (status: string) => {
    const cls =
      status === "Presente"
        ? "bg-success/10 text-success"
        : status === "Falta"
        ? "bg-destructive/10 text-destructive"
        : "bg-warning/10 text-warning";
    return (
      <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium ${cls}`}>
        {statusIcon(status)} {status}
      </span>
    );
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <PageHeader title="Controlo de Presenças" description="Registo e monitorização de assiduidade">
        {role !== "student" && (
          <button className="px-4 py-2 rounded-lg gradient-primary text-primary-foreground text-sm font-medium shadow-card flex items-center gap-2">
            <Calendar className="w-4 h-4" /> Registar Presenças
          </button>
        )}
      </PageHeader>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {role === "student" ? (
          <>
            <StatCard title="Taxa de Presença" value="93%" icon={CheckCircle} variant="success" />
            <StatCard title="Total Aulas" value="158" icon={Calendar} variant="primary" />
            <StatCard title="Faltas" value="8" change="3 justificadas" icon={XCircle} variant="warning" />
            <StatCard title="Disciplina Crítica" value="Física (85%)" icon={AlertTriangle} variant="info" />
          </>
        ) : (
          <>
            <StatCard title="Presença Média" value="88%" icon={CheckCircle} variant="success" />
            <StatCard title="Estudantes Hoje" value="1,089" icon={Users} variant="primary" />
            <StatCard title="Faltas Hoje" value="158" change="12.7%" icon={XCircle} variant="warning" />
            <StatCard title="Justificadas" value="34" icon={Clock} variant="info" />
          </>
        )}
      </div>

      {/* Tabs */}
      <div className="flex gap-1 p-1 bg-muted rounded-xl w-fit">
        {visibleTabs.map((t) => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              tab === t.key
                ? "bg-card text-foreground shadow-card"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* TAB: Registar */}
      {tab === "registar" && role !== "student" && (
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="flex-1 flex items-center gap-2 px-3 py-2.5 bg-card border border-border rounded-lg">
              <Search className="w-4 h-4 text-muted-foreground" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Pesquisar estudante..."
                className="bg-transparent outline-none text-sm flex-1 text-foreground placeholder:text-muted-foreground"
              />
            </div>
            <div className="flex items-center gap-2 px-3 py-2.5 bg-card border border-border rounded-lg">
              <Calendar className="w-4 h-4 text-muted-foreground" />
              <input
                type="text"
                value={dateFilter}
                onChange={(e) => setDateFilter(e.target.value)}
                className="bg-transparent outline-none text-sm text-foreground w-28"
              />
            </div>
          </div>

          <div className="bg-card rounded-xl border border-border shadow-card overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border bg-muted/50">
                    <th className="text-left text-xs font-medium text-muted-foreground px-4 py-3">Estudante</th>
                    <th className="text-left text-xs font-medium text-muted-foreground px-4 py-3">Disciplina</th>
                    <th className="text-left text-xs font-medium text-muted-foreground px-4 py-3 hidden sm:table-cell">Hora</th>
                    <th className="text-left text-xs font-medium text-muted-foreground px-4 py-3">Estado</th>
                    <th className="text-center text-xs font-medium text-muted-foreground px-4 py-3">Ações</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((a) => (
                    <tr key={a.id} className="border-b border-border last:border-0 hover:bg-muted/30 transition-colors">
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full gradient-primary flex items-center justify-center text-primary-foreground text-xs font-bold flex-shrink-0">
                            {a.student.split(" ").map((n) => n[0]).slice(0, 2).join("")}
                          </div>
                          <span className="text-sm font-medium text-foreground">{a.student}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-sm text-foreground">{a.subject}</td>
                      <td className="px-4 py-3 text-sm text-muted-foreground hidden sm:table-cell">{a.time}</td>
                      <td className="px-4 py-3">{statusBadge(a.status)}</td>
                      <td className="px-4 py-3">
                        <div className="flex items-center justify-center gap-1">
                          <button className="p-1.5 rounded-md hover:bg-success/10 text-success transition-colors" title="Presente">
                            <CheckCircle className="w-4 h-4" />
                          </button>
                          <button className="p-1.5 rounded-md hover:bg-destructive/10 text-destructive transition-colors" title="Falta">
                            <XCircle className="w-4 h-4" />
                          </button>
                          <button className="p-1.5 rounded-md hover:bg-warning/10 text-warning transition-colors" title="Justificada">
                            <Clock className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB: Histórico */}
      {tab === "historico" && (
        <div className="space-y-4">
          {role === "student" ? (
            /* Student: personal view per subject */
            <div className="bg-card rounded-xl border border-border shadow-card overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-border bg-muted/50">
                      <th className="text-left text-xs font-medium text-muted-foreground px-4 py-3">Disciplina</th>
                      <th className="text-center text-xs font-medium text-muted-foreground px-4 py-3">Total</th>
                      <th className="text-center text-xs font-medium text-muted-foreground px-4 py-3">Presenças</th>
                      <th className="text-center text-xs font-medium text-muted-foreground px-4 py-3">Faltas</th>
                      <th className="text-center text-xs font-medium text-muted-foreground px-4 py-3 hidden sm:table-cell">Justificadas</th>
                      <th className="text-center text-xs font-medium text-muted-foreground px-4 py-3">Taxa</th>
                    </tr>
                  </thead>
                  <tbody>
                    {myAttendance.map((a, i) => (
                      <tr key={i} className="border-b border-border last:border-0 hover:bg-muted/30 transition-colors">
                        <td className="px-4 py-3 text-sm font-medium text-foreground">{a.subject}</td>
                        <td className="px-4 py-3 text-sm text-center text-foreground">{a.total}</td>
                        <td className="px-4 py-3 text-sm text-center text-success font-medium">{a.present}</td>
                        <td className="px-4 py-3 text-sm text-center text-destructive font-medium">{a.absent}</td>
                        <td className="px-4 py-3 text-sm text-center text-warning font-medium hidden sm:table-cell">{a.justified}</td>
                        <td className="px-4 py-3 text-center">
                          <span className={`inline-flex px-2.5 py-1 rounded-full text-xs font-bold ${
                            a.rate >= 90 ? "bg-success/10 text-success" : a.rate >= 75 ? "bg-warning/10 text-warning" : "bg-destructive/10 text-destructive"
                          }`}>
                            {a.rate}%
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ) : (
            /* Teacher/Manager: full history */
            <div className="space-y-4">
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="flex-1 flex items-center gap-2 px-3 py-2.5 bg-card border border-border rounded-lg">
                  <Search className="w-4 h-4 text-muted-foreground" />
                  <input
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Pesquisar..."
                    className="bg-transparent outline-none text-sm flex-1 text-foreground placeholder:text-muted-foreground"
                  />
                </div>
                <button className="px-4 py-2.5 rounded-lg border border-border bg-card text-sm text-foreground flex items-center gap-2 hover:bg-muted transition-colors">
                  <Download className="w-4 h-4" /> Exportar
                </button>
              </div>

              <div className="bg-card rounded-xl border border-border shadow-card overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-border bg-muted/50">
                        <th className="text-left text-xs font-medium text-muted-foreground px-4 py-3">Estudante</th>
                        <th className="text-left text-xs font-medium text-muted-foreground px-4 py-3">Disciplina</th>
                        <th className="text-left text-xs font-medium text-muted-foreground px-4 py-3 hidden sm:table-cell">Data</th>
                        <th className="text-left text-xs font-medium text-muted-foreground px-4 py-3 hidden md:table-cell">Hora</th>
                        <th className="text-left text-xs font-medium text-muted-foreground px-4 py-3">Estado</th>
                      </tr>
                    </thead>
                    <tbody>
                      {classAttendance.filter((a) => a.student.toLowerCase().includes(search.toLowerCase())).map((a) => (
                        <tr key={a.id} className="border-b border-border last:border-0 hover:bg-muted/30 transition-colors">
                          <td className="px-4 py-3 text-sm font-medium text-foreground">{a.student}</td>
                          <td className="px-4 py-3 text-sm text-foreground">{a.subject}</td>
                          <td className="px-4 py-3 text-sm text-muted-foreground hidden sm:table-cell">{a.date}</td>
                          <td className="px-4 py-3 text-sm text-muted-foreground hidden md:table-cell">{a.time}</td>
                          <td className="px-4 py-3">{statusBadge(a.status)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* TAB: Estatísticas */}
      {tab === "estatisticas" && role !== "student" && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <DataCard title="Presenças por Dia da Semana">
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={weeklyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 13%, 91%)" />
                <XAxis dataKey="day" tick={{ fontSize: 12 }} stroke="hsl(220, 9%, 46%)" />
                <YAxis tick={{ fontSize: 12 }} stroke="hsl(220, 9%, 46%)" />
                <Tooltip />
                <Bar dataKey="presentes" fill="hsl(152, 69%, 41%)" radius={[4, 4, 0, 0]} name="Presentes %" />
                <Bar dataKey="faltas" fill="hsl(0, 72%, 51%)" radius={[4, 4, 0, 0]} name="Faltas %" />
              </BarChart>
            </ResponsiveContainer>
          </DataCard>

          <DataCard title="Disciplinas com Mais Faltas">
            <div className="space-y-3">
              {[
                { subject: "Física", rate: 15, total: 45 },
                { subject: "Química Geral", rate: 12, total: 36 },
                { subject: "Álgebra Linear", rate: 11, total: 33 },
                { subject: "Programação", rate: 8, total: 24 },
                { subject: "Matemática I", rate: 5, total: 15 },
              ].map((d, i) => (
                <div key={i} className="flex items-center gap-3">
                  <span className="text-sm font-medium text-foreground w-32 truncate">{d.subject}</span>
                  <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full bg-destructive/70 transition-all"
                      style={{ width: `${d.rate}%` }}
                    />
                  </div>
                  <span className="text-xs text-muted-foreground w-16 text-right">{d.rate}% ({d.total})</span>
                </div>
              ))}
            </div>
          </DataCard>
        </div>
      )}
    </div>
  );
}

import { PageHeader, DataCard } from "@/components/PageComponents";
import { useAppContext } from "@/components/AppLayout";
import { StatCard } from "@/components/StatCard";
import {
  PenTool, Search, Download, TrendingUp, Award,
  BookOpen, AlertTriangle, Filter
} from "lucide-react";
import { useState } from "react";
import {
  ResponsiveContainer, BarChart, Bar, XAxis, YAxis,
  CartesianGrid, Tooltip, LineChart, Line
} from "recharts";

const myGrades = [
  { subject: "Matemática I", test1: 16, test2: 18, exam: 17, final: 17, status: "Aprovado" },
  { subject: "Programação", test1: 14, test2: 15, exam: 16, final: 15.2, status: "Aprovado" },
  { subject: "Física", test1: 12, test2: 10, exam: 11, final: 11, status: "Aprovado" },
  { subject: "Inglês Técnico", test1: 18, test2: 19, exam: 17, final: 18, status: "Aprovado" },
  { subject: "Álgebra Linear", test1: 8, test2: 9, exam: 7, final: 8, status: "Reprovado" },
  { subject: "Química Geral", test1: 14, test2: 13, exam: 15, final: 14, status: "Aprovado" },
];

const classGrades = [
  { id: 1, student: "Ana Silva", subject: "Matemática I", test1: 16, test2: 18, exam: 17, final: 17, status: "Aprovado" },
  { id: 2, student: "João Santos", subject: "Matemática I", test1: 12, test2: 14, exam: 13, final: 13, status: "Aprovado" },
  { id: 3, student: "Maria Costa", subject: "Matemática I", test1: 18, test2: 19, exam: 20, final: 19.2, status: "Aprovado" },
  { id: 4, student: "Carlos Mendes", subject: "Programação", test1: 8, test2: 9, exam: 7, final: 8, status: "Reprovado" },
  { id: 5, student: "Sofia Lopes", subject: "Programação", test1: 15, test2: 16, exam: 14, final: 15, status: "Aprovado" },
  { id: 6, student: "Pedro Nunes", subject: "Física", test1: 10, test2: 11, exam: 9, final: 10, status: "Aprovado" },
  { id: 7, student: "Beatriz Tavares", subject: "Física", test1: 17, test2: 16, exam: 18, final: 17, status: "Aprovado" },
];

const evolutionData = [
  { sem: "1º Sem 2023", media: 13.5 },
  { sem: "2º Sem 2023", media: 14.2 },
  { sem: "1º Sem 2024", media: 15.1 },
  { sem: "2º Sem 2024", media: 15.8 },
  { sem: "1º Sem 2025", media: 16.4 },
];

const distData = [
  { range: "0-5", count: 8 }, { range: "6-9", count: 35 },
  { range: "10-13", count: 150 }, { range: "14-16", count: 280 },
  { range: "17-18", count: 120 }, { range: "19-20", count: 30 },
];

type Tab = "notas" | "lancamento" | "estatisticas";

export default function GradesPage() {
  const { role } = useAppContext();
  const [tab, setTab] = useState<Tab>("notas");
  const [search, setSearch] = useState("");

  const tabs: { key: Tab; label: string; show: boolean }[] = [
    { key: "notas", label: role === "student" ? "As Minhas Notas" : "Pauta de Notas", show: true },
    { key: "lancamento", label: "Lançar Notas", show: role !== "student" },
    { key: "estatisticas", label: "Estatísticas", show: true },
  ];

  const visibleTabs = tabs.filter((t) => t.show);

  return (
    <div className="space-y-6 animate-fade-in">
      <PageHeader title="Notas e Avaliações" description="Registo e consulta de notas">
        {role !== "student" && (
          <button className="px-4 py-2 rounded-lg gradient-primary text-primary-foreground text-sm font-medium shadow-card flex items-center gap-2">
            <PenTool className="w-4 h-4" /> Lançar Notas
          </button>
        )}
      </PageHeader>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {role === "student" ? (
          <>
            <StatCard title="Média Geral" value="13.9" icon={TrendingUp} variant="primary" />
            <StatCard title="Melhor Nota" value="18 (Inglês)" icon={Award} variant="success" />
            <StatCard title="Disciplinas" value="6" icon={BookOpen} variant="info" />
            <StatCard title="Reprovações" value="1" icon={AlertTriangle} variant="warning" />
          </>
        ) : (
          <>
            <StatCard title="Média Geral" value="14.6" change="+0.4" icon={TrendingUp} variant="primary" />
            <StatCard title="Taxa Aprovação" value="87%" icon={Award} variant="success" />
            <StatCard title="Notas Lançadas" value="847" icon={PenTool} variant="info" />
            <StatCard title="Pendentes" value="32" icon={AlertTriangle} variant="warning" />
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

      {/* TAB: Notas */}
      {tab === "notas" && (
        <div className="space-y-4">
          {role === "student" ? (
            <div className="bg-card rounded-xl border border-border shadow-card overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-border bg-muted/50">
                      <th className="text-left text-xs font-medium text-muted-foreground px-4 py-3">Disciplina</th>
                      <th className="text-center text-xs font-medium text-muted-foreground px-4 py-3">Teste 1</th>
                      <th className="text-center text-xs font-medium text-muted-foreground px-4 py-3">Teste 2</th>
                      <th className="text-center text-xs font-medium text-muted-foreground px-4 py-3">Exame</th>
                      <th className="text-center text-xs font-medium text-muted-foreground px-4 py-3">Final</th>
                      <th className="text-center text-xs font-medium text-muted-foreground px-4 py-3">Estado</th>
                    </tr>
                  </thead>
                  <tbody>
                    {myGrades.map((g, i) => (
                      <tr key={i} className="border-b border-border last:border-0 hover:bg-muted/30 transition-colors">
                        <td className="px-4 py-3 text-sm font-medium text-foreground">{g.subject}</td>
                        <td className="px-4 py-3 text-sm text-center text-foreground">{g.test1}</td>
                        <td className="px-4 py-3 text-sm text-center text-foreground">{g.test2}</td>
                        <td className="px-4 py-3 text-sm text-center text-foreground">{g.exam}</td>
                        <td className="px-4 py-3 text-sm text-center font-bold text-foreground">{g.final}</td>
                        <td className="px-4 py-3 text-center">
                          <span className={`inline-flex px-2.5 py-1 rounded-full text-xs font-medium ${
                            g.status === "Aprovado" ? "bg-success/10 text-success" : "bg-destructive/10 text-destructive"
                          }`}>{g.status}</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ) : (
            <>
              <div className="flex flex-col sm:flex-row gap-3">
                <div className="flex-1 flex items-center gap-2 px-3 py-2.5 bg-card border border-border rounded-lg">
                  <Search className="w-4 h-4 text-muted-foreground" />
                  <input
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Pesquisar estudante ou disciplina..."
                    className="bg-transparent outline-none text-sm flex-1 text-foreground placeholder:text-muted-foreground"
                  />
                </div>
                <button className="px-4 py-2.5 rounded-lg border border-border bg-card text-sm text-foreground flex items-center gap-2 hover:bg-muted transition-colors">
                  <Download className="w-4 h-4" /> Exportar Pauta
                </button>
              </div>

              <div className="bg-card rounded-xl border border-border shadow-card overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-border bg-muted/50">
                        <th className="text-left text-xs font-medium text-muted-foreground px-4 py-3">Estudante</th>
                        <th className="text-left text-xs font-medium text-muted-foreground px-4 py-3">Disciplina</th>
                        <th className="text-center text-xs font-medium text-muted-foreground px-4 py-3">T1</th>
                        <th className="text-center text-xs font-medium text-muted-foreground px-4 py-3">T2</th>
                        <th className="text-center text-xs font-medium text-muted-foreground px-4 py-3">Exame</th>
                        <th className="text-center text-xs font-medium text-muted-foreground px-4 py-3">Final</th>
                        <th className="text-center text-xs font-medium text-muted-foreground px-4 py-3">Estado</th>
                      </tr>
                    </thead>
                    <tbody>
                      {classGrades
                        .filter((g) =>
                          g.student.toLowerCase().includes(search.toLowerCase()) ||
                          g.subject.toLowerCase().includes(search.toLowerCase())
                        )
                        .map((g) => (
                        <tr key={g.id} className="border-b border-border last:border-0 hover:bg-muted/30 transition-colors">
                          <td className="px-4 py-3 text-sm font-medium text-foreground">{g.student}</td>
                          <td className="px-4 py-3 text-sm text-foreground">{g.subject}</td>
                          <td className="px-4 py-3 text-sm text-center text-foreground">{g.test1}</td>
                          <td className="px-4 py-3 text-sm text-center text-foreground">{g.test2}</td>
                          <td className="px-4 py-3 text-sm text-center text-foreground">{g.exam}</td>
                          <td className="px-4 py-3 text-sm text-center font-bold text-foreground">{g.final}</td>
                          <td className="px-4 py-3 text-center">
                            <span className={`inline-flex px-2.5 py-1 rounded-full text-xs font-medium ${
                              g.status === "Aprovado" ? "bg-success/10 text-success" : "bg-destructive/10 text-destructive"
                            }`}>{g.status}</span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </>
          )}
        </div>
      )}

      {/* TAB: Lançamento */}
      {tab === "lancamento" && role !== "student" && (
        <div className="space-y-4">
          <div className="bg-card rounded-xl border border-border shadow-card p-6">
            <h3 className="font-display font-semibold text-foreground mb-4">Lançar Notas</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
              <div>
                <label className="text-xs font-medium text-muted-foreground mb-1 block">Disciplina</label>
                <select className="w-full px-3 py-2 rounded-lg border border-border bg-background text-sm text-foreground outline-none focus:ring-2 focus:ring-ring">
                  <option>Matemática I</option>
                  <option>Programação</option>
                  <option>Física</option>
                  <option>Inglês Técnico</option>
                </select>
              </div>
              <div>
                <label className="text-xs font-medium text-muted-foreground mb-1 block">Tipo de Avaliação</label>
                <select className="w-full px-3 py-2 rounded-lg border border-border bg-background text-sm text-foreground outline-none focus:ring-2 focus:ring-ring">
                  <option>Teste 1</option>
                  <option>Teste 2</option>
                  <option>Exame Final</option>
                  <option>Trabalho</option>
                </select>
              </div>
            </div>

            <div className="bg-muted/50 rounded-lg p-4 space-y-3">
              {["Ana Silva", "João Santos", "Maria Costa", "Carlos Mendes"].map((name, i) => (
                <div key={i} className="flex items-center gap-4">
                  <div className="w-8 h-8 rounded-full gradient-primary flex items-center justify-center text-primary-foreground text-xs font-bold flex-shrink-0">
                    {name.split(" ").map((n) => n[0]).join("")}
                  </div>
                  <span className="text-sm font-medium text-foreground flex-1">{name}</span>
                  <input
                    type="number"
                    min="0"
                    max="20"
                    placeholder="0-20"
                    className="w-20 px-3 py-1.5 rounded-lg border border-border bg-background text-sm text-foreground text-center outline-none focus:ring-2 focus:ring-ring"
                  />
                </div>
              ))}
            </div>

            <button className="mt-4 px-6 py-2.5 rounded-lg gradient-primary text-primary-foreground text-sm font-medium shadow-card">
              Guardar Notas
            </button>
          </div>
        </div>
      )}

      {/* TAB: Estatísticas */}
      {tab === "estatisticas" && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <DataCard title={role === "student" ? "Evolução da Minha Média" : "Evolução da Média Institucional"}>
            <ResponsiveContainer width="100%" height={280}>
              <LineChart data={evolutionData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 13%, 91%)" />
                <XAxis dataKey="sem" tick={{ fontSize: 11 }} stroke="hsl(220, 9%, 46%)" />
                <YAxis domain={[10, 20]} tick={{ fontSize: 12 }} stroke="hsl(220, 9%, 46%)" />
                <Tooltip />
                <Line type="monotone" dataKey="media" stroke="hsl(225, 73%, 57%)" strokeWidth={2.5} dot={{ fill: "hsl(225, 73%, 57%)", r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </DataCard>

          <DataCard title="Distribuição de Notas">
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={distData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 13%, 91%)" />
                <XAxis dataKey="range" tick={{ fontSize: 12 }} stroke="hsl(220, 9%, 46%)" />
                <YAxis tick={{ fontSize: 12 }} stroke="hsl(220, 9%, 46%)" />
                <Tooltip />
                <Bar dataKey="count" fill="hsl(260, 50%, 60%)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </DataCard>
        </div>
      )}
    </div>
  );
}

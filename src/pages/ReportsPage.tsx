import { PageHeader, DataCard } from "@/components/PageComponents";
import { StatCard } from "@/components/StatCard";
import { Users, TrendingUp, CreditCard, BookOpen, Download, Filter } from "lucide-react";
import { useState } from "react";
import {
  ResponsiveContainer, BarChart, Bar, XAxis, YAxis,
  CartesianGrid, Tooltip, LineChart, Line, PieChart, Pie, Cell
} from "recharts";

const monthlyData = [
  { month: "Set", matriculas: 120, pagamentos: 95 },
  { month: "Out", matriculas: 45, pagamentos: 110 },
  { month: "Nov", matriculas: 12, pagamentos: 108 },
  { month: "Dez", matriculas: 5, pagamentos: 102 },
  { month: "Jan", matriculas: 8, pagamentos: 98 },
  { month: "Fev", matriculas: 3, pagamentos: 105 },
  { month: "Mar", matriculas: 15, pagamentos: 112 },
];

const gradeDistribution = [
  { range: "0-5", count: 12 }, { range: "6-9", count: 45 },
  { range: "10-13", count: 180 }, { range: "14-16", count: 320 },
  { range: "17-18", count: 150 }, { range: "19-20", count: 40 },
];

const coursePie = [
  { name: "Eng. Informática", value: 320, color: "hsl(225, 73%, 57%)" },
  { name: "Gestão", value: 185, color: "hsl(260, 50%, 60%)" },
  { name: "Direito", value: 240, color: "hsl(152, 69%, 41%)" },
  { name: "Medicina", value: 110, color: "hsl(38, 92%, 50%)" },
  { name: "Outros", value: 392, color: "hsl(199, 89%, 48%)" },
];

const revenueData = [
  { month: "Set", receita: 920000 },
  { month: "Out", receita: 850000 },
  { month: "Nov", receita: 890000 },
  { month: "Dez", receita: 780000 },
  { month: "Jan", receita: 900000 },
  { month: "Fev", receita: 870000 },
  { month: "Mar", receita: 940000 },
];

type Tab = "geral" | "academico" | "financeiro";

export default function ReportsPage() {
  const [tab, setTab] = useState<Tab>("geral");

  return (
    <div className="space-y-6 animate-fade-in">
      <PageHeader title="Relatórios e Análises" description="Estatísticas e métricas da instituição">
        <button className="px-4 py-2 rounded-lg border border-border bg-card text-sm text-foreground flex items-center gap-2 hover:bg-muted transition-colors">
          <Download className="w-4 h-4" /> Exportar Relatório
        </button>
      </PageHeader>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Total Estudantes" value="1.247" change="+3.2% vs semestre" icon={Users} variant="primary" />
        <StatCard title="Taxa de Aprovação" value="87%" change="+2.1%" icon={TrendingUp} variant="success" />
        <StatCard title="Receita Mensal" value="940.000 MT" icon={CreditCard} variant="info" />
        <StatCard title="Cursos Ativos" value="24" icon={BookOpen} variant="default" />
      </div>

      {/* Tabs */}
      <div className="flex gap-1 p-1 bg-muted rounded-xl w-fit">
        {(["geral", "academico", "financeiro"] as Tab[]).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              tab === t ? "bg-card text-foreground shadow-card" : "text-muted-foreground hover:text-foreground"
            }`}
          >
            {t === "geral" ? "Visão Geral" : t === "academico" ? "Académico" : "Financeiro"}
          </button>
        ))}
      </div>

      {tab === "geral" && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <DataCard title="Matrículas & Pagamentos Mensais">
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={monthlyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 13%, 91%)" />
                <XAxis dataKey="month" tick={{ fontSize: 12 }} stroke="hsl(220, 9%, 46%)" />
                <YAxis tick={{ fontSize: 12 }} stroke="hsl(220, 9%, 46%)" />
                <Tooltip />
                <Bar dataKey="matriculas" fill="hsl(225, 73%, 57%)" radius={[4, 4, 0, 0]} name="Matrículas" />
                <Bar dataKey="pagamentos" fill="hsl(260, 50%, 60%)" radius={[4, 4, 0, 0]} name="Pagamentos" />
              </BarChart>
            </ResponsiveContainer>
          </DataCard>

          <DataCard title="Estudantes por Curso">
            <ResponsiveContainer width="100%" height={240}>
              <PieChart>
                <Pie data={coursePie} cx="50%" cy="50%" innerRadius={55} outerRadius={80} dataKey="value" paddingAngle={3}>
                  {coursePie.map((entry, i) => (
                    <Cell key={i} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="flex flex-wrap justify-center gap-3 mt-2">
              {coursePie.map((p) => (
                <div key={p.name} className="flex items-center gap-1.5 text-xs text-muted-foreground">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ background: p.color }} />
                  {p.name}
                </div>
              ))}
            </div>
          </DataCard>
        </div>
      )}

      {tab === "academico" && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <DataCard title="Distribuição de Notas">
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={gradeDistribution}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 13%, 91%)" />
                <XAxis dataKey="range" tick={{ fontSize: 12 }} stroke="hsl(220, 9%, 46%)" />
                <YAxis tick={{ fontSize: 12 }} stroke="hsl(220, 9%, 46%)" />
                <Tooltip />
                <Bar dataKey="count" fill="hsl(152, 69%, 41%)" radius={[4, 4, 0, 0]} name="Estudantes" />
              </BarChart>
            </ResponsiveContainer>
          </DataCard>

          <DataCard title="Top Disciplinas por Média">
            <div className="space-y-3">
              {[
                { subject: "Inglês Técnico", avg: 16.8 },
                { subject: "Matemática I", avg: 15.4 },
                { subject: "Programação", avg: 14.9 },
                { subject: "Química Geral", avg: 14.2 },
                { subject: "Álgebra Linear", avg: 13.1 },
                { subject: "Física", avg: 12.5 },
              ].map((d, i) => (
                <div key={i} className="flex items-center gap-3">
                  <span className="text-xs font-bold text-muted-foreground w-5">{i + 1}.</span>
                  <span className="text-sm font-medium text-foreground flex-1">{d.subject}</span>
                  <div className="w-32 h-2 bg-muted rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full gradient-primary transition-all"
                      style={{ width: `${(d.avg / 20) * 100}%` }}
                    />
                  </div>
                  <span className="text-sm font-bold text-foreground w-10 text-right">{d.avg}</span>
                </div>
              ))}
            </div>
          </DataCard>
        </div>
      )}

      {tab === "financeiro" && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <DataCard title="Receita Mensal (MT)">
            <ResponsiveContainer width="100%" height={280}>
              <LineChart data={revenueData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 13%, 91%)" />
                <XAxis dataKey="month" tick={{ fontSize: 12 }} stroke="hsl(220, 9%, 46%)" />
                <YAxis tick={{ fontSize: 12 }} stroke="hsl(220, 9%, 46%)" tickFormatter={(v) => `${(v / 1000).toFixed(0)}k`} />
                <Tooltip formatter={(v: number) => [`${v.toLocaleString()} MT`, "Receita"]} />
                <Line type="monotone" dataKey="receita" stroke="hsl(225, 73%, 57%)" strokeWidth={2.5} dot={{ fill: "hsl(225, 73%, 57%)", r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </DataCard>

          <DataCard title="Resumo Financeiro">
            <div className="space-y-4">
              {[
                { label: "Receita Total (2025)", value: "5.640.000 MT", color: "text-success" },
                { label: "Propinas Pendentes", value: "135.000 MT", color: "text-warning" },
                { label: "Propinas Atrasadas", value: "105.000 MT", color: "text-destructive" },
                { label: "Taxa de Cobrança", value: "88%", color: "text-primary" },
                { label: "Crescimento vs 2024", value: "+12%", color: "text-success" },
              ].map((item, i) => (
                <div key={i} className="flex items-center justify-between py-2 border-b border-border last:border-0">
                  <span className="text-sm text-muted-foreground">{item.label}</span>
                  <span className={`text-sm font-bold ${item.color}`}>{item.value}</span>
                </div>
              ))}
            </div>
          </DataCard>
        </div>
      )}
    </div>
  );
}

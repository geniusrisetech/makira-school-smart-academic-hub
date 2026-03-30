import { PageHeader } from "@/components/PageComponents";
import { BarChart3 } from "lucide-react";
import { StatCard } from "@/components/StatCard";
import { Users, TrendingUp, CreditCard, BookOpen } from "lucide-react";
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, LineChart, Line } from "recharts";
import { DataCard } from "@/components/PageComponents";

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

export default function ReportsPage() {
  return (
    <div className="space-y-6 animate-fade-in">
      <PageHeader title="Relatórios e Análises" description="Estatísticas e métricas da instituição" />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Total Estudantes" value="1,247" change="+3.2% vs semestre anterior" icon={Users} variant="primary" />
        <StatCard title="Taxa de Aprovação" value="87%" change="+2.1%" icon={TrendingUp} variant="success" />
        <StatCard title="Receita Mensal" value="56.1M Kz" icon={CreditCard} variant="info" />
        <StatCard title="Cursos Ativos" value="24" icon={BookOpen} variant="default" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <DataCard title="Matrículas & Pagamentos Mensais">
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={monthlyData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 13%, 91%)" />
              <XAxis dataKey="month" tick={{ fontSize: 12 }} stroke="hsl(220, 9%, 46%)" />
              <YAxis tick={{ fontSize: 12 }} stroke="hsl(220, 9%, 46%)" />
              <Tooltip />
              <Bar dataKey="matriculas" fill="hsl(225, 73%, 57%)" radius={[4, 4, 0, 0]} />
              <Bar dataKey="pagamentos" fill="hsl(260, 50%, 60%)" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </DataCard>

        <DataCard title="Distribuição de Notas">
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={gradeDistribution}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 13%, 91%)" />
              <XAxis dataKey="range" tick={{ fontSize: 12 }} stroke="hsl(220, 9%, 46%)" />
              <YAxis tick={{ fontSize: 12 }} stroke="hsl(220, 9%, 46%)" />
              <Tooltip />
              <Bar dataKey="count" fill="hsl(152, 69%, 41%)" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </DataCard>
      </div>
    </div>
  );
}

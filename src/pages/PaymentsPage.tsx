import { PageHeader, DataCard } from "@/components/PageComponents";
import { useAppContext } from "@/components/AppLayout";
import {
  CreditCard, Search, Download, AlertTriangle, CheckCircle,
  Clock, Plus, Receipt, FileText, TrendingUp
} from "lucide-react";
import { useState } from "react";
import { StatCard } from "@/components/StatCard";
import {
  ResponsiveContainer, BarChart, Bar, XAxis, YAxis,
  CartesianGrid, Tooltip, PieChart, Pie, Cell
} from "recharts";

const payments = [
  { id: 1, student: "Ana Silva", amount: "7.500", month: "Março 2025", status: "Pago", date: "05/03/2025", method: "Depósito" },
  { id: 2, student: "João Santos", amount: "7.500", month: "Março 2025", status: "Pendente", date: "-", method: "-" },
  { id: 3, student: "Maria Costa", amount: "7.500", month: "Março 2025", status: "Pago", date: "02/03/2025", method: "M-Pesa" },
  { id: 4, student: "Carlos Mendes", amount: "7.500", month: "Fevereiro 2025", status: "Atrasado", date: "-", method: "-" },
  { id: 5, student: "Sofia Lopes", amount: "7.500", month: "Março 2025", status: "Pago", date: "10/03/2025", method: "Transferência" },
  { id: 6, student: "Pedro Nunes", amount: "7.500", month: "Março 2025", status: "Atrasado", date: "-", method: "-" },
  { id: 7, student: "Beatriz Tavares", amount: "7.500", month: "Março 2025", status: "Pago", date: "08/03/2025", method: "Numerário" },
  { id: 8, student: "Luís Machado", amount: "7.500", month: "Março 2025", status: "Pendente", date: "-", method: "-" },
];

const monthlyRevenue = [
  { month: "Out", valor: 850000 },
  { month: "Nov", valor: 920000 },
  { month: "Dez", valor: 780000 },
  { month: "Jan", valor: 900000 },
  { month: "Fev", valor: 870000 },
  { month: "Mar", valor: 940000 },
];

const statusPie = [
  { name: "Pago", value: 68, color: "hsl(152, 69%, 41%)" },
  { name: "Pendente", value: 18, color: "hsl(38, 92%, 50%)" },
  { name: "Atrasado", value: 14, color: "hsl(0, 72%, 51%)" },
];

const myPayments = [
  { month: "Março 2025", amount: "7.500", status: "Pago", date: "05/03/2025", receipt: "#R-2025-0312" },
  { month: "Fevereiro 2025", amount: "7.500", status: "Pago", date: "03/02/2025", receipt: "#R-2025-0198" },
  { month: "Janeiro 2025", amount: "7.500", status: "Pago", date: "05/01/2025", receipt: "#R-2025-0045" },
  { month: "Dezembro 2024", amount: "7.500", status: "Pago", date: "02/12/2024", receipt: "#R-2024-1102" },
  { month: "Novembro 2024", amount: "7.500", status: "Pago", date: "04/11/2024", receipt: "#R-2024-0987" },
];

type Tab = "pagamentos" | "recibos" | "relatorios";

export default function PaymentsPage() {
  const { role } = useAppContext();
  const [tab, setTab] = useState<Tab>("pagamentos");
  const [search, setSearch] = useState("");

  const filtered = payments.filter((p) => p.student.toLowerCase().includes(search.toLowerCase()));

  const tabs: { key: Tab; label: string; show: boolean }[] = [
    { key: "pagamentos", label: role === "student" ? "As Minhas Propinas" : "Pagamentos", show: true },
    { key: "recibos", label: "Recibos", show: true },
    { key: "relatorios", label: "Relatório Financeiro", show: role === "manager" },
  ];

  const visibleTabs = tabs.filter((t) => t.show);

  return (
    <div className="space-y-6 animate-fade-in">
      <PageHeader title="Propinas e Pagamentos" description="Controlo de mensalidades e pagamentos">
        {role === "manager" && (
          <button className="px-4 py-2 rounded-lg gradient-primary text-primary-foreground text-sm font-medium shadow-card flex items-center gap-2">
            <Plus className="w-4 h-4" /> Registar Pagamento
          </button>
        )}
      </PageHeader>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {role === "student" ? (
          <>
            <StatCard title="Situação" value="Em Dia" icon={CheckCircle} variant="success" />
            <StatCard title="Próxima Propina" value="7.500 MT" change="Abr 2025" icon={Clock} variant="primary" />
            <StatCard title="Total Pago (2025)" value="22.500 MT" icon={CreditCard} variant="info" />
            <StatCard title="Meses Pagos" value="3/12" icon={TrendingUp} variant="default" />
          </>
        ) : (
          <>
            <StatCard title="Total Recebido" value="5.640.000 MT" icon={CheckCircle} variant="success" />
            <StatCard title="Pendentes" value="18" change="135.000 MT" icon={Clock} variant="warning" />
            <StatCard title="Atrasados" value="14" change="105.000 MT" icon={AlertTriangle} variant="info" />
            <StatCard title="Receita Mensal" value="940.000 MT" change="+8%" icon={TrendingUp} variant="primary" />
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

      {/* TAB: Pagamentos */}
      {tab === "pagamentos" && (
        <div className="space-y-4">
          {role === "student" ? (
            <div className="bg-card rounded-xl border border-border shadow-card overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-border bg-muted/50">
                      <th className="text-left text-xs font-medium text-muted-foreground px-4 py-3">Mês</th>
                      <th className="text-left text-xs font-medium text-muted-foreground px-4 py-3">Valor</th>
                      <th className="text-left text-xs font-medium text-muted-foreground px-4 py-3">Data Pagamento</th>
                      <th className="text-left text-xs font-medium text-muted-foreground px-4 py-3">Estado</th>
                      <th className="text-left text-xs font-medium text-muted-foreground px-4 py-3">Recibo</th>
                    </tr>
                  </thead>
                  <tbody>
                    {myPayments.map((p, i) => (
                      <tr key={i} className="border-b border-border last:border-0 hover:bg-muted/30 transition-colors">
                        <td className="px-4 py-3 text-sm font-medium text-foreground">{p.month}</td>
                        <td className="px-4 py-3 text-sm font-semibold text-foreground">{p.amount} MT</td>
                        <td className="px-4 py-3 text-sm text-muted-foreground">{p.date}</td>
                        <td className="px-4 py-3">
                          <span className="inline-flex px-2.5 py-1 rounded-full text-xs font-medium bg-success/10 text-success">
                            {p.status}
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          <button className="text-xs text-primary hover:underline flex items-center gap-1">
                            <Receipt className="w-3 h-3" /> {p.receipt}
                          </button>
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
                    placeholder="Pesquisar por estudante..."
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
                        <th className="text-left text-xs font-medium text-muted-foreground px-4 py-3">Mês</th>
                        <th className="text-left text-xs font-medium text-muted-foreground px-4 py-3">Valor</th>
                        <th className="text-left text-xs font-medium text-muted-foreground px-4 py-3 hidden sm:table-cell">Método</th>
                        <th className="text-left text-xs font-medium text-muted-foreground px-4 py-3 hidden sm:table-cell">Data</th>
                        <th className="text-left text-xs font-medium text-muted-foreground px-4 py-3">Estado</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filtered.map((p) => (
                        <tr key={p.id} className="border-b border-border last:border-0 hover:bg-muted/30 transition-colors">
                          <td className="px-4 py-3 text-sm font-medium text-foreground">{p.student}</td>
                          <td className="px-4 py-3 text-sm text-foreground">{p.month}</td>
                          <td className="px-4 py-3 text-sm font-semibold text-foreground">{p.amount} MT</td>
                          <td className="px-4 py-3 text-sm text-muted-foreground hidden sm:table-cell">{p.method}</td>
                          <td className="px-4 py-3 text-sm text-muted-foreground hidden sm:table-cell">{p.date}</td>
                          <td className="px-4 py-3">
                            <span className={`inline-flex px-2.5 py-1 rounded-full text-xs font-medium ${
                              p.status === "Pago" ? "bg-success/10 text-success" :
                              p.status === "Pendente" ? "bg-warning/10 text-warning" :
                              "bg-destructive/10 text-destructive"
                            }`}>{p.status}</span>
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

      {/* TAB: Recibos */}
      {tab === "recibos" && (
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {(role === "student" ? myPayments : payments.filter((p) => p.status === "Pago")).map((p, i) => (
              <div key={i} className="bg-card rounded-xl border border-border shadow-card p-5 hover:shadow-elevated transition-all">
                <div className="flex items-start justify-between mb-3">
                  <div className="p-2.5 rounded-lg bg-success/10">
                    <Receipt className="w-5 h-5 text-success" />
                  </div>
                  <span className="text-xs text-muted-foreground">{"receipt" in p ? p.receipt : `#R-${p.id}`}</span>
                </div>
                <h3 className="font-display font-bold text-foreground">
                  {"student" in p ? p.student : p.month}
                </h3>
                <p className="text-sm text-muted-foreground mt-1">{"month" in p ? p.month : ""}</p>
                <div className="flex items-center justify-between mt-4 pt-3 border-t border-border">
                  <span className="text-lg font-bold text-foreground">
                    {"amount" in p ? `${p.amount} MT` : ""}
                  </span>
                  <button className="text-xs text-primary hover:underline flex items-center gap-1">
                    <Download className="w-3 h-3" /> Download
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB: Relatório Financeiro */}
      {tab === "relatorios" && role === "manager" && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <DataCard title="Receita Mensal (MT)">
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={monthlyRevenue}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 13%, 91%)" />
                <XAxis dataKey="month" tick={{ fontSize: 12 }} stroke="hsl(220, 9%, 46%)" />
                <YAxis tick={{ fontSize: 12 }} stroke="hsl(220, 9%, 46%)" tickFormatter={(v) => `${(v / 1000).toFixed(0)}k`} />
                <Tooltip formatter={(v: number) => [`${v.toLocaleString()} MT`, "Receita"]} />
                <Bar dataKey="valor" fill="hsl(225, 73%, 57%)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </DataCard>

          <DataCard title="Estado dos Pagamentos">
            <ResponsiveContainer width="100%" height={240}>
              <PieChart>
                <Pie data={statusPie} cx="50%" cy="50%" innerRadius={55} outerRadius={80} dataKey="value" paddingAngle={4}>
                  {statusPie.map((entry, i) => (
                    <Cell key={i} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="flex justify-center gap-4 mt-2">
              {statusPie.map((p) => (
                <div key={p.name} className="flex items-center gap-1.5 text-xs text-muted-foreground">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ background: p.color }} />
                  {p.name} ({p.value}%)
                </div>
              ))}
            </div>
          </DataCard>
        </div>
      )}
    </div>
  );
}

import { PageHeader } from "@/components/PageComponents";
import { CreditCard, Search, Filter, Download, AlertTriangle, CheckCircle, Clock } from "lucide-react";
import { useState } from "react";
import { StatCard } from "@/components/StatCard";

const payments = [
  { id: 1, student: "Ana Silva", amount: "45.000 Kz", month: "Março 2025", status: "Pago", date: "05/03/2025" },
  { id: 2, student: "João Santos", amount: "45.000 Kz", month: "Março 2025", status: "Pendente", date: "-" },
  { id: 3, student: "Maria Costa", amount: "45.000 Kz", month: "Março 2025", status: "Pago", date: "02/03/2025" },
  { id: 4, student: "Carlos Mendes", amount: "45.000 Kz", month: "Fevereiro 2025", status: "Atrasado", date: "-" },
  { id: 5, student: "Sofia Lopes", amount: "45.000 Kz", month: "Março 2025", status: "Pago", date: "10/03/2025" },
  { id: 6, student: "Pedro Nunes", amount: "45.000 Kz", month: "Março 2025", status: "Atrasado", date: "-" },
];

export default function PaymentsPage() {
  const [search, setSearch] = useState("");
  const filtered = payments.filter((p) => p.student.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="space-y-6 animate-fade-in">
      <PageHeader title="Propinas e Pagamentos" description="Controlo de mensalidades e pagamentos">
        <button className="px-4 py-2 rounded-lg gradient-primary text-primary-foreground text-sm font-medium shadow-card flex items-center gap-2">
          <CreditCard className="w-4 h-4" /> Registar Pagamento
        </button>
      </PageHeader>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard title="Total Recebido" value="2.250.000 Kz" icon={CheckCircle} variant="success" />
        <StatCard title="Pendentes" value="12" change="540.000 Kz" icon={Clock} variant="warning" />
        <StatCard title="Atrasados" value="8" change="360.000 Kz" icon={AlertTriangle} variant="info" />
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="flex-1 flex items-center gap-2 px-3 py-2.5 bg-card border border-border rounded-lg">
          <Search className="w-4 h-4 text-muted-foreground" />
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Pesquisar por estudante..." className="bg-transparent outline-none text-sm flex-1 text-foreground placeholder:text-muted-foreground" />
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
                <th className="text-left text-xs font-medium text-muted-foreground px-4 py-3">Data</th>
                <th className="text-left text-xs font-medium text-muted-foreground px-4 py-3">Estado</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((p) => (
                <tr key={p.id} className="border-b border-border last:border-0 hover:bg-muted/30 transition-colors">
                  <td className="px-4 py-3 text-sm font-medium text-foreground">{p.student}</td>
                  <td className="px-4 py-3 text-sm text-foreground">{p.month}</td>
                  <td className="px-4 py-3 text-sm font-semibold text-foreground">{p.amount}</td>
                  <td className="px-4 py-3 text-sm text-muted-foreground">{p.date}</td>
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
    </div>
  );
}

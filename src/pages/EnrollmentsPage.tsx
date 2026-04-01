import { PageHeader } from "@/components/PageComponents";
import { useState } from "react";
import { ClipboardList, Search, Plus, CheckCircle2, Clock, XCircle, FileText, BarChart3 } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const enrollments = [
  { id: 1, student: "Ana Machel", course: "Eng. Informática", year: "1º Ano", date: "2025-02-10", status: "Confirmada", payment: "Pago" },
  { id: 2, student: "Carlos Mondlane", course: "Eng. Civil", year: "2º Ano", date: "2025-02-12", status: "Confirmada", payment: "Pago" },
  { id: 3, student: "Diana Chissano", course: "Gestão de Empresas", year: "1º Ano", date: "2025-02-15", status: "Pendente", payment: "Parcial" },
  { id: 4, student: "Eduardo Guebuza", course: "Direito", year: "3º Ano", date: "2025-02-18", status: "Confirmada", payment: "Pago" },
  { id: 5, student: "Fátima Nhaca", course: "Eng. Informática", year: "1º Ano", date: "2025-03-01", status: "Pendente", payment: "Em falta" },
  { id: 6, student: "Gabriel Sitoe", course: "Eng. Civil", year: "1º Ano", date: "2025-03-05", status: "Cancelada", payment: "Reembolsado" },
  { id: 7, student: "Helena Tembe", course: "Gestão de Empresas", year: "2º Ano", date: "2025-03-08", status: "Confirmada", payment: "Pago" },
  { id: 8, student: "Isaac Mabunda", course: "Eng. Informática", year: "2º Ano", date: "2025-03-10", status: "Pendente", payment: "Parcial" },
];

const statusIcon = { Confirmada: CheckCircle2, Pendente: Clock, Cancelada: XCircle };
const statusColor = { Confirmada: "text-success", Pendente: "text-warning", Cancelada: "text-destructive" };
const paymentColor: Record<string, string> = { Pago: "bg-success/10 text-success", Parcial: "bg-warning/10 text-warning", "Em falta": "bg-destructive/10 text-destructive", Reembolsado: "bg-muted text-muted-foreground" };

export default function EnrollmentsPage() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("Todas");
  const filtered = enrollments
    .filter((e) => filter === "Todas" || e.status === filter)
    .filter((e) => e.student.toLowerCase().includes(search.toLowerCase()) || e.course.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="space-y-6 animate-fade-in">
      <PageHeader title="Matrículas" description="Gestão de inscrições e matrículas académicas">
        <button className="px-4 py-2 rounded-lg gradient-primary text-primary-foreground text-sm font-medium flex items-center gap-2 shadow-elevated">
          <Plus className="w-4 h-4" /> Nova Matrícula
        </button>
      </PageHeader>

      <Tabs defaultValue="list">
        <TabsList className="bg-card border border-border">
          <TabsTrigger value="list"><ClipboardList className="w-4 h-4 mr-1.5" />Matrículas</TabsTrigger>
          <TabsTrigger value="stats"><BarChart3 className="w-4 h-4 mr-1.5" />Resumo</TabsTrigger>
        </TabsList>

        <TabsContent value="list" className="space-y-4">
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Pesquisar por estudante ou curso..." className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-card border border-border text-sm text-foreground placeholder:text-muted-foreground outline-none focus:ring-2 focus:ring-ring" />
            </div>
            <div className="flex gap-2">
              {["Todas", "Confirmada", "Pendente", "Cancelada"].map((f) => (
                <button key={f} onClick={() => setFilter(f)} className={`px-3 py-2 rounded-lg text-xs font-medium transition-colors ${filter === f ? "gradient-primary text-primary-foreground" : "bg-card border border-border text-foreground hover:bg-muted"}`}>{f}</button>
              ))}
            </div>
          </div>

          <div className="bg-card border border-border rounded-xl shadow-card overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border bg-muted/30">
                    <th className="text-left p-3 font-medium text-muted-foreground">Estudante</th>
                    <th className="text-left p-3 font-medium text-muted-foreground">Curso</th>
                    <th className="text-left p-3 font-medium text-muted-foreground hidden sm:table-cell">Ano</th>
                    <th className="text-left p-3 font-medium text-muted-foreground hidden md:table-cell">Data</th>
                    <th className="text-left p-3 font-medium text-muted-foreground">Estado</th>
                    <th className="text-left p-3 font-medium text-muted-foreground">Pagamento</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((e) => {
                    const Icon = statusIcon[e.status as keyof typeof statusIcon];
                    return (
                      <tr key={e.id} className="border-b border-border last:border-0 hover:bg-muted/20 transition-colors">
                        <td className="p-3 font-medium text-foreground">{e.student}</td>
                        <td className="p-3 text-muted-foreground">{e.course}</td>
                        <td className="p-3 text-muted-foreground hidden sm:table-cell">{e.year}</td>
                        <td className="p-3 text-muted-foreground hidden md:table-cell">{e.date}</td>
                        <td className="p-3">
                          <div className={`flex items-center gap-1.5 ${statusColor[e.status as keyof typeof statusColor]}`}>
                            <Icon className="w-4 h-4" />
                            <span className="text-xs font-medium">{e.status}</span>
                          </div>
                        </td>
                        <td className="p-3"><span className={`px-2 py-0.5 rounded-full text-xs font-medium ${paymentColor[e.payment]}`}>{e.payment}</span></td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="stats" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { label: "Total Matrículas", value: "342", icon: ClipboardList, color: "text-primary" },
            { label: "Confirmadas", value: "298", icon: CheckCircle2, color: "text-success" },
            { label: "Pendentes", value: "32", icon: Clock, color: "text-warning" },
            { label: "Canceladas", value: "12", icon: XCircle, color: "text-destructive" },
          ].map((s, i) => (
            <div key={i} className="bg-card border border-border rounded-xl p-5 shadow-card text-center">
              <s.icon className={`w-8 h-8 mx-auto mb-2 ${s.color}`} />
              <p className="text-2xl font-display font-bold text-foreground">{s.value}</p>
              <p className="text-xs text-muted-foreground">{s.label}</p>
            </div>
          ))}
        </TabsContent>
      </Tabs>
    </div>
  );
}

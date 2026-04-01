import { PageHeader } from "@/components/PageComponents";
import { useState } from "react";
import { Upload, Search, Plus, FileText, Clock, CheckCircle2, AlertCircle, Calendar, Paperclip } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const assignments = [
  { id: 1, title: "Projecto de Programação - Calculadora", subject: "Programação I", deadline: "2025-04-15", status: "Aberto", submissions: 18, total: 42, type: "Projecto" },
  { id: 2, title: "Exercícios Cap. 3 - Matrizes", subject: "Álgebra Linear", deadline: "2025-04-10", status: "Aberto", submissions: 30, total: 38, type: "Exercício" },
  { id: 3, title: "Relatório de Laboratório - Circuitos", subject: "Física I", deadline: "2025-04-05", status: "Encerrado", submissions: 35, total: 35, type: "Relatório" },
  { id: 4, title: "Estudo de Caso - Empresa X", subject: "Contabilidade Geral", deadline: "2025-04-20", status: "Aberto", submissions: 12, total: 50, type: "Trabalho" },
  { id: 5, title: "Análise Jurídica - Art. 45º", subject: "Direito Constitucional", deadline: "2025-03-28", status: "Encerrado", submissions: 52, total: 55, type: "Trabalho" },
  { id: 6, title: "Mini-projecto Derivadas", subject: "Cálculo I", deadline: "2025-04-18", status: "Aberto", submissions: 8, total: 40, type: "Projecto" },
];

const mySubmissions = [
  { title: "Projecto de Programação - Calculadora", subject: "Programação I", submitted: "2025-04-08", grade: null, status: "Submetido" },
  { title: "Exercícios Cap. 3 - Matrizes", subject: "Álgebra Linear", submitted: null, grade: null, status: "Pendente" },
  { title: "Relatório de Laboratório - Circuitos", subject: "Física I", submitted: "2025-04-02", grade: "16/20", status: "Avaliado" },
];

export default function AssignmentsPage() {
  const [search, setSearch] = useState("");
  const filtered = assignments.filter((a) => a.title.toLowerCase().includes(search.toLowerCase()) || a.subject.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="space-y-6 animate-fade-in">
      <PageHeader title="Trabalhos" description="Submissão e avaliação de trabalhos académicos">
        <button className="px-4 py-2 rounded-lg gradient-primary text-primary-foreground text-sm font-medium flex items-center gap-2 shadow-elevated">
          <Plus className="w-4 h-4" /> Criar Trabalho
        </button>
      </PageHeader>

      <Tabs defaultValue="all">
        <TabsList className="bg-card border border-border">
          <TabsTrigger value="all"><FileText className="w-4 h-4 mr-1.5" />Todos</TabsTrigger>
          <TabsTrigger value="my"><Upload className="w-4 h-4 mr-1.5" />Minhas Submissões</TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="space-y-4">
          <div className="relative max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Pesquisar trabalhos..." className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-card border border-border text-sm text-foreground placeholder:text-muted-foreground outline-none focus:ring-2 focus:ring-ring" />
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((a) => (
              <div key={a.id} className="bg-card border border-border rounded-xl p-5 shadow-card hover:shadow-elevated transition-all">
                <div className="flex items-start justify-between mb-2">
                  <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${a.status === "Aberto" ? "bg-success/10 text-success" : "bg-muted text-muted-foreground"}`}>{a.status}</span>
                  <span className="px-2 py-0.5 rounded-md bg-primary/10 text-primary text-xs font-semibold">{a.type}</span>
                </div>
                <h3 className="font-display font-semibold text-foreground text-sm mb-1">{a.title}</h3>
                <p className="text-xs text-muted-foreground mb-3">{a.subject}</p>
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Calendar className="w-3.5 h-3.5" /> Prazo: {a.deadline}
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-muted-foreground">{a.submissions}/{a.total} submissões</span>
                    <span className="text-xs font-semibold text-primary">{Math.round(a.submissions / a.total * 100)}%</span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-1.5">
                    <div className="h-1.5 rounded-full gradient-primary" style={{ width: `${a.submissions / a.total * 100}%` }} />
                  </div>
                </div>
                {a.status === "Aberto" && (
                  <button className="mt-3 w-full py-2 rounded-lg border border-primary text-primary text-xs font-medium hover:bg-primary/5 transition-colors flex items-center justify-center gap-1.5">
                    <Paperclip className="w-3.5 h-3.5" /> Submeter Trabalho
                  </button>
                )}
              </div>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="my" className="space-y-3">
          {mySubmissions.map((s, i) => (
            <div key={i} className="bg-card border border-border rounded-xl p-4 shadow-card flex items-center gap-4">
              <div className={`w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 ${s.status === "Avaliado" ? "bg-success/10" : s.status === "Submetido" ? "bg-primary/10" : "bg-warning/10"}`}>
                {s.status === "Avaliado" ? <CheckCircle2 className="w-5 h-5 text-success" /> : s.status === "Submetido" ? <FileText className="w-5 h-5 text-primary" /> : <AlertCircle className="w-5 h-5 text-warning" />}
              </div>
              <div className="flex-1 min-w-0">
                <h4 className="text-sm font-medium text-foreground truncate">{s.title}</h4>
                <p className="text-xs text-muted-foreground">{s.subject}</p>
              </div>
              <div className="text-right flex-shrink-0">
                {s.grade && <p className="text-sm font-bold text-success">{s.grade}</p>}
                <p className="text-xs text-muted-foreground">{s.submitted ? `Entregue: ${s.submitted}` : "Não submetido"}</p>
              </div>
            </div>
          ))}
        </TabsContent>
      </Tabs>
    </div>
  );
}

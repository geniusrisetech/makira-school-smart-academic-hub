import { PageHeader } from "@/components/PageComponents";
import { useState } from "react";
import { BookOpenCheck, Search, Users, Clock, GraduationCap, Plus, FileText, BarChart3 } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const subjects = [
  { id: 1, name: "Programação I", code: "PROG1", course: "Eng. Informática", teacher: "Prof. João Silva", students: 42, hours: 60, credits: 6, status: "Ativo" },
  { id: 2, name: "Álgebra Linear", code: "ALG1", course: "Eng. Informática", teacher: "Prof. Ana Costa", students: 38, hours: 45, credits: 4, status: "Ativo" },
  { id: 3, name: "Física I", code: "FIS1", course: "Eng. Civil", teacher: "Prof. Carlos Mendes", students: 35, hours: 60, credits: 6, status: "Ativo" },
  { id: 4, name: "Contabilidade Geral", code: "CONT1", course: "Gestão de Empresas", teacher: "Prof. Maria Santos", students: 50, hours: 45, credits: 4, status: "Ativo" },
  { id: 5, name: "Direito Constitucional", code: "DIR1", course: "Direito", teacher: "Prof. Pedro Lopes", students: 55, hours: 60, credits: 6, status: "Inativo" },
  { id: 6, name: "Cálculo I", code: "CALC1", course: "Eng. Informática", teacher: "Prof. Ana Costa", students: 40, hours: 60, credits: 6, status: "Ativo" },
];

const syllabus = [
  { subject: "Programação I", topics: ["Variáveis e Tipos", "Estruturas de Controlo", "Funções", "Arrays e Listas", "POO Básica", "Ficheiros"], progress: 65 },
  { subject: "Álgebra Linear", topics: ["Matrizes", "Determinantes", "Sistemas Lineares", "Espaços Vectoriais", "Transformações Lineares"], progress: 45 },
  { subject: "Cálculo I", topics: ["Limites", "Derivadas", "Integrais", "Séries Numéricas"], progress: 70 },
];

export default function SubjectsPage() {
  const [search, setSearch] = useState("");
  const filtered = subjects.filter((s) => s.name.toLowerCase().includes(search.toLowerCase()) || s.code.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="space-y-6 animate-fade-in">
      <PageHeader title="Disciplinas" description="Gestão de disciplinas e conteúdos programáticos">
        <button className="px-4 py-2 rounded-lg gradient-primary text-primary-foreground text-sm font-medium flex items-center gap-2 shadow-elevated">
          <Plus className="w-4 h-4" /> Nova Disciplina
        </button>
      </PageHeader>

      <Tabs defaultValue="list">
        <TabsList className="bg-card border border-border">
          <TabsTrigger value="list"><BookOpenCheck className="w-4 h-4 mr-1.5" />Lista</TabsTrigger>
          <TabsTrigger value="syllabus"><FileText className="w-4 h-4 mr-1.5" />Programa</TabsTrigger>
          <TabsTrigger value="stats"><BarChart3 className="w-4 h-4 mr-1.5" />Estatísticas</TabsTrigger>
        </TabsList>

        <TabsContent value="list" className="space-y-4">
          <div className="relative max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Pesquisar disciplinas..." className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-card border border-border text-sm text-foreground placeholder:text-muted-foreground outline-none focus:ring-2 focus:ring-ring" />
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((s) => (
              <div key={s.id} className="bg-card border border-border rounded-xl p-5 shadow-card hover:shadow-elevated transition-all">
                <div className="flex items-start justify-between mb-3">
                  <span className="px-2 py-0.5 rounded-md bg-primary/10 text-primary text-xs font-semibold">{s.code}</span>
                  <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${s.status === "Ativo" ? "bg-success/10 text-success" : "bg-muted text-muted-foreground"}`}>{s.status}</span>
                </div>
                <h3 className="font-display font-semibold text-foreground mb-1">{s.name}</h3>
                <p className="text-xs text-muted-foreground mb-3">{s.course}</p>
                <div className="space-y-1.5 text-xs text-muted-foreground">
                  <div className="flex items-center gap-2"><GraduationCap className="w-3.5 h-3.5" />{s.teacher}</div>
                  <div className="flex items-center gap-2"><Users className="w-3.5 h-3.5" />{s.students} estudantes</div>
                  <div className="flex items-center gap-2"><Clock className="w-3.5 h-3.5" />{s.hours}h · {s.credits} créditos</div>
                </div>
              </div>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="syllabus" className="space-y-4">
          {syllabus.map((s, i) => (
            <div key={i} className="bg-card border border-border rounded-xl p-5 shadow-card">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-display font-semibold text-foreground">{s.subject}</h3>
                <span className="text-xs text-primary font-semibold">{s.progress}% concluído</span>
              </div>
              <div className="w-full bg-muted rounded-full h-2 mb-4">
                <div className="h-2 rounded-full gradient-primary transition-all" style={{ width: `${s.progress}%` }} />
              </div>
              <div className="grid gap-2 sm:grid-cols-2">
                {s.topics.map((t, j) => (
                  <div key={j} className="flex items-center gap-2 text-sm text-foreground">
                    <div className={`w-2 h-2 rounded-full ${j < Math.floor(s.topics.length * s.progress / 100) ? "bg-success" : "bg-muted-foreground/30"}`} />
                    {t}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </TabsContent>

        <TabsContent value="stats" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { label: "Total Disciplinas", value: "24", icon: BookOpenCheck },
            { label: "Disciplinas Ativas", value: "20", icon: BookOpenCheck },
            { label: "Docentes Alocados", value: "18", icon: GraduationCap },
            { label: "Média de Alunos/Disc.", value: "38", icon: Users },
          ].map((s, i) => (
            <div key={i} className="bg-card border border-border rounded-xl p-5 shadow-card text-center">
              <s.icon className="w-8 h-8 text-primary mx-auto mb-2" />
              <p className="text-2xl font-display font-bold text-foreground">{s.value}</p>
              <p className="text-xs text-muted-foreground">{s.label}</p>
            </div>
          ))}
        </TabsContent>
      </Tabs>
    </div>
  );
}

import { PageHeader, DataCard } from "@/components/PageComponents";
import { Search, Plus, Filter, MoreHorizontal, Mail, Phone } from "lucide-react";
import { useState } from "react";

const students = [
  { id: 1, name: "Ana Maria Silva", email: "ana.silva@email.com", course: "Engenharia Informática", year: "3º Ano", status: "Ativo", avg: 16.5 },
  { id: 2, name: "João Pedro Santos", email: "joao.santos@email.com", course: "Gestão de Empresas", year: "2º Ano", status: "Ativo", avg: 14.2 },
  { id: 3, name: "Maria Fernanda Costa", email: "maria.costa@email.com", course: "Direito", year: "4º Ano", status: "Ativo", avg: 17.8 },
  { id: 4, name: "Carlos Alberto Mendes", email: "carlos.mendes@email.com", course: "Medicina", year: "1º Ano", status: "Pendente", avg: 12.1 },
  { id: 5, name: "Sofia Beatriz Lopes", email: "sofia.lopes@email.com", course: "Arquitectura", year: "2º Ano", status: "Ativo", avg: 15.9 },
  { id: 6, name: "Pedro Miguel Nunes", email: "pedro.nunes@email.com", course: "Engenharia Civil", year: "3º Ano", status: "Suspenso", avg: 10.3 },
  { id: 7, name: "Beatriz Helena Tavares", email: "beatriz.t@email.com", course: "Psicologia", year: "1º Ano", status: "Ativo", avg: 15.0 },
];

export default function StudentsPage() {
  const [search, setSearch] = useState("");
  const filtered = students.filter((s) =>
    s.name.toLowerCase().includes(search.toLowerCase()) ||
    s.course.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6 animate-fade-in">
      <PageHeader title="Gestão de Estudantes" description="Gerir todos os estudantes matriculados">
        <button className="px-4 py-2 rounded-lg gradient-primary text-primary-foreground text-sm font-medium shadow-card hover:shadow-elevated transition-shadow flex items-center gap-2">
          <Plus className="w-4 h-4" /> Novo Estudante
        </button>
      </PageHeader>

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="flex-1 flex items-center gap-2 px-3 py-2.5 bg-card border border-border rounded-lg">
          <Search className="w-4 h-4 text-muted-foreground" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Pesquisar estudantes..."
            className="bg-transparent outline-none text-sm flex-1 text-foreground placeholder:text-muted-foreground"
          />
        </div>
        <button className="px-4 py-2.5 rounded-lg border border-border bg-card text-sm text-foreground flex items-center gap-2 hover:bg-muted transition-colors">
          <Filter className="w-4 h-4" /> Filtros
        </button>
      </div>

      <div className="bg-card rounded-xl border border-border shadow-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border bg-muted/50">
                <th className="text-left text-xs font-medium text-muted-foreground px-4 py-3">Nome</th>
                <th className="text-left text-xs font-medium text-muted-foreground px-4 py-3 hidden md:table-cell">Curso</th>
                <th className="text-left text-xs font-medium text-muted-foreground px-4 py-3 hidden lg:table-cell">Ano</th>
                <th className="text-left text-xs font-medium text-muted-foreground px-4 py-3">Média</th>
                <th className="text-left text-xs font-medium text-muted-foreground px-4 py-3">Estado</th>
                <th className="text-right text-xs font-medium text-muted-foreground px-4 py-3">Ações</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((s) => (
                <tr key={s.id} className="border-b border-border last:border-0 hover:bg-muted/30 transition-colors">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full gradient-primary flex items-center justify-center text-primary-foreground text-sm font-bold flex-shrink-0">
                        {s.name.split(" ").map(n => n[0]).slice(0, 2).join("")}
                      </div>
                      <div>
                        <p className="text-sm font-medium text-foreground">{s.name}</p>
                        <p className="text-xs text-muted-foreground">{s.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-sm text-foreground hidden md:table-cell">{s.course}</td>
                  <td className="px-4 py-3 text-sm text-foreground hidden lg:table-cell">{s.year}</td>
                  <td className="px-4 py-3 text-sm font-semibold text-foreground">{s.avg}</td>
                  <td className="px-4 py-3">
                    <span className={`inline-flex px-2.5 py-1 rounded-full text-xs font-medium ${
                      s.status === "Ativo" ? "bg-success/10 text-success" :
                      s.status === "Pendente" ? "bg-warning/10 text-warning" :
                      "bg-destructive/10 text-destructive"
                    }`}>
                      {s.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <button className="p-1.5 rounded-lg hover:bg-muted transition-colors text-muted-foreground">
                      <MoreHorizontal className="w-4 h-4" />
                    </button>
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

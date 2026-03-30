import { PageHeader, DataCard } from "@/components/PageComponents";
import { Search, Plus, Filter, MoreHorizontal } from "lucide-react";
import { useState } from "react";

const teachers = [
  { id: 1, name: "Prof. António Ferreira", dept: "Informática", subjects: 3, students: 120, status: "Ativo" },
  { id: 2, name: "Prof.ª Maria Gomes", dept: "Gestão", subjects: 2, students: 85, status: "Ativo" },
  { id: 3, name: "Prof. José Almeida", dept: "Direito", subjects: 4, students: 150, status: "Ativo" },
  { id: 4, name: "Prof.ª Clara Rodrigues", dept: "Medicina", subjects: 2, students: 60, status: "Licença" },
  { id: 5, name: "Prof. Rui Oliveira", dept: "Engenharia Civil", subjects: 3, students: 95, status: "Ativo" },
];

export default function TeachersPage() {
  const [search, setSearch] = useState("");
  const filtered = teachers.filter((t) => t.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="space-y-6 animate-fade-in">
      <PageHeader title="Gestão de Docentes" description="Gerir corpo docente">
        <button className="px-4 py-2 rounded-lg gradient-primary text-primary-foreground text-sm font-medium shadow-card hover:shadow-elevated transition-shadow flex items-center gap-2">
          <Plus className="w-4 h-4" /> Novo Docente
        </button>
      </PageHeader>

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="flex-1 flex items-center gap-2 px-3 py-2.5 bg-card border border-border rounded-lg">
          <Search className="w-4 h-4 text-muted-foreground" />
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Pesquisar docentes..." className="bg-transparent outline-none text-sm flex-1 text-foreground placeholder:text-muted-foreground" />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((t) => (
          <div key={t.id} className="bg-card rounded-xl border border-border shadow-card p-5 hover:shadow-elevated transition-all">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full gradient-primary flex items-center justify-center text-primary-foreground font-bold">
                  {t.name.split(" ").slice(-1)[0][0]}
                </div>
                <div>
                  <p className="font-medium text-foreground">{t.name}</p>
                  <p className="text-sm text-muted-foreground">{t.dept}</p>
                </div>
              </div>
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${t.status === "Ativo" ? "bg-success/10 text-success" : "bg-warning/10 text-warning"}`}>
                {t.status}
              </span>
            </div>
            <div className="mt-4 flex gap-4 text-sm">
              <div className="text-center flex-1 py-2 rounded-lg bg-muted/50">
                <p className="font-bold text-foreground">{t.subjects}</p>
                <p className="text-xs text-muted-foreground">Disciplinas</p>
              </div>
              <div className="text-center flex-1 py-2 rounded-lg bg-muted/50">
                <p className="font-bold text-foreground">{t.students}</p>
                <p className="text-xs text-muted-foreground">Estudantes</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

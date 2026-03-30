import { PageHeader } from "@/components/PageComponents";
import { Plus, Search, BookOpen, Users, Clock } from "lucide-react";
import { useState } from "react";

const courses = [
  { id: 1, name: "Engenharia Informática", dept: "Ciências & Tecnologia", duration: "4 anos", students: 320, subjects: 48, status: "Ativo" },
  { id: 2, name: "Gestão de Empresas", dept: "Economia & Gestão", duration: "3 anos", students: 185, subjects: 36, status: "Ativo" },
  { id: 3, name: "Direito", dept: "Ciências Jurídicas", duration: "5 anos", students: 240, subjects: 52, status: "Ativo" },
  { id: 4, name: "Medicina", dept: "Ciências da Saúde", duration: "6 anos", students: 110, subjects: 68, status: "Ativo" },
  { id: 5, name: "Arquitectura", dept: "Artes & Design", duration: "5 anos", students: 95, subjects: 44, status: "Ativo" },
  { id: 6, name: "Psicologia", dept: "Ciências Sociais", duration: "3 anos", students: 150, subjects: 32, status: "Novo" },
];

export default function CoursesPage() {
  const [search, setSearch] = useState("");
  const filtered = courses.filter((c) => c.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="space-y-6 animate-fade-in">
      <PageHeader title="Gestão de Cursos" description="Cursos disponíveis na instituição">
        <button className="px-4 py-2 rounded-lg gradient-primary text-primary-foreground text-sm font-medium shadow-card flex items-center gap-2">
          <Plus className="w-4 h-4" /> Novo Curso
        </button>
      </PageHeader>

      <div className="flex items-center gap-2 px-3 py-2.5 bg-card border border-border rounded-lg max-w-md">
        <Search className="w-4 h-4 text-muted-foreground" />
        <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Pesquisar cursos..." className="bg-transparent outline-none text-sm flex-1 text-foreground placeholder:text-muted-foreground" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((c) => (
          <div key={c.id} className="bg-card rounded-xl border border-border shadow-card p-5 hover:shadow-elevated transition-all group cursor-pointer">
            <div className="flex items-start justify-between mb-3">
              <div className="p-2.5 rounded-lg gradient-primary">
                <BookOpen className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${c.status === "Novo" ? "bg-info/10 text-info" : "bg-success/10 text-success"}`}>
                {c.status}
              </span>
            </div>
            <h3 className="font-display font-bold text-foreground group-hover:text-primary transition-colors">{c.name}</h3>
            <p className="text-sm text-muted-foreground mt-1">{c.dept}</p>
            <div className="mt-4 flex items-center gap-4 text-xs text-muted-foreground">
              <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {c.duration}</span>
              <span className="flex items-center gap-1"><Users className="w-3.5 h-3.5" /> {c.students}</span>
              <span className="flex items-center gap-1"><BookOpen className="w-3.5 h-3.5" /> {c.subjects} disc.</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

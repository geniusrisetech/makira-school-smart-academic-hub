import { PageHeader } from "@/components/PageComponents";
import { Search, Plus, Filter, MoreHorizontal, Eye, Edit, Trash2, X } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter
} from "@/components/ui/dialog";
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger, DropdownMenuSeparator
} from "@/components/ui/dropdown-menu";

interface Student {
  id: number; name: string; email: string; course: string; year: string; status: string; avg: number;
}

const initialStudents: Student[] = [
  { id: 1, name: "Ana Maria Silva", email: "ana.silva@email.com", course: "Engenharia Informática", year: "3º Ano", status: "Ativo", avg: 16.5 },
  { id: 2, name: "João Pedro Santos", email: "joao.santos@email.com", course: "Gestão de Empresas", year: "2º Ano", status: "Ativo", avg: 14.2 },
  { id: 3, name: "Maria Fernanda Costa", email: "maria.costa@email.com", course: "Direito", year: "4º Ano", status: "Ativo", avg: 17.8 },
  { id: 4, name: "Carlos Alberto Mendes", email: "carlos.mendes@email.com", course: "Medicina", year: "1º Ano", status: "Pendente", avg: 12.1 },
  { id: 5, name: "Sofia Beatriz Lopes", email: "sofia.lopes@email.com", course: "Arquitectura", year: "2º Ano", status: "Ativo", avg: 15.9 },
  { id: 6, name: "Pedro Miguel Nunes", email: "pedro.nunes@email.com", course: "Engenharia Civil", year: "3º Ano", status: "Suspenso", avg: 10.3 },
  { id: 7, name: "Beatriz Helena Tavares", email: "beatriz.t@email.com", course: "Psicologia", year: "1º Ano", status: "Ativo", avg: 15.0 },
];

const courses = ["Engenharia Informática", "Gestão de Empresas", "Direito", "Medicina", "Arquitectura", "Engenharia Civil", "Psicologia"];
const years = ["1º Ano", "2º Ano", "3º Ano", "4º Ano", "5º Ano"];

export default function StudentsPage() {
  const [students, setStudents] = useState<Student[]>(initialStudents);
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState<string>("Todos");
  const [showFilters, setShowFilters] = useState(false);

  // Modal states
  const [showAdd, setShowAdd] = useState(false);
  const [showView, setShowView] = useState<Student | null>(null);
  const [showEdit, setShowEdit] = useState<Student | null>(null);
  const [showDelete, setShowDelete] = useState<Student | null>(null);

  // Form
  const [form, setForm] = useState({ name: "", email: "", course: courses[0], year: years[0], status: "Ativo" });

  const filtered = students.filter((s) => {
    const matchSearch = s.name.toLowerCase().includes(search.toLowerCase()) || s.course.toLowerCase().includes(search.toLowerCase());
    const matchStatus = filterStatus === "Todos" || s.status === filterStatus;
    return matchSearch && matchStatus;
  });

  const resetForm = () => setForm({ name: "", email: "", course: courses[0], year: years[0], status: "Ativo" });

  const handleAdd = () => {
    if (!form.name.trim() || !form.email.trim()) {
      toast.error("Preencha nome e email"); return;
    }
    const newStudent: Student = { id: Date.now(), ...form, avg: 0 };
    setStudents((prev) => [...prev, newStudent]);
    toast.success(`Estudante "${form.name}" adicionado com sucesso!`);
    setShowAdd(false);
    resetForm();
  };

  const handleEdit = () => {
    if (!showEdit) return;
    if (!form.name.trim() || !form.email.trim()) {
      toast.error("Preencha nome e email"); return;
    }
    setStudents((prev) => prev.map((s) => s.id === showEdit.id ? { ...s, ...form } : s));
    toast.success(`Estudante "${form.name}" actualizado!`);
    setShowEdit(null);
    resetForm();
  };

  const handleDelete = () => {
    if (!showDelete) return;
    setStudents((prev) => prev.filter((s) => s.id !== showDelete.id));
    toast.success(`Estudante "${showDelete.name}" removido`);
    setShowDelete(null);
  };

  const openEdit = (s: Student) => {
    setForm({ name: s.name, email: s.email, course: s.course, year: s.year, status: s.status });
    setShowEdit(s);
  };

  const FormFields = () => (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-2">
      <div className="sm:col-span-2">
        <label className="text-xs font-medium text-muted-foreground mb-1 block">Nome Completo *</label>
        <input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="w-full px-3 py-2 rounded-lg border border-border bg-background text-sm text-foreground outline-none focus:ring-2 focus:ring-ring" />
      </div>
      <div className="sm:col-span-2">
        <label className="text-xs font-medium text-muted-foreground mb-1 block">Email *</label>
        <input value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="w-full px-3 py-2 rounded-lg border border-border bg-background text-sm text-foreground outline-none focus:ring-2 focus:ring-ring" />
      </div>
      <div>
        <label className="text-xs font-medium text-muted-foreground mb-1 block">Curso</label>
        <select value={form.course} onChange={(e) => setForm({ ...form, course: e.target.value })} className="w-full px-3 py-2 rounded-lg border border-border bg-background text-sm text-foreground outline-none focus:ring-2 focus:ring-ring">
          {courses.map((c) => <option key={c} value={c}>{c}</option>)}
        </select>
      </div>
      <div>
        <label className="text-xs font-medium text-muted-foreground mb-1 block">Ano</label>
        <select value={form.year} onChange={(e) => setForm({ ...form, year: e.target.value })} className="w-full px-3 py-2 rounded-lg border border-border bg-background text-sm text-foreground outline-none focus:ring-2 focus:ring-ring">
          {years.map((y) => <option key={y} value={y}>{y}</option>)}
        </select>
      </div>
      <div>
        <label className="text-xs font-medium text-muted-foreground mb-1 block">Estado</label>
        <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })} className="w-full px-3 py-2 rounded-lg border border-border bg-background text-sm text-foreground outline-none focus:ring-2 focus:ring-ring">
          <option value="Ativo">Ativo</option>
          <option value="Pendente">Pendente</option>
          <option value="Suspenso">Suspenso</option>
        </select>
      </div>
    </div>
  );

  return (
    <div className="space-y-6 animate-fade-in">
      <PageHeader title="Gestão de Estudantes" description="Gerir todos os estudantes matriculados">
        <button
          onClick={() => { resetForm(); setShowAdd(true); }}
          className="px-4 py-2 rounded-lg gradient-primary text-primary-foreground text-sm font-medium shadow-card hover:shadow-elevated transition-shadow flex items-center gap-2"
        >
          <Plus className="w-4 h-4" /> Novo Estudante
        </button>
      </PageHeader>

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="flex-1 flex items-center gap-2 px-3 py-2.5 bg-card border border-border rounded-lg">
          <Search className="w-4 h-4 text-muted-foreground" />
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Pesquisar estudantes..." className="bg-transparent outline-none text-sm flex-1 text-foreground placeholder:text-muted-foreground" />
          {search && <button onClick={() => setSearch("")}><X className="w-3.5 h-3.5 text-muted-foreground" /></button>}
        </div>
        <button
          onClick={() => setShowFilters(!showFilters)}
          className={`px-4 py-2.5 rounded-lg border text-sm flex items-center gap-2 transition-colors ${showFilters ? "bg-primary/10 border-primary/30 text-primary" : "border-border bg-card text-foreground hover:bg-muted"}`}
        >
          <Filter className="w-4 h-4" /> Filtros
        </button>
      </div>

      {showFilters && (
        <div className="flex gap-2 flex-wrap animate-fade-in">
          {["Todos", "Ativo", "Pendente", "Suspenso"].map((s) => (
            <button
              key={s}
              onClick={() => setFilterStatus(s)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium transition-colors ${filterStatus === s ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground hover:bg-muted/80"}`}
            >
              {s}
            </button>
          ))}
        </div>
      )}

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
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <button className="p-1.5 rounded-lg hover:bg-muted transition-colors text-muted-foreground">
                          <MoreHorizontal className="w-4 h-4" />
                        </button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem onClick={() => setShowView(s)}>
                          <Eye className="w-4 h-4 mr-2" /> Ver Detalhes
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => openEdit(s)}>
                          <Edit className="w-4 h-4 mr-2" /> Editar
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                        <DropdownMenuItem onClick={() => setShowDelete(s)} className="text-destructive">
                          <Trash2 className="w-4 h-4 mr-2" /> Remover
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr><td colSpan={6} className="text-center py-8 text-sm text-muted-foreground">Nenhum estudante encontrado</td></tr>
              )}
            </tbody>
          </table>
        </div>
        <div className="px-4 py-3 border-t border-border text-xs text-muted-foreground">
          {filtered.length} de {students.length} estudantes
        </div>
      </div>

      {/* Add Modal */}
      <Dialog open={showAdd} onOpenChange={setShowAdd}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>Novo Estudante</DialogTitle>
            <DialogDescription>Preencha os dados do novo estudante.</DialogDescription>
          </DialogHeader>
          <FormFields />
          <DialogFooter>
            <button onClick={() => setShowAdd(false)} className="px-4 py-2 rounded-lg border border-border text-sm hover:bg-muted transition-colors">Cancelar</button>
            <button onClick={handleAdd} className="px-4 py-2 rounded-lg gradient-primary text-primary-foreground text-sm font-medium">Adicionar</button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* View Modal */}
      <Dialog open={!!showView} onOpenChange={() => setShowView(null)}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Detalhes do Estudante</DialogTitle>
          </DialogHeader>
          {showView && (
            <div className="space-y-4 py-2">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl gradient-primary flex items-center justify-center text-primary-foreground text-lg font-bold">
                  {showView.name.split(" ").map(n => n[0]).slice(0, 2).join("")}
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">{showView.name}</h3>
                  <p className="text-sm text-muted-foreground">{showView.email}</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {[
                  ["Curso", showView.course],
                  ["Ano", showView.year],
                  ["Média", showView.avg.toString()],
                  ["Estado", showView.status],
                ].map(([label, val]) => (
                  <div key={label} className="bg-muted/50 rounded-lg p-3">
                    <p className="text-[10px] text-muted-foreground uppercase font-medium">{label}</p>
                    <p className="text-sm font-semibold text-foreground mt-0.5">{val}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Edit Modal */}
      <Dialog open={!!showEdit} onOpenChange={() => setShowEdit(null)}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>Editar Estudante</DialogTitle>
            <DialogDescription>Altere os dados do estudante.</DialogDescription>
          </DialogHeader>
          <FormFields />
          <DialogFooter>
            <button onClick={() => setShowEdit(null)} className="px-4 py-2 rounded-lg border border-border text-sm hover:bg-muted transition-colors">Cancelar</button>
            <button onClick={handleEdit} className="px-4 py-2 rounded-lg gradient-primary text-primary-foreground text-sm font-medium">Guardar</button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation */}
      <Dialog open={!!showDelete} onOpenChange={() => setShowDelete(null)}>
        <DialogContent className="sm:max-w-sm">
          <DialogHeader>
            <DialogTitle>Remover Estudante</DialogTitle>
            <DialogDescription>
              Tem certeza que deseja remover <strong>{showDelete?.name}</strong>? Esta acção não pode ser desfeita.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <button onClick={() => setShowDelete(null)} className="px-4 py-2 rounded-lg border border-border text-sm hover:bg-muted transition-colors">Cancelar</button>
            <button onClick={handleDelete} className="px-4 py-2 rounded-lg bg-destructive text-destructive-foreground text-sm font-medium">Remover</button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

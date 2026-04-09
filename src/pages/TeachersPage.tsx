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

interface Teacher {
  id: number; name: string; dept: string; subjects: number; students: number; status: string; email: string;
}

const departments = ["Informática", "Gestão", "Direito", "Medicina", "Engenharia Civil", "Psicologia", "Matemática"];

const initialTeachers: Teacher[] = [
  { id: 1, name: "Prof. António Ferreira", dept: "Informática", subjects: 3, students: 120, status: "Ativo", email: "antonio.f@makira.school" },
  { id: 2, name: "Prof.ª Maria Gomes", dept: "Gestão", subjects: 2, students: 85, status: "Ativo", email: "maria.g@makira.school" },
  { id: 3, name: "Prof. José Almeida", dept: "Direito", subjects: 4, students: 150, status: "Ativo", email: "jose.a@makira.school" },
  { id: 4, name: "Prof.ª Clara Rodrigues", dept: "Medicina", subjects: 2, students: 60, status: "Licença", email: "clara.r@makira.school" },
  { id: 5, name: "Prof. Rui Oliveira", dept: "Engenharia Civil", subjects: 3, students: 95, status: "Ativo", email: "rui.o@makira.school" },
];

export default function TeachersPage() {
  const [teachers, setTeachers] = useState<Teacher[]>(initialTeachers);
  const [search, setSearch] = useState("");
  const [showAdd, setShowAdd] = useState(false);
  const [showView, setShowView] = useState<Teacher | null>(null);
  const [showEdit, setShowEdit] = useState<Teacher | null>(null);
  const [showDelete, setShowDelete] = useState<Teacher | null>(null);
  const [form, setForm] = useState({ name: "", email: "", dept: departments[0], status: "Ativo" });

  const filtered = teachers.filter((t) => t.name.toLowerCase().includes(search.toLowerCase()) || t.dept.toLowerCase().includes(search.toLowerCase()));

  const resetForm = () => setForm({ name: "", email: "", dept: departments[0], status: "Ativo" });

  const handleAdd = () => {
    if (!form.name.trim() || !form.email.trim()) { toast.error("Preencha nome e email"); return; }
    setTeachers((prev) => [...prev, { id: Date.now(), ...form, subjects: 0, students: 0 }]);
    toast.success(`Docente "${form.name}" adicionado!`);
    setShowAdd(false); resetForm();
  };

  const handleEdit = () => {
    if (!showEdit || !form.name.trim()) { toast.error("Preencha o nome"); return; }
    setTeachers((prev) => prev.map((t) => t.id === showEdit.id ? { ...t, name: form.name, email: form.email, dept: form.dept, status: form.status } : t));
    toast.success(`Docente actualizado!`);
    setShowEdit(null); resetForm();
  };

  const handleDelete = () => {
    if (!showDelete) return;
    setTeachers((prev) => prev.filter((t) => t.id !== showDelete.id));
    toast.success(`Docente "${showDelete.name}" removido`);
    setShowDelete(null);
  };

  const openEdit = (t: Teacher) => {
    setForm({ name: t.name, email: t.email, dept: t.dept, status: t.status });
    setShowEdit(t);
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
        <label className="text-xs font-medium text-muted-foreground mb-1 block">Departamento</label>
        <select value={form.dept} onChange={(e) => setForm({ ...form, dept: e.target.value })} className="w-full px-3 py-2 rounded-lg border border-border bg-background text-sm text-foreground outline-none focus:ring-2 focus:ring-ring">
          {departments.map((d) => <option key={d} value={d}>{d}</option>)}
        </select>
      </div>
      <div>
        <label className="text-xs font-medium text-muted-foreground mb-1 block">Estado</label>
        <select value={form.status} onChange={(e) => setForm({ ...form, status: e.target.value })} className="w-full px-3 py-2 rounded-lg border border-border bg-background text-sm text-foreground outline-none focus:ring-2 focus:ring-ring">
          <option value="Ativo">Ativo</option>
          <option value="Licença">Licença</option>
          <option value="Inativo">Inativo</option>
        </select>
      </div>
    </div>
  );

  return (
    <div className="space-y-6 animate-fade-in">
      <PageHeader title="Gestão de Docentes" description="Gerir corpo docente">
        <button onClick={() => { resetForm(); setShowAdd(true); }} className="px-4 py-2 rounded-lg gradient-primary text-primary-foreground text-sm font-medium shadow-card hover:shadow-elevated transition-shadow flex items-center gap-2">
          <Plus className="w-4 h-4" /> Novo Docente
        </button>
      </PageHeader>

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="flex-1 flex items-center gap-2 px-3 py-2.5 bg-card border border-border rounded-lg">
          <Search className="w-4 h-4 text-muted-foreground" />
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Pesquisar docentes..." className="bg-transparent outline-none text-sm flex-1 text-foreground placeholder:text-muted-foreground" />
          {search && <button onClick={() => setSearch("")}><X className="w-3.5 h-3.5 text-muted-foreground" /></button>}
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
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button className="p-1.5 rounded-lg hover:bg-muted transition-colors text-muted-foreground">
                    <MoreHorizontal className="w-4 h-4" />
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end">
                  <DropdownMenuItem onClick={() => setShowView(t)}>
                    <Eye className="w-4 h-4 mr-2" /> Ver Detalhes
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => openEdit(t)}>
                    <Edit className="w-4 h-4 mr-2" /> Editar
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={() => setShowDelete(t)} className="text-destructive">
                    <Trash2 className="w-4 h-4 mr-2" /> Remover
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
            <div className="mt-1">
              <span className={`px-2 py-0.5 rounded-full text-[10px] font-medium ${t.status === "Ativo" ? "bg-success/10 text-success" : "bg-warning/10 text-warning"}`}>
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

      {/* Add Modal */}
      <Dialog open={showAdd} onOpenChange={setShowAdd}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle>Novo Docente</DialogTitle>
            <DialogDescription>Preencha os dados do novo docente.</DialogDescription>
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
          <DialogHeader><DialogTitle>Detalhes do Docente</DialogTitle></DialogHeader>
          {showView && (
            <div className="space-y-4 py-2">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl gradient-primary flex items-center justify-center text-primary-foreground text-lg font-bold">
                  {showView.name.split(" ").slice(-1)[0][0]}
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">{showView.name}</h3>
                  <p className="text-sm text-muted-foreground">{showView.email}</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {[["Departamento", showView.dept], ["Estado", showView.status], ["Disciplinas", showView.subjects.toString()], ["Estudantes", showView.students.toString()]].map(([l, v]) => (
                  <div key={l} className="bg-muted/50 rounded-lg p-3">
                    <p className="text-[10px] text-muted-foreground uppercase font-medium">{l}</p>
                    <p className="text-sm font-semibold text-foreground mt-0.5">{v}</p>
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
            <DialogTitle>Editar Docente</DialogTitle>
            <DialogDescription>Altere os dados do docente.</DialogDescription>
          </DialogHeader>
          <FormFields />
          <DialogFooter>
            <button onClick={() => setShowEdit(null)} className="px-4 py-2 rounded-lg border border-border text-sm hover:bg-muted transition-colors">Cancelar</button>
            <button onClick={handleEdit} className="px-4 py-2 rounded-lg gradient-primary text-primary-foreground text-sm font-medium">Guardar</button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete */}
      <Dialog open={!!showDelete} onOpenChange={() => setShowDelete(null)}>
        <DialogContent className="sm:max-w-sm">
          <DialogHeader>
            <DialogTitle>Remover Docente</DialogTitle>
            <DialogDescription>Tem certeza que deseja remover <strong>{showDelete?.name}</strong>?</DialogDescription>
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

import { PageHeader } from "@/components/PageComponents";
import { useState } from "react";
import { UserCog, Search, Plus, Shield, Users, Eye, Pencil, Trash2 } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const users = [
  { id: 1, name: "Admin Sistema", email: "admin@makira.mz", role: "admin", status: "Ativo", lastLogin: "2025-04-01 08:30" },
  { id: 2, name: "Prof. João Silva", email: "joao@makira.mz", role: "teacher", status: "Ativo", lastLogin: "2025-04-01 07:45" },
  { id: 3, name: "Maria Financeiro", email: "maria.fin@makira.mz", role: "financeiro", status: "Ativo", lastLogin: "2025-03-31 16:20" },
  { id: 4, name: "Secretaria Geral", email: "secretaria@makira.mz", role: "secretaria", status: "Ativo", lastLogin: "2025-03-31 09:00" },
  { id: 5, name: "Supervisor Académico", email: "supervisor@makira.mz", role: "supervisor", status: "Inativo", lastLogin: "2025-03-15 14:00" },
  { id: 6, name: "Ana Machel", email: "ana.m@student.makira.mz", role: "student", status: "Ativo", lastLogin: "2025-04-01 09:10" },
];

const roles = [
  { name: "Admin", key: "admin", count: 2, permissions: ["Gestão total", "Configurações", "Relatórios", "Utilizadores"] },
  { name: "Docente", key: "teacher", count: 18, permissions: ["Notas", "Presenças", "Turmas", "Mensagens"] },
  { name: "Financeiro", key: "financeiro", count: 3, permissions: ["Propinas", "Relatórios financeiros", "Recibos"] },
  { name: "Secretaria", key: "secretaria", count: 4, permissions: ["Matrículas", "Turmas", "Estudantes", "Documentos"] },
  { name: "Supervisor", key: "supervisor", count: 2, permissions: ["Relatórios", "Notas", "Presenças", "Auditorias"] },
  { name: "Estudante", key: "student", count: 342, permissions: ["Consultar notas", "Ver presenças", "Mensagens", "Assistente IA"] },
];

const roleColor: Record<string, string> = {
  admin: "bg-destructive/10 text-destructive", teacher: "bg-primary/10 text-primary",
  financeiro: "bg-warning/10 text-warning", secretaria: "bg-info/10 text-info",
  supervisor: "bg-secondary/10 text-secondary", student: "bg-success/10 text-success",
};

export default function UserManagementPage() {
  const [search, setSearch] = useState("");
  const filtered = users.filter((u) => u.name.toLowerCase().includes(search.toLowerCase()) || u.email.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="space-y-6 animate-fade-in">
      <PageHeader title="Gestão de Utilizadores" description="Administração de contas, perfis e permissões">
        <button className="px-4 py-2 rounded-lg gradient-primary text-primary-foreground text-sm font-medium flex items-center gap-2 shadow-elevated">
          <Plus className="w-4 h-4" /> Novo Utilizador
        </button>
      </PageHeader>

      <Tabs defaultValue="users">
        <TabsList className="bg-card border border-border">
          <TabsTrigger value="users"><Users className="w-4 h-4 mr-1.5" />Utilizadores</TabsTrigger>
          <TabsTrigger value="roles"><Shield className="w-4 h-4 mr-1.5" />Perfis e Permissões</TabsTrigger>
        </TabsList>

        <TabsContent value="users" className="space-y-4">
          <div className="relative max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Pesquisar utilizadores..." className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-card border border-border text-sm text-foreground placeholder:text-muted-foreground outline-none focus:ring-2 focus:ring-ring" />
          </div>
          <div className="bg-card border border-border rounded-xl shadow-card overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border bg-muted/30">
                    <th className="text-left p-3 font-medium text-muted-foreground">Nome</th>
                    <th className="text-left p-3 font-medium text-muted-foreground hidden sm:table-cell">Email</th>
                    <th className="text-left p-3 font-medium text-muted-foreground">Perfil</th>
                    <th className="text-left p-3 font-medium text-muted-foreground hidden md:table-cell">Estado</th>
                    <th className="text-left p-3 font-medium text-muted-foreground hidden lg:table-cell">Último acesso</th>
                    <th className="text-right p-3 font-medium text-muted-foreground">Acções</th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((u) => (
                    <tr key={u.id} className="border-b border-border last:border-0 hover:bg-muted/20 transition-colors">
                      <td className="p-3 font-medium text-foreground">{u.name}</td>
                      <td className="p-3 text-muted-foreground hidden sm:table-cell">{u.email}</td>
                      <td className="p-3"><span className={`px-2 py-0.5 rounded-full text-xs font-medium ${roleColor[u.role]}`}>{u.role}</span></td>
                      <td className="p-3 hidden md:table-cell"><span className={`text-xs font-medium ${u.status === "Ativo" ? "text-success" : "text-muted-foreground"}`}>{u.status}</span></td>
                      <td className="p-3 text-muted-foreground text-xs hidden lg:table-cell">{u.lastLogin}</td>
                      <td className="p-3">
                        <div className="flex items-center justify-end gap-1">
                          <button className="p-1.5 rounded-lg hover:bg-muted transition-colors text-muted-foreground"><Eye className="w-4 h-4" /></button>
                          <button className="p-1.5 rounded-lg hover:bg-muted transition-colors text-muted-foreground"><Pencil className="w-4 h-4" /></button>
                          <button className="p-1.5 rounded-lg hover:bg-destructive/10 transition-colors text-destructive"><Trash2 className="w-4 h-4" /></button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="roles" className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {roles.map((r) => (
            <div key={r.key} className="bg-card border border-border rounded-xl p-5 shadow-card">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <Shield className="w-5 h-5 text-primary" />
                  <h3 className="font-display font-semibold text-foreground">{r.name}</h3>
                </div>
                <span className="text-xs text-muted-foreground">{r.count} utilizadores</span>
              </div>
              <div className="space-y-1.5">
                {r.permissions.map((p, j) => (
                  <div key={j} className="flex items-center gap-2 text-xs text-muted-foreground">
                    <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                    {p}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </TabsContent>
      </Tabs>
    </div>
  );
}

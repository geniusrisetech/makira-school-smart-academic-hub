import { PageHeader } from "@/components/PageComponents";
import { User, Bell, Shield, Moon, Save } from "lucide-react";

export default function SettingsPage() {
  return (
    <div className="space-y-6 animate-fade-in max-w-2xl">
      <PageHeader title="Configurações" description="Preferências e definições do sistema" />

      <div className="space-y-4">
        {/* Profile */}
        <div className="bg-card rounded-xl border border-border shadow-card p-5">
          <div className="flex items-center gap-3 mb-4">
            <User className="w-5 h-5 text-primary" />
            <h3 className="font-display font-semibold text-foreground">Perfil</h3>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-medium text-muted-foreground mb-1 block">Nome Completo</label>
              <input defaultValue="Manuel Administrador" className="w-full px-3 py-2 rounded-lg border border-border bg-background text-sm text-foreground outline-none focus:ring-2 focus:ring-ring" />
            </div>
            <div>
              <label className="text-xs font-medium text-muted-foreground mb-1 block">Email</label>
              <input defaultValue="admin@makira.school" className="w-full px-3 py-2 rounded-lg border border-border bg-background text-sm text-foreground outline-none focus:ring-2 focus:ring-ring" />
            </div>
          </div>
        </div>

        {/* Notifications */}
        <div className="bg-card rounded-xl border border-border shadow-card p-5">
          <div className="flex items-center gap-3 mb-4">
            <Bell className="w-5 h-5 text-primary" />
            <h3 className="font-display font-semibold text-foreground">Notificações</h3>
          </div>
          <div className="space-y-3">
            {["Novas matrículas", "Pagamentos recebidos", "Notas publicadas", "Mensagens"].map((n) => (
              <div key={n} className="flex items-center justify-between py-2">
                <span className="text-sm text-foreground">{n}</span>
                <div className="w-10 h-6 bg-primary rounded-full relative cursor-pointer">
                  <div className="absolute right-0.5 top-0.5 w-5 h-5 bg-primary-foreground rounded-full shadow-sm transition-all" />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Appearance */}
        <div className="bg-card rounded-xl border border-border shadow-card p-5">
          <div className="flex items-center gap-3 mb-4">
            <Moon className="w-5 h-5 text-primary" />
            <h3 className="font-display font-semibold text-foreground">Aparência</h3>
          </div>
          <p className="text-sm text-muted-foreground">O modo escuro pode ser alternado através do ícone na barra superior.</p>
        </div>

        <button className="px-6 py-2.5 rounded-lg gradient-primary text-primary-foreground text-sm font-medium shadow-card flex items-center gap-2">
          <Save className="w-4 h-4" /> Guardar Alterações
        </button>
      </div>
    </div>
  );
}

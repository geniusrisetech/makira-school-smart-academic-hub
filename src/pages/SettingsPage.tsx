import { PageHeader } from "@/components/PageComponents";
import { User, Bell, Moon, Save, Camera, Lock, Eye, EyeOff } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter
} from "@/components/ui/dialog";

export default function SettingsPage() {
  const [name, setName] = useState("Manuel Administrador");
  const [email, setEmail] = useState("admin@makira.school");
  const [phone, setPhone] = useState("+258 84 123 4567");

  const [notifSettings, setNotifSettings] = useState<Record<string, boolean>>({
    "Novas matrículas": true,
    "Pagamentos recebidos": true,
    "Notas publicadas": false,
    "Mensagens": true,
  });

  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [oldPass, setOldPass] = useState("");
  const [newPass, setNewPass] = useState("");
  const [showOld, setShowOld] = useState(false);
  const [showNew, setShowNew] = useState(false);

  const toggleNotif = (key: string) => {
    setNotifSettings((prev) => {
      const next = { ...prev, [key]: !prev[key] };
      toast(next[key] ? `Notificação "${key}" activada` : `Notificação "${key}" desactivada`);
      return next;
    });
  };

  const handleSave = () => {
    if (!name.trim() || !email.trim()) {
      toast.error("Preencha todos os campos obrigatórios");
      return;
    }
    toast.success("Configurações guardadas com sucesso!");
  };

  const handleChangePassword = () => {
    if (!oldPass || !newPass) {
      toast.error("Preencha ambos os campos de senha");
      return;
    }
    if (newPass.length < 6) {
      toast.error("A nova senha deve ter pelo menos 6 caracteres");
      return;
    }
    toast.success("Senha alterada com sucesso!");
    setShowPasswordModal(false);
    setOldPass("");
    setNewPass("");
  };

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

          {/* Avatar */}
          <div className="flex items-center gap-4 mb-4">
            <div className="w-16 h-16 rounded-2xl gradient-primary flex items-center justify-center text-primary-foreground text-xl font-bold relative group cursor-pointer">
              MA
              <div className="absolute inset-0 bg-foreground/30 rounded-2xl opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                <Camera className="w-5 h-5 text-primary-foreground" />
              </div>
            </div>
            <div>
              <p className="text-sm font-medium text-foreground">{name}</p>
              <p className="text-xs text-muted-foreground">{email}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-medium text-muted-foreground mb-1 block">Nome Completo *</label>
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-border bg-background text-sm text-foreground outline-none focus:ring-2 focus:ring-ring"
              />
            </div>
            <div>
              <label className="text-xs font-medium text-muted-foreground mb-1 block">Email *</label>
              <input
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-border bg-background text-sm text-foreground outline-none focus:ring-2 focus:ring-ring"
              />
            </div>
            <div>
              <label className="text-xs font-medium text-muted-foreground mb-1 block">Telefone</label>
              <input
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-border bg-background text-sm text-foreground outline-none focus:ring-2 focus:ring-ring"
              />
            </div>
            <div className="flex items-end">
              <button
                onClick={() => setShowPasswordModal(true)}
                className="px-4 py-2 rounded-lg border border-border bg-card text-sm text-foreground flex items-center gap-2 hover:bg-muted transition-colors"
              >
                <Lock className="w-4 h-4" /> Alterar Senha
              </button>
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
            {Object.entries(notifSettings).map(([key, enabled]) => (
              <div key={key} className="flex items-center justify-between py-2">
                <span className="text-sm text-foreground">{key}</span>
                <button
                  onClick={() => toggleNotif(key)}
                  className={`w-11 h-6 rounded-full relative transition-colors duration-200 ${
                    enabled ? "bg-primary" : "bg-muted-foreground/30"
                  }`}
                >
                  <div
                    className={`absolute top-0.5 w-5 h-5 bg-primary-foreground rounded-full shadow-sm transition-all duration-200 ${
                      enabled ? "right-0.5" : "left-0.5"
                    }`}
                  />
                </button>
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
          <p className="text-sm text-muted-foreground">O modo escuro pode ser alternado através do ícone <Moon className="w-3.5 h-3.5 inline" /> na barra superior.</p>
        </div>

        <button
          onClick={handleSave}
          className="px-6 py-2.5 rounded-lg gradient-primary text-primary-foreground text-sm font-medium shadow-card flex items-center gap-2 hover:shadow-elevated transition-shadow"
        >
          <Save className="w-4 h-4" /> Guardar Alterações
        </button>
      </div>

      {/* Password Modal */}
      <Dialog open={showPasswordModal} onOpenChange={setShowPasswordModal}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Alterar Senha</DialogTitle>
            <DialogDescription>Insira a senha actual e a nova senha.</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-2">
            <div>
              <label className="text-xs font-medium text-muted-foreground mb-1 block">Senha Actual</label>
              <div className="relative">
                <input
                  type={showOld ? "text" : "password"}
                  value={oldPass}
                  onChange={(e) => setOldPass(e.target.value)}
                  className="w-full px-3 py-2 pr-10 rounded-lg border border-border bg-background text-sm text-foreground outline-none focus:ring-2 focus:ring-ring"
                />
                <button onClick={() => setShowOld(!showOld)} className="absolute right-2 top-1/2 -translate-y-1/2 text-muted-foreground">
                  {showOld ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>
            <div>
              <label className="text-xs font-medium text-muted-foreground mb-1 block">Nova Senha</label>
              <div className="relative">
                <input
                  type={showNew ? "text" : "password"}
                  value={newPass}
                  onChange={(e) => setNewPass(e.target.value)}
                  className="w-full px-3 py-2 pr-10 rounded-lg border border-border bg-background text-sm text-foreground outline-none focus:ring-2 focus:ring-ring"
                />
                <button onClick={() => setShowNew(!showNew)} className="absolute right-2 top-1/2 -translate-y-1/2 text-muted-foreground">
                  {showNew ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              {newPass && newPass.length < 6 && (
                <p className="text-xs text-destructive mt-1">Mínimo 6 caracteres</p>
              )}
            </div>
          </div>
          <DialogFooter>
            <button onClick={() => setShowPasswordModal(false)} className="px-4 py-2 rounded-lg border border-border text-sm hover:bg-muted transition-colors">
              Cancelar
            </button>
            <button onClick={handleChangePassword} className="px-4 py-2 rounded-lg gradient-primary text-primary-foreground text-sm font-medium">
              Confirmar
            </button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

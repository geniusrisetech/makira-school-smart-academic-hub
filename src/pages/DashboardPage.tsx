import { StatCard } from "@/components/StatCard";
import { DataCard, PageHeader } from "@/components/PageComponents";
import { useAppContext } from "@/components/AppLayout";
import {
  Users, GraduationCap, BookOpen, CreditCard, TrendingUp,
  Calendar, Clock, CheckCircle, Star, ArrowUpRight, Sparkles,
  Zap, Target, Award, BarChart3, AlertTriangle, FileText, Activity
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, PieChart, Pie, Cell, BarChart, Bar
} from "recharts";

const performanceData = [
  { month: "Jan", media: 14.2 }, { month: "Fev", media: 15.1 },
  { month: "Mar", media: 13.8 }, { month: "Abr", media: 15.5 },
  { month: "Mai", media: 16.2 }, { month: "Jun", media: 15.8 },
];

const weeklyData = [
  { day: "Seg", horas: 6 }, { day: "Ter", horas: 5 },
  { day: "Qua", horas: 7 }, { day: "Qui", horas: 4 },
  { day: "Sex", horas: 8 }, { day: "Sáb", horas: 3 },
];

const paymentPie = [
  { name: "Pago", value: 68, color: "hsl(152, 60%, 42%)" },
  { name: "Pendente", value: 22, color: "hsl(38, 92%, 50%)" },
  { name: "Atrasado", value: 10, color: "hsl(0, 72%, 51%)" },
];

const enrollmentTrend = [
  { month: "Jan", count: 180 }, { month: "Fev", count: 210 },
  { month: "Mar", count: 245 }, { month: "Abr", count: 320 },
  { month: "Mai", count: 380 }, { month: "Jun", count: 420 },
];

const managerActivities = [
  { text: "Novo estudante matriculado — Ana Silva", time: "Há 5 min", icon: Users, color: "bg-primary/10 text-primary" },
  { text: "Notas de Matemática publicadas", time: "Há 30 min", icon: Star, color: "bg-warning/10 text-warning" },
  { text: "Pagamento recebido — 15.000 MZN", time: "Há 1h", icon: CreditCard, color: "bg-success/10 text-success" },
  { text: "Teste de Física agendado para 15/04", time: "Há 2h", icon: Calendar, color: "bg-primary/10 text-primary" },
];

const teacherActivities = [
  { text: "Trabalho de Ana Silva submetido", time: "Há 10 min", icon: BookOpen, color: "bg-primary/10 text-primary" },
  { text: "Notas de Matemática publicadas", time: "Há 30 min", icon: Star, color: "bg-warning/10 text-warning" },
  { text: "Novo teste de Física criado", time: "Há 1h", icon: Calendar, color: "bg-primary/10 text-primary" },
  { text: "5 trabalhos pendentes de avaliação", time: "Há 2h", icon: Clock, color: "bg-destructive/10 text-destructive" },
];

const studentActivities = [
  { text: "Nota de Matemática publicada — 17.5", time: "Há 30 min", icon: Star, color: "bg-warning/10 text-warning" },
  { text: "Teste de Física agendado para 15/04", time: "Há 1h", icon: Calendar, color: "bg-primary/10 text-primary" },
  { text: "Trabalho de Português aceite", time: "Há 2h", icon: CheckCircle, color: "bg-success/10 text-success" },
  { text: "Prazo de entrega — Biologia (18 Abr)", time: "Há 4h", icon: Clock, color: "bg-destructive/10 text-destructive" },
];

const upcomingEvents = [
  { title: "Teste de Matemática", date: "12 Abr", type: "exam" },
  { title: "Entrega — Trabalho de Português", date: "14 Abr", type: "assignment" },
  { title: "Reunião de Conselho Pedagógico", date: "16 Abr", type: "meeting" },
  { title: "Início do 2º Semestre", date: "20 Abr", type: "event" },
];

const eventTypeColor: Record<string, string> = {
  exam: "border-l-warning",
  assignment: "border-l-primary",
  meeting: "border-l-muted-foreground",
  event: "border-l-success",
};

const managerAlerts = [
  { text: "12 propinas com mais de 30 dias de atraso", icon: AlertTriangle, severity: "high", path: "/payments" },
  { text: "3 estudantes sem turma alocada", icon: Users, severity: "medium", path: "/classes" },
  { text: "Falta definir calendário do 2º semestre", icon: Calendar, severity: "low", path: "/academic-calendar" },
];

const quickActions = [
  { label: "Novo Estudante", icon: Users, path: "/students" },
  { label: "Criar Teste", icon: FileText, path: "/exams" },
  { label: "Relatórios", icon: BarChart3, path: "/reports" },
  { label: "Auditoria", icon: Activity, path: "/audit" },
];

export default function DashboardPage() {
  const { role } = useAppContext();

  const navigate = useNavigate();
  const activities = role === "student" ? studentActivities : role === "teacher" ? teacherActivities : managerActivities;
  const greeting = new Date().getHours() < 12 ? "Bom dia" : new Date().getHours() < 18 ? "Boa tarde" : "Boa noite";

  return (
    <div className="space-y-4 md:space-y-6 animate-fade-in">
      {/* Welcome */}
      <div className="rounded-2xl gradient-primary p-4 md:p-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 rounded-full bg-primary-foreground/5 -translate-y-10 translate-x-10" />
        <div className="relative">
          <p className="text-primary-foreground/70 text-xs font-medium">{greeting} 👋</p>
          <h1 className="text-lg md:text-xl font-display font-bold text-primary-foreground mt-1">
            {role === "student" ? "Bem-vindo, Estudante" : role === "teacher" ? "Bem-vindo, Professor" : "Painel de Gestão"}
          </h1>
          <p className="text-primary-foreground/60 text-xs mt-1 max-w-md">
            {role === "student"
              ? "Acompanhe notas, trabalhos e progresso."
              : role === "teacher"
              ? "Gerencie turmas e avalie trabalhos."
              : "Visão geral do sistema Makira School."}
          </p>
        </div>
      </div>

      {/* Manager quick actions */}
      {role === "manager" && (
        <div className="grid grid-cols-4 gap-2 md:gap-3">
          {quickActions.map((a) => (
            <button key={a.label} onClick={() => navigate(a.path)} className="flex flex-col items-center gap-1.5 p-3 md:p-4 rounded-xl bg-card border border-border shadow-card hover:shadow-elevated hover:-translate-y-0.5 transition-all">
              <div className="p-2 rounded-xl bg-primary/10">
                <a.icon className="w-4 h-4 md:w-5 md:h-5 text-primary" />
              </div>
              <span className="text-[10px] md:text-xs font-medium text-foreground text-center leading-tight">{a.label}</span>
            </button>
          ))}
        </div>
      )}

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 md:gap-3">
        {role === "manager" && (
          <>
            <StatCard title="Estudantes" value="1,247" change="+12 este mês" icon={Users} variant="gradient" sparkData={[100, 120, 115, 130, 128, 147]} />
            <StatCard title="Docentes" value="86" change="3 novos" icon={GraduationCap} variant="default" sparkData={[80, 82, 83, 84, 85, 86]} />
            <StatCard title="Cursos" value="24" icon={BookOpen} variant="default" />
            <StatCard title="Propinas Pendentes" value="32" change="↓ 8%" icon={CreditCard} variant="warning" />
          </>
        )}
        {role === "teacher" && (
          <>
            <StatCard title="Turmas" value="5" icon={BookOpen} variant="gradient" />
            <StatCard title="Estudantes" value="156" icon={Users} variant="default" sparkData={[140, 145, 148, 150, 153, 156]} />
            <StatCard title="P/ Avaliar" value="23" icon={Clock} variant="warning" />
            <StatCard title="Média Geral" value="15.2" change="+0.8" icon={TrendingUp} variant="success" sparkData={[14.0, 14.3, 14.8, 15.0, 15.1, 15.2]} />
          </>
        )}
        {role === "student" && (
          <>
            <StatCard title="Média Atual" value="16.4" change="+1.2" icon={TrendingUp} variant="gradient" sparkData={[14.5, 15.0, 15.3, 15.8, 16.1, 16.4]} />
            <StatCard title="Disciplinas" value="6" icon={BookOpen} variant="default" />
            <StatCard title="Presenças" value="94%" icon={CheckCircle} variant="success" />
            <StatCard title="Propinas" value="Em dia" icon={CreditCard} variant="default" />
          </>
        )}
      </div>

      {/* Manager alerts */}
      {role === "manager" && (
        <div className="bg-card border border-border rounded-xl p-3 md:p-4 shadow-card">
          <h3 className="font-display font-bold text-sm mb-3 flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-warning" />
            Alertas do Sistema
          </h3>
          <div className="space-y-2">
            {managerAlerts.map((a, i) => (
              <div key={i} className={`flex items-center gap-3 p-2.5 rounded-lg ${a.severity === 'high' ? 'bg-destructive/5 border border-destructive/10' : a.severity === 'medium' ? 'bg-warning/5 border border-warning/10' : 'bg-muted/50 border border-border'}`}>
                <a.icon className={`w-4 h-4 ${a.severity === 'high' ? 'text-destructive' : a.severity === 'medium' ? 'text-warning' : 'text-muted-foreground'}`} />
                <span className="text-sm text-foreground flex-1">{a.text}</span>
                <button onClick={() => navigate(a.path)} className="text-[10px] font-semibold text-primary hover:underline">Ver</button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-3 md:gap-4">
        <DataCard title={role === "manager" ? "Matrículas" : "Desempenho"} className="lg:col-span-2">
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={role === "manager" ? enrollmentTrend : performanceData}>
              <defs>
                <linearGradient id="colorArea" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="hsl(217, 91%, 50%)" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="hsl(217, 91%, 50%)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(214, 18%, 91%)" />
              <XAxis dataKey={role === "manager" ? "month" : "month"} tick={{ fontSize: 11 }} stroke="hsl(215, 14%, 50%)" />
              <YAxis tick={{ fontSize: 11 }} stroke="hsl(215, 14%, 50%)" />
              <Tooltip contentStyle={{ borderRadius: '12px', border: '1px solid hsl(214, 18%, 91%)', fontSize: '12px' }} />
              <Area type="monotone" dataKey={role === "manager" ? "count" : "media"} stroke="hsl(217, 91%, 50%)" fill="url(#colorArea)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </DataCard>

        <DataCard title="Propinas (MZN)">
          <ResponsiveContainer width="100%" height={150}>
            <PieChart>
              <Pie data={paymentPie} cx="50%" cy="50%" innerRadius={40} outerRadius={60} dataKey="value" paddingAngle={3} strokeWidth={0}>
                {paymentPie.map((entry, i) => (
                  <Cell key={i} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
          <div className="flex justify-center gap-3 mt-1">
            {paymentPie.map((p) => (
              <div key={p.name} className="flex items-center gap-1.5 text-[10px] text-muted-foreground">
                <span className="w-2 h-2 rounded-full" style={{ background: p.color }} />
                {p.name}
              </div>
            ))}
          </div>
        </DataCard>
      </div>

      {/* Activity + Events */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-3 md:gap-4">
        <DataCard title={role === "student" ? "Minha Atividade" : "Atividade Recente"}>
          <div className="space-y-0.5">
            {activities.map((a, i) => (
              <div key={i} className="flex items-center gap-3 p-2 rounded-xl hover:bg-muted/50 transition-all group cursor-pointer">
                <div className={`p-2 rounded-xl flex-shrink-0 ${a.color}`}>
                  <a.icon className="w-3.5 h-3.5" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-foreground truncate">{a.text}</p>
                  <p className="text-[10px] text-muted-foreground">{a.time}</p>
                </div>
                <ArrowUpRight className="w-3 h-3 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
            ))}
          </div>
        </DataCard>

        <DataCard title="Próximos Eventos">
          <div className="space-y-2">
            {upcomingEvents.map((e, i) => (
              <div key={i} className={`flex items-center gap-3 p-2.5 rounded-xl bg-muted/30 hover:bg-muted/50 transition-all border-l-[3px] ${eventTypeColor[e.type]} cursor-pointer`}>
                <div className="text-center min-w-[40px]">
                  <p className="text-[10px] text-muted-foreground uppercase">{e.date.split(" ")[1]}</p>
                  <p className="text-lg font-display font-bold text-foreground">{e.date.split(" ")[0]}</p>
                </div>
                <div className="flex-1">
                  <p className="text-xs font-medium text-foreground">{e.title}</p>
                  <p className="text-[10px] text-muted-foreground capitalize">{e.type === "exam" ? "Teste" : e.type === "assignment" ? "Trabalho" : e.type === "meeting" ? "Reunião" : "Evento"}</p>
                </div>
              </div>
            ))}
          </div>
        </DataCard>

        <DataCard title="Horas de Estudo">
          <ResponsiveContainer width="100%" height={150}>
            <BarChart data={weeklyData}>
              <XAxis dataKey="day" tick={{ fontSize: 10 }} stroke="hsl(215, 14%, 50%)" />
              <Tooltip contentStyle={{ borderRadius: '10px', fontSize: '11px' }} />
              <Bar dataKey="horas" fill="hsl(217, 91%, 50%)" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
          <p className="text-center text-[10px] text-muted-foreground mt-1">Total: <span className="font-bold text-foreground">33h</span> esta semana</p>
        </DataCard>
      </div>

      {/* AI Suggestion */}
      <div className="rounded-xl bg-primary/5 border border-primary/10 p-3 md:p-4">
        <div className="flex items-start gap-3">
          <div className="p-2 rounded-xl bg-primary/10 flex-shrink-0">
            <Sparkles className="w-4 h-4 text-primary" />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <h3 className="font-display font-bold text-foreground text-sm">Sugestão Inteligente</h3>
              <span className="text-[9px] font-bold px-1.5 py-0.5 rounded-full bg-primary/10 text-primary">IA</span>
            </div>
            <p className="text-muted-foreground text-xs mt-1 leading-relaxed">
              {role === "student"
                ? "Com base nas suas notas, sugerimos dedicar mais tempo a Física. Experimente o quiz interativo no Assistente IA."
                : role === "teacher"
                ? "A turma B apresentou queda de 1.3 pontos em Física. Considere agendar uma sessão extra."
                : "12 propinas com mais de 30 dias. A turma B precisa de reforço em Física — média caiu 1.3 pontos."}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

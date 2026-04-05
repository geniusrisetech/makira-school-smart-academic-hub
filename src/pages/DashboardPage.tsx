import { StatCard } from "@/components/StatCard";
import { DataCard, PageHeader } from "@/components/PageComponents";
import { useAppContext } from "@/components/AppLayout";
import {
  Users, GraduationCap, BookOpen, CreditCard, TrendingUp,
  Calendar, Clock, CheckCircle, Star, ArrowUpRight, Sparkles,
  Zap, Target, Award, BarChart3
} from "lucide-react";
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
  { name: "Pago", value: 68, color: "hsl(160, 70%, 40%)" },
  { name: "Pendente", value: 22, color: "hsl(38, 92%, 50%)" },
  { name: "Atrasado", value: 10, color: "hsl(0, 72%, 51%)" },
];

const managerActivities = [
  { text: "Novo estudante matriculado — Ana Silva", time: "Há 5 min", icon: Users, color: "bg-primary/10 text-primary" },
  { text: "Notas de Matemática publicadas", time: "Há 30 min", icon: Star, color: "bg-warning/10 text-warning" },
  { text: "Pagamento recebido — 15.000 MZN", time: "Há 1h", icon: CreditCard, color: "bg-success/10 text-success" },
  { text: "Teste de Física agendado para 15/04", time: "Há 2h", icon: Calendar, color: "bg-info/10 text-info" },
];

const teacherActivities = [
  { text: "Trabalho de Ana Silva submetido", time: "Há 10 min", icon: BookOpen, color: "bg-primary/10 text-primary" },
  { text: "Notas de Matemática publicadas", time: "Há 30 min", icon: Star, color: "bg-warning/10 text-warning" },
  { text: "Novo teste de Física criado", time: "Há 1h", icon: Calendar, color: "bg-info/10 text-info" },
  { text: "5 trabalhos pendentes de avaliação", time: "Há 2h", icon: Clock, color: "bg-destructive/10 text-destructive" },
];

const studentActivities = [
  { text: "Nota de Matemática publicada — 17.5", time: "Há 30 min", icon: Star, color: "bg-warning/10 text-warning" },
  { text: "Teste de Física agendado para 15/04", time: "Há 1h", icon: Calendar, color: "bg-info/10 text-info" },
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
  meeting: "border-l-secondary",
  event: "border-l-success",
};

const quickActions = [
  { label: "Novo Estudante", icon: Users, color: "gradient-primary" },
  { label: "Criar Teste", icon: Target, color: "gradient-accent" },
  { label: "Ver Relatórios", icon: BarChart3, color: "gradient-ocean" },
  { label: "Mensagens", icon: Sparkles, color: "gradient-warm" },
];

export default function DashboardPage() {
  const { role } = useAppContext();

  const activities = role === "student" ? studentActivities : role === "teacher" ? teacherActivities : managerActivities;
  const greeting = new Date().getHours() < 12 ? "Bom dia" : new Date().getHours() < 18 ? "Boa tarde" : "Boa noite";

  return (
    <div className="space-y-5 md:space-y-6 animate-fade-in">
      {/* Welcome Banner */}
      <div className="rounded-2xl gradient-primary p-5 md:p-7 relative overflow-hidden shadow-glow">
        <div className="absolute top-0 right-0 w-40 h-40 rounded-full bg-primary-foreground/5 -translate-y-12 translate-x-12" />
        <div className="absolute bottom-0 left-1/2 w-60 h-60 rounded-full bg-primary-foreground/3 translate-y-40" />
        <div className="relative flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <p className="text-primary-foreground/70 text-sm font-medium">{greeting} 👋</p>
            <h1 className="text-xl md:text-2xl font-display font-extrabold text-primary-foreground mt-1 tracking-tight">
              {role === "student" ? "Bem-vindo de volta, Estudante" : role === "teacher" ? "Bem-vindo, Professor" : "Painel de Gestão"}
            </h1>
            <p className="text-primary-foreground/60 text-xs md:text-sm mt-1.5 max-w-md">
              {role === "student"
                ? "Acompanhe as suas notas, trabalhos e progresso académico."
                : role === "teacher"
                ? "Gerencie turmas, avalie trabalhos e acompanhe o desempenho."
                : "Visão geral completa do sistema académico Makira School."}
            </p>
          </div>
          {role === "manager" && (
            <div className="flex gap-2 flex-wrap">
              {quickActions.map((a) => (
                <button key={a.label} className="flex items-center gap-2 px-3 py-2 rounded-xl bg-primary-foreground/10 hover:bg-primary-foreground/20 text-primary-foreground text-xs font-semibold transition-all duration-200 hover:scale-105">
                  <a.icon className="w-3.5 h-3.5" />
                  {a.label}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
        {role === "manager" && (
          <>
            <StatCard title="Total Estudantes" value="1,247" change="+12 este mês" icon={Users} variant="gradient" sparkData={[100, 120, 115, 130, 128, 147]} />
            <StatCard title="Docentes Ativos" value="86" change="3 novos" icon={GraduationCap} variant="default" sparkData={[80, 82, 83, 84, 85, 86]} />
            <StatCard title="Cursos" value="24" icon={BookOpen} variant="info" />
            <StatCard title="Propinas Pendentes" value="32" change="↓ 8%" icon={CreditCard} variant="warning" />
          </>
        )}
        {role === "teacher" && (
          <>
            <StatCard title="Minhas Turmas" value="5" icon={BookOpen} variant="gradient" />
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
            <StatCard title="Propinas" value="Em dia" icon={CreditCard} variant="info" />
          </>
        )}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-3 md:gap-4">
        <DataCard title="Desempenho Académico" className="lg:col-span-2">
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={performanceData}>
              <defs>
                <linearGradient id="colorMedia" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="hsl(250, 80%, 62%)" stopOpacity={0.25} />
                  <stop offset="95%" stopColor="hsl(250, 80%, 62%)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(230, 18%, 90%)" />
              <XAxis dataKey="month" tick={{ fontSize: 11 }} stroke="hsl(230, 12%, 48%)" />
              <YAxis domain={[10, 20]} tick={{ fontSize: 11 }} stroke="hsl(230, 12%, 48%)" />
              <Tooltip contentStyle={{ borderRadius: '14px', border: '1px solid hsl(230, 18%, 90%)', fontSize: '12px', boxShadow: '0 4px 20px rgba(0,0,0,0.08)' }} />
              <Area type="monotone" dataKey="media" stroke="hsl(250, 80%, 62%)" fill="url(#colorMedia)" strokeWidth={2.5} />
            </AreaChart>
          </ResponsiveContainer>
        </DataCard>

        <DataCard title="Propinas (MZN)">
          <ResponsiveContainer width="100%" height={160}>
            <PieChart>
              <Pie data={paymentPie} cx="50%" cy="50%" innerRadius={45} outerRadius={68} dataKey="value" paddingAngle={4} strokeWidth={0}>
                {paymentPie.map((entry, i) => (
                  <Cell key={i} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
          <div className="flex justify-center gap-4 mt-1">
            {paymentPie.map((p) => (
              <div key={p.name} className="flex items-center gap-1.5 text-[11px] text-muted-foreground">
                <span className="w-2 h-2 rounded-full" style={{ background: p.color }} />
                {p.name}
              </div>
            ))}
          </div>
        </DataCard>
      </div>

      {/* Activity + Events + Study hours */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-3 md:gap-4">
        <DataCard title={role === "student" ? "A Minha Atividade" : "Atividade Recente"}>
          <div className="space-y-0.5">
            {activities.map((a, i) => (
              <div key={i} className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-muted/50 transition-all duration-200 group cursor-pointer">
                <div className={`p-2 rounded-xl flex-shrink-0 transition-transform duration-200 group-hover:scale-110 ${a.color}`}>
                  <a.icon className="w-4 h-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-foreground truncate">{a.text}</p>
                  <p className="text-[10px] text-muted-foreground">{a.time}</p>
                </div>
                <ArrowUpRight className="w-3.5 h-3.5 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
            ))}
          </div>
        </DataCard>

        <DataCard title="Próximos Eventos">
          <div className="space-y-2">
            {upcomingEvents.map((e, i) => (
              <div key={i} className={`flex items-center gap-3 p-3 rounded-xl bg-muted/30 hover:bg-muted/60 transition-all duration-200 border-l-[3px] ${eventTypeColor[e.type]} cursor-pointer group`}>
                <div className="text-center min-w-[44px]">
                  <p className="text-[10px] text-muted-foreground uppercase font-medium">{e.date.split(" ")[1]}</p>
                  <p className="text-lg font-display font-extrabold text-foreground">{e.date.split(" ")[0]}</p>
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-foreground group-hover:text-primary transition-colors">{e.title}</p>
                  <p className="text-[10px] text-muted-foreground capitalize">{e.type === "exam" ? "Teste" : e.type === "assignment" ? "Trabalho" : e.type === "meeting" ? "Reunião" : "Evento"}</p>
                </div>
              </div>
            ))}
          </div>
        </DataCard>

        <DataCard title="Horas de Estudo">
          <ResponsiveContainer width="100%" height={160}>
            <BarChart data={weeklyData}>
              <defs>
                <linearGradient id="barGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="hsl(250, 80%, 62%)" />
                  <stop offset="100%" stopColor="hsl(190, 85%, 48%)" />
                </linearGradient>
              </defs>
              <XAxis dataKey="day" tick={{ fontSize: 10 }} stroke="hsl(230, 12%, 48%)" />
              <Tooltip contentStyle={{ borderRadius: '12px', fontSize: '11px' }} />
              <Bar dataKey="horas" fill="url(#barGrad)" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
          <p className="text-center text-[11px] text-muted-foreground mt-1">Total: <span className="font-bold text-foreground">33h</span> esta semana</p>
        </DataCard>
      </div>

      {/* AI Suggestion */}
      <div className="rounded-2xl gradient-accent p-4 md:p-6 shadow-glow relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 rounded-full bg-primary-foreground/5 -translate-y-10 translate-x-10" />
        <div className="flex items-start gap-3 relative">
          <div className="p-2.5 rounded-xl bg-primary-foreground/15 flex-shrink-0 animate-pulse-soft">
            <Sparkles className="w-5 h-5 text-primary-foreground" />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <h3 className="font-display font-bold text-primary-foreground text-sm md:text-base">Sugestão Inteligente</h3>
              <span className="text-[9px] font-bold px-2 py-0.5 rounded-full bg-primary-foreground/20 text-primary-foreground">IA</span>
            </div>
            <p className="text-primary-foreground/75 text-xs md:text-sm mt-1.5 leading-relaxed">
              {role === "student"
                ? "Com base nas suas notas recentes, sugerimos dedicar mais tempo a Física — a sua média desceu 0.9 pontos. Experimente o quiz interativo no Assistente IA para reforçar os conceitos."
                : role === "teacher"
                ? "A turma B apresentou queda de 1.3 pontos em Física este mês. Considere agendar uma sessão extra e criar flashcards automáticos para os alunos."
                : "Recomendamos reforçar Física — a média da turma B caiu 1.3 pontos. 12 propinas estão com mais de 30 dias de atraso."}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

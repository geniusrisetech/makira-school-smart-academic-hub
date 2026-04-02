import { StatCard } from "@/components/StatCard";
import { DataCard, PageHeader } from "@/components/PageComponents";
import { useAppContext } from "@/components/AppLayout";
import {
  Users, GraduationCap, BookOpen, CreditCard, TrendingUp,
  Calendar, Clock, CheckCircle, Star, ArrowUpRight, Sparkles
} from "lucide-react";
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, PieChart, Pie, Cell
} from "recharts";

const performanceData = [
  { month: "Jan", media: 14.2 }, { month: "Fev", media: 15.1 },
  { month: "Mar", media: 13.8 }, { month: "Abr", media: 15.5 },
  { month: "Mai", media: 16.2 }, { month: "Jun", media: 15.8 },
];

const paymentPie = [
  { name: "Pago", value: 68, color: "hsl(152, 69%, 41%)" },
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

export default function DashboardPage() {
  const { role } = useAppContext();

  const activities = role === "student" ? studentActivities : role === "teacher" ? teacherActivities : managerActivities;

  return (
    <div className="space-y-4 md:space-y-6 animate-fade-in">
      <PageHeader
        title={`Bom dia, ${role === "student" ? "Estudante" : role === "teacher" ? "Professor" : "Administrador"} 👋`}
        description={role === "student" ? "Resumo do seu desempenho" : "Resumo do seu dia"}
      />

      {/* Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
        {role === "manager" && (
          <>
            <StatCard title="Total Estudantes" value="1,247" change="+12 este mês" icon={Users} variant="primary" />
            <StatCard title="Docentes Ativos" value="86" change="3 novos" icon={GraduationCap} variant="default" />
            <StatCard title="Cursos" value="24" icon={BookOpen} variant="info" />
            <StatCard title="Propinas Pendentes" value="32" change="↓ 8%" icon={CreditCard} variant="warning" />
          </>
        )}
        {role === "teacher" && (
          <>
            <StatCard title="Minhas Turmas" value="5" icon={BookOpen} variant="primary" />
            <StatCard title="Estudantes" value="156" icon={Users} variant="default" />
            <StatCard title="P/ Avaliar" value="23" icon={Clock} variant="warning" />
            <StatCard title="Média Geral" value="15.2" change="+0.8" icon={TrendingUp} variant="success" />
          </>
        )}
        {role === "student" && (
          <>
            <StatCard title="Média Atual" value="16.4" change="+1.2" icon={TrendingUp} variant="primary" />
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
                  <stop offset="5%" stopColor="hsl(168, 80%, 36%)" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="hsl(168, 80%, 36%)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(214, 18%, 92%)" />
              <XAxis dataKey="month" tick={{ fontSize: 11 }} stroke="hsl(215, 12%, 50%)" />
              <YAxis domain={[10, 20]} tick={{ fontSize: 11 }} stroke="hsl(215, 12%, 50%)" />
              <Tooltip contentStyle={{ borderRadius: '12px', border: '1px solid hsl(214, 18%, 92%)', fontSize: '12px' }} />
              <Area type="monotone" dataKey="media" stroke="hsl(168, 80%, 36%)" fill="url(#colorMedia)" strokeWidth={2.5} />
            </AreaChart>
          </ResponsiveContainer>
        </DataCard>

        <DataCard title="Propinas">
          <ResponsiveContainer width="100%" height={180}>
            <PieChart>
              <Pie data={paymentPie} cx="50%" cy="50%" innerRadius={50} outerRadius={72} dataKey="value" paddingAngle={4} strokeWidth={0}>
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

      {/* Bottom row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 md:gap-4">
        <DataCard title={role === "student" ? "A Minha Atividade" : "Atividade Recente"}>
          <div className="space-y-1">
            {activities.map((a, i) => (
              <div key={i} className="flex items-center gap-3 p-2.5 rounded-xl hover:bg-muted/50 transition-colors group cursor-pointer">
                <div className={`p-2 rounded-xl flex-shrink-0 ${a.color}`}>
                  <a.icon className="w-4 h-4" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-foreground truncate">{a.text}</p>
                  <p className="text-[11px] text-muted-foreground">{a.time}</p>
                </div>
                <ArrowUpRight className="w-4 h-4 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
            ))}
          </div>
        </DataCard>

        <DataCard title="Próximos Eventos">
          <div className="space-y-2">
            {upcomingEvents.map((e, i) => (
              <div key={i} className={`flex items-center gap-3 p-3 rounded-xl bg-muted/30 hover:bg-muted/60 transition-colors border-l-[3px] ${eventTypeColor[e.type]}`}>
                <div className="text-center min-w-[44px]">
                  <p className="text-[10px] text-muted-foreground uppercase">{e.date.split(" ")[1]}</p>
                  <p className="text-lg font-display font-bold text-foreground">{e.date.split(" ")[0]}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground">{e.title}</p>
                  <p className="text-[11px] text-muted-foreground capitalize">{e.type === "exam" ? "Teste" : e.type === "assignment" ? "Trabalho" : e.type === "meeting" ? "Reunião" : "Evento"}</p>
                </div>
              </div>
            ))}
          </div>
        </DataCard>
      </div>

      {/* AI Suggestion */}
      <div className="rounded-2xl gradient-primary p-4 md:p-5 shadow-glow">
        <div className="flex items-start gap-3">
          <div className="p-2.5 rounded-xl bg-primary-foreground/15 flex-shrink-0">
            <Sparkles className="w-5 h-5 text-primary-foreground" />
          </div>
          <div className="min-w-0">
            <h3 className="font-display font-bold text-primary-foreground text-sm md:text-base">Sugestão da IA</h3>
            <p className="text-primary-foreground/80 text-xs md:text-sm mt-1 leading-relaxed">
              {role === "student"
                ? "Com base nas suas notas recentes, sugerimos dedicar mais tempo a Física — a sua média desceu 0.9 pontos. Experimente rever os exercícios do capítulo 5."
                : role === "teacher"
                ? "A turma B apresentou queda de 1.3 pontos em Física este mês. Considere agendar uma sessão extra de revisão."
                : "Recomendamos reforçar Física — a média da turma B caiu 1.3 pontos. Considere agendar uma sessão extra."}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

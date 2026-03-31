import { StatCard } from "@/components/StatCard";
import { DataCard, PageHeader } from "@/components/PageComponents";
import { useAppContext } from "@/components/AppLayout";
import {
  Users, GraduationCap, BookOpen, CreditCard, TrendingUp,
  Calendar, Clock, AlertTriangle, CheckCircle, Star
} from "lucide-react";
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell
} from "recharts";

const performanceData = [
  { month: "Jan", media: 14.2 }, { month: "Fev", media: 15.1 },
  { month: "Mar", media: 13.8 }, { month: "Abr", media: 15.5 },
  { month: "Mai", media: 16.2 }, { month: "Jun", media: 15.8 },
];

const attendanceData = [
  { day: "Seg", presentes: 85, faltas: 15 },
  { day: "Ter", presentes: 90, faltas: 10 },
  { day: "Qua", presentes: 78, faltas: 22 },
  { day: "Qui", presentes: 92, faltas: 8 },
  { day: "Sex", presentes: 88, faltas: 12 },
];

const paymentPie = [
  { name: "Pago", value: 68, color: "hsl(152, 69%, 41%)" },
  { name: "Pendente", value: 22, color: "hsl(38, 92%, 50%)" },
  { name: "Atrasado", value: 10, color: "hsl(0, 72%, 51%)" },
];

const managerActivities = [
  { text: "Novo estudante matriculado — Ana Silva", time: "Há 5 min", icon: Users },
  { text: "Notas de Matemática publicadas", time: "Há 30 min", icon: Star },
  { text: "Pagamento recebido — João Santos", time: "Há 1h", icon: CreditCard },
  { text: "Teste de Física agendado para 15/04", time: "Há 2h", icon: Calendar },
  { text: "3 trabalhos pendentes de avaliação", time: "Há 3h", icon: Clock },
];

const teacherActivities = [
  { text: "Trabalho de Ana Silva submetido — Português", time: "Há 10 min", icon: BookOpen },
  { text: "Notas de Matemática publicadas com sucesso", time: "Há 30 min", icon: Star },
  { text: "Novo teste de Física criado para 15/04", time: "Há 1h", icon: Calendar },
  { text: "5 trabalhos pendentes de avaliação", time: "Há 2h", icon: Clock },
  { text: "Mensagem do Diretor Pedagógico", time: "Há 3h", icon: Users },
];

const studentActivities = [
  { text: "Nota de Matemática publicada — 17.5", time: "Há 30 min", icon: Star },
  { text: "Teste de Física agendado para 15/04", time: "Há 1h", icon: Calendar },
  { text: "Trabalho de Português aceite", time: "Há 2h", icon: CheckCircle },
  { text: "Nova mensagem do Prof. Silva", time: "Há 3h", icon: Users },
  { text: "Prazo de entrega — Biologia (18 Abr)", time: "Há 4h", icon: Clock },
];

const upcomingEvents = [
  { title: "Teste de Matemática", date: "12 Abr", type: "exam" },
  { title: "Entrega — Trabalho de Português", date: "14 Abr", type: "assignment" },
  { title: "Reunião de Conselho Pedagógico", date: "16 Abr", type: "meeting" },
  { title: "Início do 2º Semestre", date: "20 Abr", type: "event" },
];

export default function DashboardPage() { // refreshed
  const { role } = useAppContext();

  return (
    <div className="space-y-6 animate-fade-in">
      <PageHeader
        title={`Bom dia, ${role === "student" ? "Estudante" : role === "teacher" ? "Professor" : "Administrador"} 👋`}
        description={role === "student" ? "Aqui está o resumo do seu desempenho" : "Aqui está o resumo do seu dia"}
      />

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {role === "manager" && (
          <>
            <StatCard title="Total Estudantes" value="1,247" change="+12 este mês" icon={Users} variant="primary" />
            <StatCard title="Docentes Ativos" value="86" change="3 novos" icon={GraduationCap} variant="default" />
            <StatCard title="Cursos" value="24" icon={BookOpen} variant="info" />
            <StatCard title="Propinas Pendentes" value="32" change="↓ 8% vs mês anterior" icon={CreditCard} variant="warning" />
          </>
        )}
        {role === "teacher" && (
          <>
            <StatCard title="Minhas Turmas" value="5" icon={BookOpen} variant="primary" />
            <StatCard title="Estudantes" value="156" icon={Users} variant="default" />
            <StatCard title="Trabalhos p/ Avaliar" value="23" icon={Clock} variant="warning" />
            <StatCard title="Média Geral" value="15.2" change="+0.8" icon={TrendingUp} variant="success" />
          </>
        )}
        {role === "student" && (
          <>
            <StatCard title="Média Atual" value="16.4" change="+1.2 vs semestre anterior" icon={TrendingUp} variant="primary" />
            <StatCard title="Disciplinas" value="6" icon={BookOpen} variant="default" />
            <StatCard title="Presenças" value="94%" icon={CheckCircle} variant="success" />
            <StatCard title="Propinas" value="Em dia" icon={CreditCard} variant="info" />
          </>
        )}
      </div>

      {/* Charts row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <DataCard title="Desempenho Académico" className="lg:col-span-2">
          <ResponsiveContainer width="100%" height={240}>
            <AreaChart data={performanceData}>
              <defs>
                <linearGradient id="colorMedia" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="hsl(225, 73%, 57%)" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="hsl(225, 73%, 57%)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(220, 13%, 91%)" />
              <XAxis dataKey="month" tick={{ fontSize: 12 }} stroke="hsl(220, 9%, 46%)" />
              <YAxis domain={[10, 20]} tick={{ fontSize: 12 }} stroke="hsl(220, 9%, 46%)" />
              <Tooltip />
              <Area type="monotone" dataKey="media" stroke="hsl(225, 73%, 57%)" fill="url(#colorMedia)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </DataCard>

        <DataCard title="Propinas">
          <ResponsiveContainer width="100%" height={240}>
            <PieChart>
              <Pie data={paymentPie} cx="50%" cy="50%" innerRadius={55} outerRadius={80} dataKey="value" paddingAngle={4}>
                {paymentPie.map((entry, i) => (
                  <Cell key={i} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
          <div className="flex justify-center gap-4 mt-2">
            {paymentPie.map((p) => (
              <div key={p.name} className="flex items-center gap-1.5 text-xs text-muted-foreground">
                <span className="w-2.5 h-2.5 rounded-full" style={{ background: p.color }} />
                {p.name} ({p.value}%)
              </div>
            ))}
          </div>
        </DataCard>
      </div>

      {/* Bottom row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <DataCard title={role === "student" ? "A Minha Atividade" : "Atividade Recente"}>
          <div className="space-y-3">
            {(role === "student" ? studentActivities : role === "teacher" ? teacherActivities : managerActivities).map((a, i) => (
              <div key={i} className="flex items-start gap-3 py-2 border-b border-border last:border-0">
                <div className="p-2 rounded-lg bg-muted flex-shrink-0">
                  <a.icon className="w-4 h-4 text-muted-foreground" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-foreground">{a.text}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">{a.time}</p>
                </div>
              </div>
            ))}
          </div>
        </DataCard>

        <DataCard title="Próximos Eventos">
          <div className="space-y-3">
            {upcomingEvents.map((e, i) => (
              <div key={i} className="flex items-center gap-3 p-3 rounded-lg bg-muted/50 hover:bg-muted transition-colors">
                <div className="text-center min-w-[48px]">
                  <p className="text-xs text-muted-foreground">{e.date.split(" ")[1]}</p>
                  <p className="text-lg font-display font-bold text-foreground">{e.date.split(" ")[0]}</p>
                </div>
                <div className="h-10 w-px bg-border" />
                <div>
                  <p className="text-sm font-medium text-foreground">{e.title}</p>
                  <p className="text-xs text-muted-foreground capitalize">{e.type === "exam" ? "Teste" : e.type === "assignment" ? "Trabalho" : e.type === "meeting" ? "Reunião" : "Evento"}</p>
                </div>
              </div>
            ))}
          </div>
        </DataCard>
      </div>

      {/* AI Suggestion Banner */}
      <div className="rounded-xl gradient-primary p-5 shadow-elevated">
        <div className="flex items-start gap-4">
          <div className="p-3 rounded-lg bg-primary-foreground/20">
            <Star className="w-6 h-6 text-primary-foreground" />
          </div>
          <div>
            <h3 className="font-display font-bold text-primary-foreground text-lg">Sugestão da IA</h3>
            <p className="text-primary-foreground/80 text-sm mt-1">
              {role === "student"
                ? "Com base nas suas notas recentes, sugerimos dedicar mais tempo a Física — a sua média desceu 0.9 pontos. Experimente rever os exercícios do capítulo 5."
                : role === "teacher"
                ? "A turma B apresentou queda de 1.3 pontos em Física este mês. Considere agendar uma sessão extra de revisão e partilhar exercícios complementares com os estudantes."
                : "Com base no desempenho recente, recomendamos reforçar a disciplina de Física — a média da turma B caiu 1.3 pontos este mês. Considere agendar uma sessão extra de revisão."}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

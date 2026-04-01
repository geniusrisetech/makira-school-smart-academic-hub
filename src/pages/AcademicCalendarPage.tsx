import { PageHeader } from "@/components/PageComponents";
import { useState } from "react";
import { Calendar, Clock, MapPin, BookOpen, GraduationCap, Plus, ChevronLeft, ChevronRight } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useAppContext } from "@/components/AppLayout";

const calendarEvents = [
  { id: 1, title: "Início do 1º Semestre", date: "2025-02-03", type: "academic", description: "Abertura oficial do ano lectivo 2025" },
  { id: 2, title: "Período de Inscrições", date: "2025-02-03", end: "2025-02-28", type: "enrollment", description: "Prazo para matrículas e inscrições" },
  { id: 3, title: "Testes Intermédios", date: "2025-04-07", end: "2025-04-18", type: "exam", description: "Avaliações intercalares do 1º semestre" },
  { id: 4, title: "Férias da Páscoa", date: "2025-04-18", end: "2025-04-28", type: "holiday", description: "Período de férias" },
  { id: 5, title: "Exames do 1º Semestre", date: "2025-06-16", end: "2025-07-04", type: "exam", description: "Período de exames finais" },
  { id: 6, title: "Férias Intercalares", date: "2025-07-07", end: "2025-07-25", type: "holiday", description: "Pausa entre semestres" },
  { id: 7, title: "Início do 2º Semestre", date: "2025-07-28", type: "academic", description: "Retorno às aulas" },
  { id: 8, title: "Exames do 2º Semestre", date: "2025-11-17", end: "2025-12-05", type: "exam", description: "Exames finais do 2º semestre" },
  { id: 9, title: "Encerramento Lectivo", date: "2025-12-12", type: "academic", description: "Fim do ano lectivo 2025" },
];

const teacherSchedule = [
  { day: "Segunda", classes: [
    { time: "07:30-09:10", subject: "Programação I", class: "Turma A - 1º Ano", room: "Lab 1", students: 35 },
    { time: "09:20-11:00", subject: "Programação I", class: "Turma B - 1º Ano", room: "Lab 1", students: 28 },
    { time: "14:00-15:40", subject: "Programação II", class: "Turma A - 2º Ano", room: "Lab 2", students: 32 },
  ]},
  { day: "Terça", classes: [
    { time: "07:30-09:10", subject: "Programação I", class: "Turma A - 1º Ano", room: "Lab 1", students: 35 },
    { time: "11:10-12:50", subject: "Base de Dados", class: "Turma A - 2º Ano", room: "Sala 205", students: 30 },
  ]},
  { day: "Quarta", classes: [
    { time: "09:20-11:00", subject: "Programação II", class: "Turma A - 2º Ano", room: "Lab 2", students: 32 },
    { time: "14:00-15:40", subject: "Base de Dados", class: "Turma A - 2º Ano", room: "Lab 3", students: 30 },
  ]},
  { day: "Quinta", classes: [
    { time: "07:30-09:10", subject: "Programação I", class: "Turma B - 1º Ano", room: "Lab 1", students: 28 },
    { time: "09:20-11:00", subject: "Programação I", class: "Turma A - 1º Ano", room: "Lab 1", students: 35 },
  ]},
  { day: "Sexta", classes: [
    { time: "07:30-09:10", subject: "Base de Dados", class: "Turma A - 2º Ano", room: "Lab 3", students: 30 },
    { time: "11:10-12:50", subject: "Programação II", class: "Turma A - 2º Ano", room: "Lab 2", students: 32 },
  ]},
];

const studentSchedule = [
  { day: "Segunda", classes: [
    { time: "07:30-09:10", subject: "Programação I", teacher: "Prof. João Silva", room: "Lab 1" },
    { time: "09:20-11:00", subject: "Álgebra Linear", teacher: "Prof. Ana Costa", room: "Sala 101" },
    { time: "11:10-12:50", subject: "Cálculo I", teacher: "Prof. Ana Costa", room: "Sala 102" },
  ]},
  { day: "Terça", classes: [
    { time: "07:30-09:10", subject: "Programação I", teacher: "Prof. João Silva", room: "Lab 1" },
    { time: "09:20-11:00", subject: "Inglês Técnico", teacher: "Prof. Lisa Brown", room: "Sala 110" },
  ]},
  { day: "Quarta", classes: [
    { time: "07:30-09:10", subject: "Álgebra Linear", teacher: "Prof. Ana Costa", room: "Sala 101" },
    { time: "09:20-11:00", subject: "Cálculo I", teacher: "Prof. Ana Costa", room: "Sala 102" },
    { time: "14:00-15:40", subject: "Física I", teacher: "Prof. Carlos Mendes", room: "Lab 2" },
  ]},
  { day: "Quinta", classes: [
    { time: "07:30-09:10", subject: "Programação I", teacher: "Prof. João Silva", room: "Lab 1" },
    { time: "09:20-11:00", subject: "Física I", teacher: "Prof. Carlos Mendes", room: "Lab 2" },
  ]},
  { day: "Sexta", classes: [
    { time: "07:30-09:10", subject: "Cálculo I", teacher: "Prof. Ana Costa", room: "Sala 102" },
    { time: "09:20-11:00", subject: "Inglês Técnico", teacher: "Prof. Lisa Brown", room: "Sala 110" },
  ]},
];

const typeColor: Record<string, string> = {
  academic: "bg-primary/10 text-primary border-primary/20",
  enrollment: "bg-info/10 text-info border-info/20",
  exam: "bg-warning/10 text-warning border-warning/20",
  holiday: "bg-success/10 text-success border-success/20",
};
const typeLabel: Record<string, string> = { academic: "Académico", enrollment: "Matrículas", exam: "Avaliações", holiday: "Férias" };

const months = ["Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho", "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"];

export default function AcademicCalendarPage() {
  const { role } = useAppContext();
  const [currentMonth, setCurrentMonth] = useState(3); // April

  const schedule = role === "teacher" ? teacherSchedule : studentSchedule;

  return (
    <div className="space-y-6 animate-fade-in">
      <PageHeader title="Calendário Académico" description={role === "teacher" ? "As suas aulas, horários e eventos académicos" : role === "student" ? "O seu horário e eventos do ano lectivo" : "Gestão do calendário académico institucional"}>
        {role === "manager" && (
          <button className="px-4 py-2 rounded-lg gradient-primary text-primary-foreground text-sm font-medium flex items-center gap-2 shadow-elevated">
            <Plus className="w-4 h-4" /> Novo Evento
          </button>
        )}
      </PageHeader>

      <Tabs defaultValue="schedule">
        <TabsList className="bg-card border border-border">
          <TabsTrigger value="schedule"><Clock className="w-4 h-4 mr-1.5" />Meu Horário</TabsTrigger>
          <TabsTrigger value="calendar"><Calendar className="w-4 h-4 mr-1.5" />Calendário Anual</TabsTrigger>
        </TabsList>

        <TabsContent value="schedule" className="space-y-4">
          <div className="grid gap-4 lg:grid-cols-5">
            {schedule.map((day) => (
              <div key={day.day} className="bg-card border border-border rounded-xl overflow-hidden shadow-card">
                <div className="gradient-primary p-3">
                  <h3 className="font-display font-semibold text-primary-foreground text-sm text-center">{day.day}</h3>
                </div>
                <div className="p-3 space-y-2">
                  {day.classes.map((c, j) => (
                    <div key={j} className="p-3 rounded-lg bg-muted/50 border border-border hover:shadow-card transition-all">
                      <p className="text-[10px] font-bold text-primary mb-1">{c.time}</p>
                      <p className="text-xs font-semibold text-foreground">{c.subject}</p>
                      {"teacher" in c ? (
                        <>
                          <p className="text-[10px] text-muted-foreground mt-1 flex items-center gap-1"><GraduationCap className="w-3 h-3" />{c.teacher}</p>
                          <p className="text-[10px] text-muted-foreground flex items-center gap-1"><MapPin className="w-3 h-3" />{c.room}</p>
                        </>
                      ) : (
                        <>
                          <p className="text-[10px] text-muted-foreground mt-1">{(c as any).class}</p>
                          <div className="flex items-center justify-between mt-1">
                            <span className="text-[10px] text-muted-foreground flex items-center gap-1"><MapPin className="w-3 h-3" />{c.room}</span>
                            {"students" in c && <span className="text-[10px] text-muted-foreground">{(c as any).students} alunos</span>}
                          </div>
                        </>
                      )}
                    </div>
                  ))}
                  {day.classes.length === 0 && <p className="text-xs text-muted-foreground text-center py-4">Sem aulas</p>}
                </div>
              </div>
            ))}
          </div>

          {/* Summary stats */}
          <div className="grid gap-3 sm:grid-cols-3">
            {role === "teacher" ? (
              <>
                <div className="bg-card border border-border rounded-xl p-4 shadow-card text-center">
                  <p className="text-2xl font-display font-bold text-foreground">12</p>
                  <p className="text-xs text-muted-foreground">Aulas por semana</p>
                </div>
                <div className="bg-card border border-border rounded-xl p-4 shadow-card text-center">
                  <p className="text-2xl font-display font-bold text-foreground">4</p>
                  <p className="text-xs text-muted-foreground">Disciplinas</p>
                </div>
                <div className="bg-card border border-border rounded-xl p-4 shadow-card text-center">
                  <p className="text-2xl font-display font-bold text-foreground">125</p>
                  <p className="text-xs text-muted-foreground">Total de alunos</p>
                </div>
              </>
            ) : (
              <>
                <div className="bg-card border border-border rounded-xl p-4 shadow-card text-center">
                  <p className="text-2xl font-display font-bold text-foreground">12</p>
                  <p className="text-xs text-muted-foreground">Aulas por semana</p>
                </div>
                <div className="bg-card border border-border rounded-xl p-4 shadow-card text-center">
                  <p className="text-2xl font-display font-bold text-foreground">5</p>
                  <p className="text-xs text-muted-foreground">Disciplinas</p>
                </div>
                <div className="bg-card border border-border rounded-xl p-4 shadow-card text-center">
                  <p className="text-2xl font-display font-bold text-foreground">30h</p>
                  <p className="text-xs text-muted-foreground">Horas semanais</p>
                </div>
              </>
            )}
          </div>
        </TabsContent>

        <TabsContent value="calendar" className="space-y-4">
          {/* Month nav */}
          <div className="flex items-center justify-between bg-card border border-border rounded-xl p-4 shadow-card">
            <button onClick={() => setCurrentMonth((p) => Math.max(0, p - 1))} className="p-2 rounded-lg hover:bg-muted transition-colors"><ChevronLeft className="w-5 h-5 text-foreground" /></button>
            <h3 className="font-display font-bold text-lg text-foreground">{months[currentMonth]} 2025</h3>
            <button onClick={() => setCurrentMonth((p) => Math.min(11, p + 1))} className="p-2 rounded-lg hover:bg-muted transition-colors"><ChevronRight className="w-5 h-5 text-foreground" /></button>
          </div>

          {/* Events for current month */}
          <div className="space-y-3">
            {calendarEvents
              .filter((e) => new Date(e.date).getMonth() === currentMonth)
              .map((e) => (
                <div key={e.id} className={`border rounded-xl p-4 shadow-card ${typeColor[e.type]}`}>
                  <div className="flex items-start justify-between">
                    <div>
                      <span className="text-[10px] font-semibold uppercase tracking-wider">{typeLabel[e.type]}</span>
                      <h4 className="font-display font-semibold text-foreground mt-1">{e.title}</h4>
                      <p className="text-xs text-muted-foreground mt-0.5">{e.description}</p>
                    </div>
                    <div className="text-right flex-shrink-0">
                      <p className="text-xs font-semibold text-foreground">{e.date}</p>
                      {e.end && <p className="text-[10px] text-muted-foreground">até {e.end}</p>}
                    </div>
                  </div>
                </div>
              ))}
            {calendarEvents.filter((e) => new Date(e.date).getMonth() === currentMonth).length === 0 && (
              <div className="bg-card border border-border rounded-xl p-8 text-center shadow-card">
                <Calendar className="w-10 h-10 text-muted-foreground mx-auto mb-2" />
                <p className="text-sm text-muted-foreground">Sem eventos neste mês</p>
              </div>
            )}
          </div>

          {/* Full year overview */}
          <div className="bg-card border border-border rounded-xl p-5 shadow-card">
            <h3 className="font-display font-semibold text-foreground mb-4">Visão Anual</h3>
            <div className="space-y-2">
              {calendarEvents.map((e) => (
                <div key={e.id} className="flex items-center gap-3 text-sm">
                  <span className={`w-2 h-2 rounded-full flex-shrink-0 ${e.type === "academic" ? "bg-primary" : e.type === "exam" ? "bg-warning" : e.type === "holiday" ? "bg-success" : "bg-info"}`} />
                  <span className="text-xs text-muted-foreground w-24 flex-shrink-0">{e.date}</span>
                  <span className="text-xs font-medium text-foreground">{e.title}</span>
                </div>
              ))}
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}

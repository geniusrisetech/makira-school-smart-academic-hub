import { PageHeader } from "@/components/PageComponents";
import { useState } from "react";
import { Calendar, Clock, MapPin, BookOpen, GraduationCap, Plus, ChevronLeft, ChevronRight, Users, Eye, FileText, AlertTriangle } from "lucide-react";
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
  // Specific class tests and assignments
  { id: 10, title: "Teste de Programação I", date: "2025-04-12", type: "test", description: "Teste intermédio - Turma A Informática" },
  { id: 11, title: "Entrega - Projecto Calculadora", date: "2025-04-15", type: "assignment", description: "Prazo de entrega do projecto de Programação I" },
  { id: 12, title: "Teste de Cálculo I", date: "2025-04-14", type: "test", description: "Teste intermédio - Turma A e B Informática" },
  { id: 13, title: "Teste de Álgebra Linear", date: "2025-04-16", type: "test", description: "Teste intermédio - 1º Ano" },
  { id: 14, title: "Entrega - Apresentação em Vídeo", date: "2025-04-22", type: "assignment", description: "Prazo de entrega - Gestão de Empresas" },
];

const teacherSchedule = [
  { day: "Segunda", short: "SEG", classes: [
    { time: "07:30-09:10", subject: "Programação I", class: "Turma A - 1º Ano", room: "Lab 1", students: 35, color: "bg-primary/10 border-primary/30 text-primary" },
    { time: "09:20-11:00", subject: "Programação I", class: "Turma B - 1º Ano", room: "Lab 1", students: 28, color: "bg-secondary/10 border-secondary/30 text-secondary" },
    { time: "14:00-15:40", subject: "Programação II", class: "Turma A - 2º Ano", room: "Lab 2", students: 32, color: "bg-info/10 border-info/30 text-info" },
  ]},
  { day: "Terça", short: "TER", classes: [
    { time: "07:30-09:10", subject: "Programação I", class: "Turma A - 1º Ano", room: "Lab 1", students: 35, color: "bg-primary/10 border-primary/30 text-primary" },
    { time: "11:10-12:50", subject: "Base de Dados", class: "Turma A - 2º Ano", room: "Sala 205", students: 30, color: "bg-warning/10 border-warning/30 text-warning" },
  ]},
  { day: "Quarta", short: "QUA", classes: [
    { time: "09:20-11:00", subject: "Programação II", class: "Turma A - 2º Ano", room: "Lab 2", students: 32, color: "bg-info/10 border-info/30 text-info" },
    { time: "14:00-15:40", subject: "Base de Dados", class: "Turma A - 2º Ano", room: "Lab 3", students: 30, color: "bg-warning/10 border-warning/30 text-warning" },
  ]},
  { day: "Quinta", short: "QUI", classes: [
    { time: "07:30-09:10", subject: "Programação I", class: "Turma B - 1º Ano", room: "Lab 1", students: 28, color: "bg-secondary/10 border-secondary/30 text-secondary" },
    { time: "09:20-11:00", subject: "Programação I", class: "Turma A - 1º Ano", room: "Lab 1", students: 35, color: "bg-primary/10 border-primary/30 text-primary" },
  ]},
  { day: "Sexta", short: "SEX", classes: [
    { time: "07:30-09:10", subject: "Base de Dados", class: "Turma A - 2º Ano", room: "Lab 3", students: 30, color: "bg-warning/10 border-warning/30 text-warning" },
    { time: "11:10-12:50", subject: "Programação II", class: "Turma A - 2º Ano", room: "Lab 2", students: 32, color: "bg-info/10 border-info/30 text-info" },
  ]},
];

const studentSchedule = [
  { day: "Segunda", short: "SEG", classes: [
    { time: "07:30-09:10", subject: "Programação I", teacher: "Prof. João Silva", room: "Lab 1", color: "bg-primary/10 border-primary/30 text-primary" },
    { time: "09:20-11:00", subject: "Álgebra Linear", teacher: "Prof. Ana Costa", room: "Sala 101", color: "bg-secondary/10 border-secondary/30 text-secondary" },
    { time: "11:10-12:50", subject: "Cálculo I", teacher: "Prof. Ana Costa", room: "Sala 102", color: "bg-info/10 border-info/30 text-info" },
  ]},
  { day: "Terça", short: "TER", classes: [
    { time: "07:30-09:10", subject: "Programação I", teacher: "Prof. João Silva", room: "Lab 1", color: "bg-primary/10 border-primary/30 text-primary" },
    { time: "09:20-11:00", subject: "Inglês Técnico", teacher: "Prof. Lisa Brown", room: "Sala 110", color: "bg-warning/10 border-warning/30 text-warning" },
  ]},
  { day: "Quarta", short: "QUA", classes: [
    { time: "07:30-09:10", subject: "Álgebra Linear", teacher: "Prof. Ana Costa", room: "Sala 101", color: "bg-secondary/10 border-secondary/30 text-secondary" },
    { time: "09:20-11:00", subject: "Cálculo I", teacher: "Prof. Ana Costa", room: "Sala 102", color: "bg-info/10 border-info/30 text-info" },
    { time: "14:00-15:40", subject: "Física I", teacher: "Prof. Carlos Mendes", room: "Lab 2", color: "bg-success/10 border-success/30 text-success" },
  ]},
  { day: "Quinta", short: "QUI", classes: [
    { time: "07:30-09:10", subject: "Programação I", teacher: "Prof. João Silva", room: "Lab 1", color: "bg-primary/10 border-primary/30 text-primary" },
    { time: "09:20-11:00", subject: "Física I", teacher: "Prof. Carlos Mendes", room: "Lab 2", color: "bg-success/10 border-success/30 text-success" },
  ]},
  { day: "Sexta", short: "SEX", classes: [
    { time: "07:30-09:10", subject: "Cálculo I", teacher: "Prof. Ana Costa", room: "Sala 102", color: "bg-info/10 border-info/30 text-info" },
    { time: "09:20-11:00", subject: "Inglês Técnico", teacher: "Prof. Lisa Brown", room: "Sala 110", color: "bg-warning/10 border-warning/30 text-warning" },
  ]},
];

const typeColor: Record<string, string> = {
  academic: "bg-primary/10 text-primary border-primary/20",
  enrollment: "bg-info/10 text-info border-info/20",
  exam: "bg-warning/10 text-warning border-warning/20",
  holiday: "bg-success/10 text-success border-success/20",
  test: "bg-destructive/10 text-destructive border-destructive/20",
  assignment: "bg-secondary/10 text-secondary border-secondary/20",
};
const typeDot: Record<string, string> = {
  academic: "bg-primary", enrollment: "bg-info", exam: "bg-warning", holiday: "bg-success", test: "bg-destructive", assignment: "bg-secondary",
};
const typeLabel: Record<string, string> = { academic: "Académico", enrollment: "Matrículas", exam: "Exames", holiday: "Férias", test: "Testes", assignment: "Entregas" };

const months = ["Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho", "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"];
const weekDays = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"];

function getDaysInMonth(month: number, year: number) { return new Date(year, month + 1, 0).getDate(); }
function getFirstDayOfMonth(month: number, year: number) { return new Date(year, month, 1).getDay(); }

export default function AcademicCalendarPage() {
  const { role } = useAppContext();
  const [currentMonth, setCurrentMonth] = useState(3);
  const [selectedDay, setSelectedDay] = useState<number | null>(null);
  const year = 2025;

  const schedule = role === "teacher" ? teacherSchedule : studentSchedule;
  const daysInMonth = getDaysInMonth(currentMonth, year);
  const firstDay = getFirstDayOfMonth(currentMonth, year);

  const getEventsForDay = (day: number) => {
    const dateStr = `${year}-${String(currentMonth + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    return calendarEvents.filter((e) => {
      const start = e.date;
      const end = e.end || e.date;
      return dateStr >= start && dateStr <= end;
    });
  };

  const calendarDays: (number | null)[] = [];
  for (let i = 0; i < firstDay; i++) calendarDays.push(null);
  for (let d = 1; d <= daysInMonth; d++) calendarDays.push(d);

  const today = new Date();
  const isToday = (day: number) => today.getDate() === day && today.getMonth() === currentMonth && today.getFullYear() === year;

  // Upcoming items (tests + assignments + exams) for "Próximos" section
  const upcoming = calendarEvents
    .filter(e => ["test", "assignment", "exam"].includes(e.type))
    .sort((a, b) => a.date.localeCompare(b.date))
    .slice(0, 6);

  return (
    <div className="space-y-4 md:space-y-6 animate-fade-in">
      <PageHeader title="Calendário Académico" description={role === "teacher" ? "Aulas, testes, exames e eventos" : role === "student" ? "Horário, testes, entregas e eventos" : "Gestão do calendário institucional"}>
        {role === "manager" && (
          <button className="px-4 py-2 rounded-xl gradient-primary text-primary-foreground text-sm font-medium flex items-center gap-2 shadow-glow">
            <Plus className="w-4 h-4" /> Novo Evento
          </button>
        )}
      </PageHeader>

      <Tabs defaultValue="calendar" className="space-y-4">
        <TabsList className="bg-card border border-border rounded-xl p-1 h-auto flex-wrap gap-1">
          <TabsTrigger value="calendar" className="rounded-lg text-xs"><Calendar className="w-3.5 h-3.5 mr-1" />Calendário</TabsTrigger>
          <TabsTrigger value="schedule" className="rounded-lg text-xs"><Clock className="w-3.5 h-3.5 mr-1" />Horário</TabsTrigger>
          <TabsTrigger value="upcoming" className="rounded-lg text-xs"><AlertTriangle className="w-3.5 h-3.5 mr-1" />Próximos</TabsTrigger>
          <TabsTrigger value="events" className="rounded-lg text-xs"><Eye className="w-3.5 h-3.5 mr-1" />Eventos</TabsTrigger>
        </TabsList>

        {/* CALENDAR GRID */}
        <TabsContent value="calendar" className="space-y-4">
          <div className="bg-card border border-border rounded-2xl shadow-card overflow-hidden">
            <div className="flex items-center justify-between p-4 border-b border-border">
              <button onClick={() => setCurrentMonth((p) => Math.max(0, p - 1))} className="p-2 rounded-xl hover:bg-muted transition-colors">
                <ChevronLeft className="w-5 h-5 text-foreground" />
              </button>
              <div className="text-center">
                <h3 className="font-display font-bold text-lg text-foreground">{months[currentMonth]}</h3>
                <p className="text-xs text-muted-foreground">{year}</p>
              </div>
              <button onClick={() => setCurrentMonth((p) => Math.min(11, p + 1))} className="p-2 rounded-xl hover:bg-muted transition-colors">
                <ChevronRight className="w-5 h-5 text-foreground" />
              </button>
            </div>

            <div className="grid grid-cols-7 border-b border-border">
              {weekDays.map((d) => (
                <div key={d} className="text-center py-2.5 text-[11px] font-semibold text-muted-foreground uppercase tracking-wide">{d}</div>
              ))}
            </div>

            <div className="grid grid-cols-7">
              {calendarDays.map((day, idx) => {
                const events = day ? getEventsForDay(day) : [];
                const hasEvents = events.length > 0;
                const selected = selectedDay === day;

                return (
                  <div key={idx} onClick={() => day && setSelectedDay(day === selectedDay ? null : day)}
                    className={`min-h-[60px] md:min-h-[80px] p-1 md:p-1.5 border-r border-b border-border last:border-r-0 transition-colors cursor-pointer ${day ? 'hover:bg-muted/50' : ''} ${selected ? 'bg-accent' : ''}`}>
                    {day && (
                      <>
                        <div className="flex justify-center md:justify-start">
                          <span className={`text-xs md:text-sm font-medium w-6 h-6 md:w-7 md:h-7 flex items-center justify-center rounded-full ${isToday(day) ? 'bg-primary text-primary-foreground font-bold' : 'text-foreground'}`}>{day}</span>
                        </div>
                        {hasEvents && (
                          <div className="mt-0.5 space-y-0.5 hidden md:block">
                            {events.slice(0, 2).map((e, i) => (
                              <div key={i} className={`text-[9px] font-medium px-1 py-0.5 rounded truncate border ${typeColor[e.type]}`}>{e.title}</div>
                            ))}
                            {events.length > 2 && <span className="text-[9px] text-muted-foreground">+{events.length - 2} mais</span>}
                          </div>
                        )}
                        {hasEvents && (
                          <div className="flex gap-0.5 justify-center mt-1 md:hidden">
                            {events.slice(0, 3).map((e, i) => (
                              <span key={i} className={`w-1.5 h-1.5 rounded-full ${typeDot[e.type]}`} />
                            ))}
                          </div>
                        )}
                      </>
                    )}
                  </div>
                );
              })}
            </div>

            {selectedDay && (
              <div className="p-4 border-t border-border bg-muted/30">
                <h4 className="font-display font-semibold text-sm text-foreground mb-2">{selectedDay} de {months[currentMonth]}</h4>
                {getEventsForDay(selectedDay).length > 0 ? (
                  <div className="space-y-2">
                    {getEventsForDay(selectedDay).map((e) => (
                      <div key={e.id} className={`p-3 rounded-xl border ${typeColor[e.type]}`}>
                        <div className="flex items-center gap-2">
                          <span className={`w-2 h-2 rounded-full ${typeDot[e.type]}`} />
                          <span className="text-[10px] font-semibold uppercase tracking-wider">{typeLabel[e.type]}</span>
                        </div>
                        <p className="font-medium text-foreground text-sm mt-1">{e.title}</p>
                        <p className="text-xs text-muted-foreground">{e.description}</p>
                      </div>
                    ))}
                  </div>
                ) : <p className="text-xs text-muted-foreground">Sem eventos neste dia</p>}
              </div>
            )}
          </div>

          <div className="flex flex-wrap gap-3 px-1">
            {Object.entries(typeLabel).map(([key, label]) => (
              <div key={key} className="flex items-center gap-1.5">
                <span className={`w-2.5 h-2.5 rounded-full ${typeDot[key]}`} />
                <span className="text-xs text-muted-foreground">{label}</span>
              </div>
            ))}
          </div>
        </TabsContent>

        {/* SCHEDULE TAB */}
        <TabsContent value="schedule" className="space-y-4">
          <div className="block lg:hidden space-y-3">
            {schedule.map((day) => (
              <div key={day.day} className="bg-card border border-border rounded-2xl overflow-hidden shadow-card">
                <div className="gradient-primary px-4 py-2.5 flex items-center justify-between">
                  <h3 className="font-display font-semibold text-primary-foreground text-sm">{day.day}</h3>
                  <span className="text-primary-foreground/70 text-xs">{day.classes.length} aulas</span>
                </div>
                <div className="p-3 space-y-2">
                  {day.classes.map((c, j) => (
                    <div key={j} className={`p-3 rounded-xl border ${c.color}`}>
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] font-bold">{c.time}</span>
                        <span className="text-[10px] flex items-center gap-1"><MapPin className="w-3 h-3" />{c.room}</span>
                      </div>
                      <p className="text-sm font-semibold text-foreground mt-1">{c.subject}</p>
                      {"teacher" in c && !("students" in c) ? (
                        <p className="text-[11px] text-muted-foreground flex items-center gap-1 mt-0.5"><GraduationCap className="w-3 h-3" />{(c as any).teacher}</p>
                      ) : (
                        <div className="flex items-center justify-between mt-0.5">
                          <p className="text-[11px] text-muted-foreground">{(c as any).class}</p>
                          {"students" in c && <span className="text-[10px] text-muted-foreground flex items-center gap-1"><Users className="w-3 h-3" />{(c as any).students}</span>}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="hidden lg:grid lg:grid-cols-5 gap-3">
            {schedule.map((day) => (
              <div key={day.day} className="bg-card border border-border rounded-2xl overflow-hidden shadow-card">
                <div className="gradient-primary p-3 text-center">
                  <h3 className="font-display font-bold text-primary-foreground text-sm">{day.short}</h3>
                  <p className="text-primary-foreground/60 text-[10px]">{day.classes.length} aulas</p>
                </div>
                <div className="p-2 space-y-1.5">
                  {day.classes.map((c, j) => (
                    <div key={j} className={`p-2.5 rounded-xl border ${c.color}`}>
                      <p className="text-[10px] font-bold">{c.time}</p>
                      <p className="text-xs font-semibold text-foreground mt-0.5">{c.subject}</p>
                      {"teacher" in c && !("students" in c) ? (
                        <p className="text-[9px] text-muted-foreground mt-0.5">{(c as any).teacher}</p>
                      ) : (
                        <p className="text-[9px] text-muted-foreground mt-0.5">{(c as any).class}</p>
                      )}
                      <div className="flex items-center gap-1 mt-1">
                        <MapPin className="w-2.5 h-2.5 text-muted-foreground" />
                        <span className="text-[9px] text-muted-foreground">{c.room}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="grid gap-3 grid-cols-3">
            <div className="bg-card border border-border rounded-2xl p-4 shadow-card text-center">
              <p className="text-xl md:text-2xl font-display font-bold text-foreground">{role === "teacher" ? "12" : "12"}</p>
              <p className="text-[11px] text-muted-foreground mt-0.5">Aulas/semana</p>
            </div>
            <div className="bg-card border border-border rounded-2xl p-4 shadow-card text-center">
              <p className="text-xl md:text-2xl font-display font-bold text-foreground">{role === "teacher" ? "4" : "5"}</p>
              <p className="text-[11px] text-muted-foreground mt-0.5">Disciplinas</p>
            </div>
            <div className="bg-card border border-border rounded-2xl p-4 shadow-card text-center">
              <p className="text-xl md:text-2xl font-display font-bold text-foreground">{role === "teacher" ? "125" : "30h"}</p>
              <p className="text-[11px] text-muted-foreground mt-0.5">{role === "teacher" ? "Total alunos" : "Horas/semana"}</p>
            </div>
          </div>
        </TabsContent>

        {/* UPCOMING */}
        <TabsContent value="upcoming" className="space-y-4">
          <div className="bg-card border border-border rounded-xl p-5 shadow-card mb-4">
            <h3 className="font-display font-semibold text-foreground mb-1">Próximos Testes, Exames e Entregas</h3>
            <p className="text-xs text-muted-foreground">Tudo o que está por vir no calendário académico</p>
          </div>

          <div className="space-y-3">
            {upcoming.map(e => {
              const date = new Date(e.date);
              const daysLeft = Math.ceil((date.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
              return (
                <div key={e.id} className={`flex items-center gap-4 p-4 rounded-xl border shadow-card transition-all hover:shadow-elevated ${typeColor[e.type]}`}>
                  <div className="w-14 h-14 rounded-xl bg-background/80 flex flex-col items-center justify-center flex-shrink-0 border border-border">
                    <span className="text-lg font-display font-bold text-foreground">{date.getDate()}</span>
                    <span className="text-[9px] text-muted-foreground uppercase font-medium">{months[date.getMonth()].slice(0, 3)}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-0.5">
                      <span className={`w-2 h-2 rounded-full ${typeDot[e.type]}`} />
                      <span className="text-[10px] font-semibold uppercase tracking-wider">{typeLabel[e.type]}</span>
                    </div>
                    <h4 className="text-sm font-semibold text-foreground truncate">{e.title}</h4>
                    <p className="text-xs text-muted-foreground">{e.description}</p>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <span className={`text-sm font-bold ${daysLeft <= 3 ? 'text-destructive' : daysLeft <= 7 ? 'text-warning' : 'text-foreground'}`}>
                      {daysLeft > 0 ? `${daysLeft}d` : daysLeft === 0 ? "Hoje!" : "Passado"}
                    </span>
                    <p className="text-[10px] text-muted-foreground">restantes</p>
                  </div>
                </div>
              );
            })}
          </div>
        </TabsContent>

        {/* EVENTS LIST */}
        <TabsContent value="events" className="space-y-4">
          <div className="bg-card border border-border rounded-2xl shadow-card overflow-hidden">
            <div className="p-4 border-b border-border">
              <h3 className="font-display font-bold text-foreground">Eventos do Ano Lectivo 2025</h3>
              <p className="text-xs text-muted-foreground mt-0.5">Todos os eventos académicos programados</p>
            </div>
            <div className="divide-y divide-border">
              {calendarEvents.map((e) => {
                const date = new Date(e.date);
                return (
                  <div key={e.id} className="flex items-stretch gap-0 hover:bg-muted/30 transition-colors">
                    <div className="w-20 md:w-24 flex-shrink-0 p-3 md:p-4 flex flex-col items-center justify-center border-r border-border">
                      <span className="text-lg md:text-xl font-display font-bold text-foreground">{date.getDate()}</span>
                      <span className="text-[10px] text-muted-foreground uppercase font-medium">{months[date.getMonth()].slice(0, 3)}</span>
                    </div>
                    <div className="flex-1 p-3 md:p-4">
                      <div className="flex items-center gap-2 mb-1">
                        <span className={`w-2 h-2 rounded-full ${typeDot[e.type]}`} />
                        <span className={`text-[10px] font-semibold uppercase tracking-wider ${typeColor[e.type].split(' ')[1]}`}>{typeLabel[e.type]}</span>
                      </div>
                      <h4 className="text-sm font-semibold text-foreground">{e.title}</h4>
                      <p className="text-xs text-muted-foreground mt-0.5">{e.description}</p>
                      {e.end && (
                        <p className="text-[10px] text-muted-foreground mt-1 flex items-center gap-1">
                          <Clock className="w-3 h-3" /> Até {new Date(e.end).getDate()} de {months[new Date(e.end).getMonth()]}
                        </p>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}

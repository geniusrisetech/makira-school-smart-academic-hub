import { PageHeader } from "@/components/PageComponents";
import { useState } from "react";
import { School, Search, Users, Clock, BookOpenCheck, Plus, Calendar, MapPin, UserPlus, UserMinus, AlertTriangle, CheckCircle2, Eye, ChevronDown, ChevronRight, ArrowRight } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

interface Student {
  id: number;
  name: string;
  email: string;
  course: string;
  classes: string[];
  status: "alocado" | "sem-turma" | "multi-turma";
}

const allStudents: Student[] = [
  { id: 1, name: "Ana Mondlane", email: "ana@email.com", course: "Eng. Informática", classes: ["Turma A - Informática"], status: "alocado" },
  { id: 2, name: "Carlos Sitoe", email: "carlos@email.com", course: "Eng. Informática", classes: ["Turma A - Informática", "Turma B - Informática"], status: "multi-turma" },
  { id: 3, name: "Fátima Abdula", email: "fatima@email.com", course: "Eng. Informática", classes: [], status: "sem-turma" },
  { id: 4, name: "João Machava", email: "joao@email.com", course: "Eng. Civil", classes: ["Turma A - Civil"], status: "alocado" },
  { id: 5, name: "Maria Tembe", email: "maria@email.com", course: "Gestão de Empresas", classes: [], status: "sem-turma" },
  { id: 6, name: "Pedro Cossa", email: "pedro@email.com", course: "Direito", classes: ["Turma A - Direito"], status: "alocado" },
  { id: 7, name: "Sofia Ngunga", email: "sofia@email.com", course: "Eng. Informática", classes: ["Turma A - Informática", "Turma A - Civil"], status: "multi-turma" },
  { id: 8, name: "David Maposse", email: "david@email.com", course: "Eng. Informática", classes: [], status: "sem-turma" },
  { id: 9, name: "Lúcia Chissano", email: "lucia@email.com", course: "Gestão de Empresas", classes: ["Turma A - Gestão"], status: "alocado" },
  { id: 10, name: "Roberto Nhamitambo", email: "roberto@email.com", course: "Eng. Civil", classes: [], status: "sem-turma" },
];

const classes = [
  { id: 1, name: "Turma A - Informática", course: "Eng. Informática", year: "1º Ano", period: "Diurno", students: 35, maxStudents: 45, room: "Sala 101", schedule: "Seg-Sex 07:30-12:30", subjects: ["Programação I", "Álgebra Linear", "Cálculo I", "Física I", "Inglês Técnico"] },
  { id: 2, name: "Turma B - Informática", course: "Eng. Informática", year: "1º Ano", period: "Nocturno", students: 28, maxStudents: 40, room: "Sala 203", schedule: "Seg-Sex 18:00-22:00", subjects: ["Programação I", "Álgebra Linear", "Cálculo I"] },
  { id: 3, name: "Turma A - Civil", course: "Eng. Civil", year: "2º Ano", period: "Diurno", students: 30, maxStudents: 40, room: "Sala 105", schedule: "Seg-Sex 07:30-12:30", subjects: ["Resistência de Materiais", "Topografia", "Física II", "Desenho Técnico"] },
  { id: 4, name: "Turma A - Gestão", course: "Gestão de Empresas", year: "1º Ano", period: "Diurno", students: 45, maxStudents: 50, room: "Sala 301", schedule: "Seg-Sex 07:30-12:30", subjects: ["Contabilidade Geral", "Microeconomia", "Gestão de Empresas", "Direito Comercial"] },
  { id: 5, name: "Turma A - Direito", course: "Direito", year: "3º Ano", period: "Nocturno", students: 40, maxStudents: 55, room: "Auditório 1", schedule: "Seg-Sex 18:00-22:00", subjects: ["Direito Constitucional", "Direito Penal", "Direito Civil III"] },
];

const weekSchedule = [
  { day: "Segunda", slots: [
    { time: "07:30-09:10", subject: "Programação I", room: "Lab 1", class: "Turma A - Info" },
    { time: "09:20-11:00", subject: "Álgebra Linear", room: "Sala 101", class: "Turma A - Info" },
    { time: "11:10-12:50", subject: "Cálculo I", room: "Sala 102", class: "Turma B - Info" },
  ]},
  { day: "Terça", slots: [
    { time: "07:30-09:10", subject: "Física I", room: "Lab 2", class: "Turma A - Civil" },
    { time: "09:20-11:00", subject: "Programação I", room: "Lab 1", class: "Turma B - Info" },
    { time: "11:10-12:50", subject: "Contabilidade", room: "Sala 301", class: "Turma A - Gestão" },
  ]},
  { day: "Quarta", slots: [
    { time: "07:30-09:10", subject: "Álgebra Linear", room: "Sala 101", class: "Turma A - Info" },
    { time: "09:20-11:00", subject: "Cálculo I", room: "Sala 102", class: "Turma A - Info" },
    { time: "14:00-15:40", subject: "Direito Constitucional", room: "Aud. 1", class: "Turma A - Direito" },
  ]},
  { day: "Quinta", slots: [
    { time: "07:30-09:10", subject: "Programação I", room: "Lab 1", class: "Turma A - Info" },
    { time: "09:20-11:00", subject: "Física I", room: "Lab 2", class: "Turma A - Civil" },
  ]},
  { day: "Sexta", slots: [
    { time: "07:30-09:10", subject: "Cálculo I", room: "Sala 102", class: "Turma A - Info" },
    { time: "09:20-11:00", subject: "Contabilidade", room: "Sala 301", class: "Turma A - Gestão" },
  ]},
];

export default function ClassesPage() {
  const [search, setSearch] = useState("");
  const [studentSearch, setStudentSearch] = useState("");
  const [studentFilter, setStudentFilter] = useState<"todos" | "sem-turma" | "multi-turma">("todos");
  const [expandedClass, setExpandedClass] = useState<number | null>(null);
  const [showAllocateModal, setShowAllocateModal] = useState(false);

  const filtered = classes.filter((c) => c.name.toLowerCase().includes(search.toLowerCase()));

  const filteredStudents = allStudents.filter((s) => {
    const matchSearch = s.name.toLowerCase().includes(studentSearch.toLowerCase()) || s.email.toLowerCase().includes(studentSearch.toLowerCase());
    if (studentFilter === "sem-turma") return matchSearch && s.classes.length === 0;
    if (studentFilter === "multi-turma") return matchSearch && s.classes.length > 1;
    return matchSearch;
  });

  const noClassCount = allStudents.filter(s => s.classes.length === 0).length;
  const multiClassCount = allStudents.filter(s => s.classes.length > 1).length;

  return (
    <div className="space-y-6 animate-fade-in">
      <PageHeader title="Turmas" description="Gestão de turmas, alocação de estudantes e horários">
        <button className="px-4 py-2 rounded-lg gradient-primary text-primary-foreground text-sm font-medium flex items-center gap-2 shadow-elevated">
          <Plus className="w-4 h-4" /> Nova Turma
        </button>
      </PageHeader>

      {/* Alert cards */}
      {(noClassCount > 0 || multiClassCount > 0) && (
        <div className="grid gap-3 sm:grid-cols-2">
          {noClassCount > 0 && (
            <div className="flex items-center gap-3 p-4 rounded-xl bg-warning/5 border border-warning/20">
              <div className="w-10 h-10 rounded-lg bg-warning/10 flex items-center justify-center flex-shrink-0">
                <AlertTriangle className="w-5 h-5 text-warning" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-foreground">{noClassCount} estudantes sem turma</p>
                <p className="text-xs text-muted-foreground">Necessitam alocação urgente</p>
              </div>
              <button onClick={() => setStudentFilter("sem-turma")} className="text-xs font-medium text-warning hover:underline flex-shrink-0">Ver →</button>
            </div>
          )}
          {multiClassCount > 0 && (
            <div className="flex items-center gap-3 p-4 rounded-xl bg-info/5 border border-info/20">
              <div className="w-10 h-10 rounded-lg bg-info/10 flex items-center justify-center flex-shrink-0">
                <Users className="w-5 h-5 text-info" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-foreground">{multiClassCount} em múltiplas turmas</p>
                <p className="text-xs text-muted-foreground">Estudantes com mais de 1 turma</p>
              </div>
              <button onClick={() => setStudentFilter("multi-turma")} className="text-xs font-medium text-info hover:underline flex-shrink-0">Ver →</button>
            </div>
          )}
        </div>
      )}

      <Tabs defaultValue="list">
        <TabsList className="bg-card border border-border">
          <TabsTrigger value="list"><School className="w-4 h-4 mr-1.5" />Turmas</TabsTrigger>
          <TabsTrigger value="students"><Users className="w-4 h-4 mr-1.5" />Estudantes</TabsTrigger>
          <TabsTrigger value="subjects"><BookOpenCheck className="w-4 h-4 mr-1.5" />Disciplinas</TabsTrigger>
          <TabsTrigger value="schedule"><Calendar className="w-4 h-4 mr-1.5" />Horário</TabsTrigger>
        </TabsList>

        {/* TURMAS */}
        <TabsContent value="list" className="space-y-4">
          <div className="relative max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Pesquisar turmas..." className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-card border border-border text-sm text-foreground placeholder:text-muted-foreground outline-none focus:ring-2 focus:ring-ring" />
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((c) => (
              <div key={c.id} className="bg-card border border-border rounded-xl overflow-hidden shadow-card hover:shadow-elevated transition-all">
                <div className="p-5">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="font-display font-semibold text-foreground">{c.name}</h3>
                    <span className="px-2 py-0.5 rounded-full bg-primary/10 text-primary text-xs font-medium">{c.period}</span>
                  </div>
                  <p className="text-xs text-muted-foreground mb-3">{c.course} · {c.year}</p>
                  
                  {/* Capacity bar */}
                  <div className="mb-3">
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-muted-foreground">Capacidade</span>
                      <span className={`font-semibold ${c.students / c.maxStudents > 0.9 ? 'text-warning' : 'text-success'}`}>{c.students}/{c.maxStudents}</span>
                    </div>
                    <div className="w-full bg-muted rounded-full h-1.5">
                      <div className={`h-1.5 rounded-full transition-all ${c.students / c.maxStudents > 0.9 ? 'bg-warning' : 'bg-success'}`} style={{ width: `${(c.students / c.maxStudents) * 100}%` }} />
                    </div>
                  </div>

                  <div className="space-y-1.5 text-xs text-muted-foreground">
                    <div className="flex items-center gap-2"><MapPin className="w-3.5 h-3.5" />{c.room}</div>
                    <div className="flex items-center gap-2"><Clock className="w-3.5 h-3.5" />{c.schedule}</div>
                    <div className="flex items-center gap-2"><BookOpenCheck className="w-3.5 h-3.5" />{c.subjects.length} disciplinas</div>
                  </div>
                </div>
                <div className="border-t border-border p-3 flex gap-2">
                  <button onClick={() => setExpandedClass(expandedClass === c.id ? null : c.id)} className="flex-1 py-1.5 rounded-lg text-xs font-medium text-primary hover:bg-primary/5 transition-colors flex items-center justify-center gap-1">
                    <Eye className="w-3.5 h-3.5" /> Ver Detalhes
                  </button>
                  <button className="flex-1 py-1.5 rounded-lg text-xs font-medium text-foreground hover:bg-muted transition-colors flex items-center justify-center gap-1">
                    <UserPlus className="w-3.5 h-3.5" /> Alocar
                  </button>
                </div>
                {expandedClass === c.id && (
                  <div className="border-t border-border p-4 bg-muted/30">
                    <h4 className="text-xs font-semibold text-foreground mb-2">Disciplinas desta turma:</h4>
                    <div className="flex flex-wrap gap-1.5">
                      {c.subjects.map((s, i) => (
                        <span key={i} className="px-2 py-1 rounded-lg bg-primary/10 text-primary text-[11px] font-medium">{s}</span>
                      ))}
                    </div>
                    <h4 className="text-xs font-semibold text-foreground mt-3 mb-2">Estudantes alocados:</h4>
                    <div className="space-y-1">
                      {allStudents.filter(s => s.classes.includes(c.name)).slice(0, 5).map(s => (
                        <div key={s.id} className="flex items-center gap-2 text-xs text-muted-foreground">
                          <div className="w-6 h-6 rounded-full gradient-primary flex items-center justify-center text-primary-foreground text-[10px] font-bold">{s.name[0]}</div>
                          {s.name}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </TabsContent>

        {/* STUDENTS ALLOCATION */}
        <TabsContent value="students" className="space-y-4">
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input value={studentSearch} onChange={(e) => setStudentSearch(e.target.value)} placeholder="Pesquisar estudante..." className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-card border border-border text-sm text-foreground placeholder:text-muted-foreground outline-none focus:ring-2 focus:ring-ring" />
            </div>
            <div className="flex gap-2">
              {(["todos", "sem-turma", "multi-turma"] as const).map(f => (
                <button key={f} onClick={() => setStudentFilter(f)} className={`px-3 py-2 rounded-lg text-xs font-medium transition-colors ${studentFilter === f ? 'gradient-primary text-primary-foreground' : 'bg-card border border-border text-foreground hover:bg-muted'}`}>
                  {f === "todos" ? "Todos" : f === "sem-turma" ? `Sem Turma (${noClassCount})` : `Multi-Turma (${multiClassCount})`}
                </button>
              ))}
            </div>
          </div>

          <div className="bg-card border border-border rounded-xl overflow-hidden shadow-card">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border bg-muted/30">
                    <th className="text-left p-3 font-semibold text-foreground text-xs">Estudante</th>
                    <th className="text-left p-3 font-semibold text-foreground text-xs hidden sm:table-cell">Curso</th>
                    <th className="text-left p-3 font-semibold text-foreground text-xs">Turma(s)</th>
                    <th className="text-left p-3 font-semibold text-foreground text-xs">Estado</th>
                    <th className="text-right p-3 font-semibold text-foreground text-xs">Acções</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {filteredStudents.map(s => (
                    <tr key={s.id} className="hover:bg-muted/30 transition-colors">
                      <td className="p-3">
                        <div className="flex items-center gap-2.5">
                          <div className="w-8 h-8 rounded-full gradient-primary flex items-center justify-center text-primary-foreground text-xs font-bold flex-shrink-0">{s.name[0]}</div>
                          <div>
                            <p className="font-medium text-foreground text-xs">{s.name}</p>
                            <p className="text-[11px] text-muted-foreground">{s.email}</p>
                          </div>
                        </div>
                      </td>
                      <td className="p-3 text-xs text-muted-foreground hidden sm:table-cell">{s.course}</td>
                      <td className="p-3">
                        {s.classes.length > 0 ? (
                          <div className="flex flex-wrap gap-1">
                            {s.classes.map((c, i) => (
                              <span key={i} className="px-1.5 py-0.5 rounded bg-primary/10 text-primary text-[10px] font-medium">{c}</span>
                            ))}
                          </div>
                        ) : (
                          <span className="text-xs text-muted-foreground italic">Nenhuma</span>
                        )}
                      </td>
                      <td className="p-3">
                        <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold ${
                          s.status === "alocado" ? "bg-success/10 text-success" :
                          s.status === "sem-turma" ? "bg-warning/10 text-warning" :
                          "bg-info/10 text-info"
                        }`}>
                          {s.status === "alocado" ? <CheckCircle2 className="w-3 h-3" /> : s.status === "sem-turma" ? <AlertTriangle className="w-3 h-3" /> : <Users className="w-3 h-3" />}
                          {s.status === "alocado" ? "Alocado" : s.status === "sem-turma" ? "Sem Turma" : "Multi-Turma"}
                        </span>
                      </td>
                      <td className="p-3 text-right">
                        <div className="flex justify-end gap-1">
                          {s.classes.length === 0 && (
                            <button className="p-1.5 rounded-lg text-primary hover:bg-primary/10 transition-colors" title="Alocar a turma">
                              <UserPlus className="w-4 h-4" />
                            </button>
                          )}
                          {s.classes.length > 1 && (
                            <button className="p-1.5 rounded-lg text-warning hover:bg-warning/10 transition-colors" title="Remover de turma">
                              <UserMinus className="w-4 h-4" />
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </TabsContent>

        {/* SUBJECTS PER CLASS */}
        <TabsContent value="subjects" className="space-y-4">
          {classes.map(c => (
            <div key={c.id} className="bg-card border border-border rounded-xl overflow-hidden shadow-card">
              <button onClick={() => setExpandedClass(expandedClass === c.id ? null : c.id)} className="w-full p-4 flex items-center justify-between hover:bg-muted/30 transition-colors">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-lg gradient-primary flex items-center justify-center text-primary-foreground">
                    <School className="w-5 h-5" />
                  </div>
                  <div className="text-left">
                    <h3 className="font-display font-semibold text-foreground text-sm">{c.name}</h3>
                    <p className="text-xs text-muted-foreground">{c.course} · {c.year} · {c.subjects.length} disciplinas</p>
                  </div>
                </div>
                {expandedClass === c.id ? <ChevronDown className="w-4 h-4 text-muted-foreground" /> : <ChevronRight className="w-4 h-4 text-muted-foreground" />}
              </button>
              {expandedClass === c.id && (
                <div className="border-t border-border p-4 space-y-2">
                  {c.subjects.map((sub, i) => (
                    <div key={i} className="flex items-center justify-between p-3 rounded-xl bg-muted/30 border border-border">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                          <BookOpenCheck className="w-4 h-4 text-primary" />
                        </div>
                        <span className="text-sm font-medium text-foreground">{sub}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="px-2 py-0.5 rounded-full bg-success/10 text-success text-[10px] font-semibold">Em curso</span>
                        <ArrowRight className="w-3.5 h-3.5 text-muted-foreground" />
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </TabsContent>

        {/* SCHEDULE */}
        <TabsContent value="schedule" className="space-y-4">
          <div className="grid gap-4 lg:grid-cols-5">
            {weekSchedule.map((day) => (
              <div key={day.day} className="bg-card border border-border rounded-xl overflow-hidden shadow-card">
                <div className="gradient-primary p-3">
                  <h3 className="font-display font-semibold text-primary-foreground text-sm text-center">{day.day}</h3>
                </div>
                <div className="p-3 space-y-2">
                  {day.slots.map((slot, j) => (
                    <div key={j} className="p-2.5 rounded-lg bg-muted/50 border border-border">
                      <p className="text-[10px] font-semibold text-primary">{slot.time}</p>
                      <p className="text-xs font-medium text-foreground mt-0.5">{slot.subject}</p>
                      <p className="text-[10px] text-muted-foreground">{slot.room} · {slot.class}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}

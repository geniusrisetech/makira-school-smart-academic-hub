import { PageHeader } from "@/components/PageComponents";
import { useState } from "react";
import { School, Search, Users, Clock, BookOpenCheck, Plus, Calendar, MapPin } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const classes = [
  { id: 1, name: "Turma A - Informática", course: "Eng. Informática", year: "1º Ano", period: "Diurno", students: 35, room: "Sala 101", schedule: "Seg-Sex 07:30-12:30" },
  { id: 2, name: "Turma B - Informática", course: "Eng. Informática", year: "1º Ano", period: "Nocturno", students: 28, room: "Sala 203", schedule: "Seg-Sex 18:00-22:00" },
  { id: 3, name: "Turma A - Civil", course: "Eng. Civil", year: "2º Ano", period: "Diurno", students: 30, room: "Sala 105", schedule: "Seg-Sex 07:30-12:30" },
  { id: 4, name: "Turma A - Gestão", course: "Gestão de Empresas", year: "1º Ano", period: "Diurno", students: 45, room: "Sala 301", schedule: "Seg-Sex 07:30-12:30" },
  { id: 5, name: "Turma A - Direito", course: "Direito", year: "3º Ano", period: "Nocturno", students: 40, room: "Auditório 1", schedule: "Seg-Sex 18:00-22:00" },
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
  const filtered = classes.filter((c) => c.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="space-y-6 animate-fade-in">
      <PageHeader title="Turmas" description="Gestão de turmas, horários e salas">
        <button className="px-4 py-2 rounded-lg gradient-primary text-primary-foreground text-sm font-medium flex items-center gap-2 shadow-elevated">
          <Plus className="w-4 h-4" /> Nova Turma
        </button>
      </PageHeader>

      <Tabs defaultValue="list">
        <TabsList className="bg-card border border-border">
          <TabsTrigger value="list"><School className="w-4 h-4 mr-1.5" />Turmas</TabsTrigger>
          <TabsTrigger value="schedule"><Calendar className="w-4 h-4 mr-1.5" />Horário Semanal</TabsTrigger>
        </TabsList>

        <TabsContent value="list" className="space-y-4">
          <div className="relative max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Pesquisar turmas..." className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-card border border-border text-sm text-foreground placeholder:text-muted-foreground outline-none focus:ring-2 focus:ring-ring" />
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((c) => (
              <div key={c.id} className="bg-card border border-border rounded-xl p-5 shadow-card hover:shadow-elevated transition-all">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-display font-semibold text-foreground">{c.name}</h3>
                  <span className="px-2 py-0.5 rounded-full bg-primary/10 text-primary text-xs font-medium">{c.period}</span>
                </div>
                <p className="text-xs text-muted-foreground mb-3">{c.course} · {c.year}</p>
                <div className="space-y-1.5 text-xs text-muted-foreground">
                  <div className="flex items-center gap-2"><Users className="w-3.5 h-3.5" />{c.students} estudantes</div>
                  <div className="flex items-center gap-2"><MapPin className="w-3.5 h-3.5" />{c.room}</div>
                  <div className="flex items-center gap-2"><Clock className="w-3.5 h-3.5" />{c.schedule}</div>
                </div>
              </div>
            ))}
          </div>
        </TabsContent>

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

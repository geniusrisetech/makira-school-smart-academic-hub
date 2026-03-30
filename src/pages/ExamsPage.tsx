import { PageHeader } from "@/components/PageComponents";
import { useState } from "react";
import { Clock, Camera, AlertTriangle, Send, Upload, Mic, Video, ChevronRight } from "lucide-react";

const exams = [
  { id: 1, title: "Teste de Matemática I", subject: "Matemática", date: "12 Abr 2025", duration: "90 min", questions: 25, status: "Agendado" },
  { id: 2, title: "Exame de Programação", subject: "Programação", date: "18 Abr 2025", duration: "120 min", questions: 30, status: "Agendado" },
  { id: 3, title: "Mini-teste de Física", subject: "Física", date: "08 Abr 2025", duration: "45 min", questions: 15, status: "Concluído" },
];

export default function ExamsPage() {
  const [activeExam, setActiveExam] = useState<number | null>(null);

  if (activeExam !== null) {
    return <ExamView onBack={() => setActiveExam(null)} />;
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <PageHeader title="Testes Online" description="Avaliações e testes em modo OneView">
        <button className="px-4 py-2 rounded-lg gradient-primary text-primary-foreground text-sm font-medium shadow-card flex items-center gap-2">
          Criar Teste
        </button>
      </PageHeader>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {exams.map((e) => (
          <div key={e.id} className="bg-card rounded-xl border border-border shadow-card p-5 hover:shadow-elevated transition-all">
            <div className="flex items-start justify-between mb-3">
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${e.status === "Agendado" ? "bg-info/10 text-info" : "bg-success/10 text-success"}`}>
                {e.status}
              </span>
              <span className="text-xs text-muted-foreground">{e.date}</span>
            </div>
            <h3 className="font-display font-bold text-foreground">{e.title}</h3>
            <p className="text-sm text-muted-foreground mt-1">{e.subject}</p>
            <div className="flex items-center gap-4 mt-4 text-xs text-muted-foreground">
              <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5" /> {e.duration}</span>
              <span>{e.questions} perguntas</span>
            </div>
            {e.status === "Agendado" && (
              <button
                onClick={() => setActiveExam(e.id)}
                className="mt-4 w-full py-2 rounded-lg gradient-primary text-primary-foreground text-sm font-medium flex items-center justify-center gap-2"
              >
                Iniciar Teste <ChevronRight className="w-4 h-4" />
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

function ExamView({ onBack }: { onBack: () => void }) {
  const [currentQ, setCurrentQ] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);

  const questions = [
    { q: "Qual é a derivada de f(x) = 3x² + 2x - 5?", options: ["6x + 2", "6x - 2", "3x + 2", "6x² + 2"] },
    { q: "Resolva: ∫ 2x dx", options: ["x² + C", "2x² + C", "x + C", "2x + C"] },
    { q: "Qual o limite de (sin x)/x quando x→0?", options: ["0", "1", "∞", "Não existe"] },
  ];

  return (
    <div className="min-h-screen animate-fade-in">
      {/* Warning banner */}
      <div className="bg-warning/10 border border-warning/20 rounded-xl p-4 mb-6 flex items-start gap-3">
        <AlertTriangle className="w-5 h-5 text-warning flex-shrink-0 mt-0.5" />
        <div>
          <p className="text-sm font-medium text-foreground">Modo OneView Ativo</p>
          <p className="text-xs text-muted-foreground mt-1">Este teste está a ser gravado para prevenção de fraude. Mantenha o rosto visível na câmera. Não saia desta página.</p>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* Camera preview */}
        <div className="lg:w-64 flex-shrink-0">
          <div className="bg-foreground/5 rounded-xl aspect-video lg:aspect-[3/4] flex items-center justify-center border border-border relative overflow-hidden">
            <Camera className="w-8 h-8 text-muted-foreground" />
            <div className="absolute top-2 right-2 flex items-center gap-1.5 bg-destructive/90 px-2 py-1 rounded-full">
              <span className="w-2 h-2 rounded-full bg-destructive-foreground animate-pulse-soft" />
              <span className="text-xs text-destructive-foreground font-medium">REC</span>
            </div>
          </div>
          <button onClick={onBack} className="mt-3 w-full py-2 rounded-lg border border-border text-sm text-foreground hover:bg-muted transition-colors">
            ← Voltar
          </button>
        </div>

        {/* Question area */}
        <div className="flex-1">
          <div className="flex items-center justify-between mb-6">
            <span className="text-sm text-muted-foreground">Pergunta {currentQ + 1} de {questions.length}</span>
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-destructive/10 text-destructive text-sm font-medium">
              <Clock className="w-4 h-4" /> 1:23:45
            </div>
          </div>

          {/* Progress */}
          <div className="w-full h-1.5 bg-muted rounded-full mb-6">
            <div className="h-full rounded-full gradient-primary transition-all" style={{ width: `${((currentQ + 1) / questions.length) * 100}%` }} />
          </div>

          <div className="bg-card rounded-xl border border-border shadow-card p-6">
            <h2 className="text-lg font-display font-bold text-foreground mb-6">{questions[currentQ].q}</h2>
            <div className="space-y-3">
              {questions[currentQ].options.map((opt, i) => (
                <button
                  key={i}
                  onClick={() => setSelected(opt)}
                  className={`w-full text-left p-4 rounded-lg border-2 transition-all text-sm ${
                    selected === opt
                      ? "border-primary bg-primary/5 text-foreground"
                      : "border-border hover:border-primary/30 text-foreground"
                  }`}
                >
                  <span className="font-medium mr-3 text-muted-foreground">{String.fromCharCode(65 + i)}.</span>
                  {opt}
                </button>
              ))}
            </div>

            {/* Media upload */}
            <div className="flex gap-2 mt-6 pt-4 border-t border-border">
              <button className="p-2 rounded-lg border border-border hover:bg-muted text-muted-foreground transition-colors"><Upload className="w-4 h-4" /></button>
              <button className="p-2 rounded-lg border border-border hover:bg-muted text-muted-foreground transition-colors"><Mic className="w-4 h-4" /></button>
              <button className="p-2 rounded-lg border border-border hover:bg-muted text-muted-foreground transition-colors"><Video className="w-4 h-4" /></button>
            </div>
          </div>

          <div className="flex justify-between mt-6">
            <button
              disabled={currentQ === 0}
              onClick={() => { setCurrentQ(currentQ - 1); setSelected(null); }}
              className="px-4 py-2 rounded-lg border border-border text-sm text-foreground hover:bg-muted disabled:opacity-40 transition-colors"
            >
              Anterior
            </button>
            {currentQ < questions.length - 1 ? (
              <button
                onClick={() => { setCurrentQ(currentQ + 1); setSelected(null); }}
                className="px-4 py-2 rounded-lg gradient-primary text-primary-foreground text-sm font-medium"
              >
                Próxima
              </button>
            ) : (
              <button className="px-4 py-2 rounded-lg gradient-primary text-primary-foreground text-sm font-medium flex items-center gap-2">
                <Send className="w-4 h-4" /> Submeter Teste
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

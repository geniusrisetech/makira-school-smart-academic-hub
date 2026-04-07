import { PageHeader } from "@/components/PageComponents";
import { useState, useRef } from "react";
import { Send, BrainCircuit, User, Sparkles, Zap, BookOpen, Target, Trophy, RotateCcw, CheckCircle2, XCircle, HelpCircle, Calendar, Clock, TrendingUp, Plus, Play, Pause, ArrowRight, BarChart3 } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

interface Message {
  role: "user" | "assistant";
  content: string;
}

const suggestions = [
  "Explica-me o conceito de derivadas",
  "Resume o capítulo sobre Termodinâmica",
  "Cria-me um plano de estudo para o teste de Programação",
  "Ajuda-me com exercícios de Álgebra Linear",
  "Gera flashcards sobre Direito Constitucional",
  "Simula um exame de Física I",
];

const quizTopics = [
  { id: "prog", name: "Programação I", icon: "💻", questions: 25, difficulty: "Médio", bestScore: 18 },
  { id: "alg", name: "Álgebra Linear", icon: "📐", questions: 20, difficulty: "Difícil", bestScore: 14 },
  { id: "calc", name: "Cálculo I", icon: "📊", questions: 18, difficulty: "Médio", bestScore: null },
  { id: "fis", name: "Física I", icon: "⚡", questions: 22, difficulty: "Fácil", bestScore: 20 },
  { id: "dir", name: "Direito Constitucional", icon: "⚖️", questions: 15, difficulty: "Médio", bestScore: null },
  { id: "gest", name: "Gestão de Empresas", icon: "📈", questions: 20, difficulty: "Fácil", bestScore: 17 },
];

const sampleQuiz = [
  { question: "Qual é o resultado de: int x = 5; x += 3; printf(\"%d\", x);", options: ["5", "8", "3", "15"], correct: 1 },
  { question: "Qual estrutura de dados segue o princípio FIFO?", options: ["Stack", "Queue", "Array", "Tree"], correct: 1 },
  { question: "O que significa POO em programação?", options: ["Programa Orientado a Objectos", "Programação Orientada a Objectos", "Processo de Operação Ordenada", "Protocolo de Orientação Objectiva"], correct: 1 },
  { question: "Qual é a complexidade do algoritmo Bubble Sort no pior caso?", options: ["O(n)", "O(n log n)", "O(n²)", "O(1)"], correct: 2 },
  { question: "Em C, qual é a função para alocar memória dinamicamente?", options: ["alloc()", "malloc()", "new()", "create()"], correct: 1 },
];

const flashcards = [
  { front: "O que é uma variável?", back: "Uma variável é um espaço na memória que armazena um valor que pode ser alterado durante a execução do programa.", subject: "Programação I" },
  { front: "Defina Matriz Identidade", back: "Uma matriz quadrada onde todos os elementos da diagonal principal são 1 e os restantes são 0.", subject: "Álgebra Linear" },
  { front: "O que é uma derivada?", back: "A derivada de uma função num ponto mede a taxa de variação instantânea dessa função nesse ponto.", subject: "Cálculo I" },
  { front: "Lei de Newton - 2ª Lei", back: "A força resultante que age sobre um corpo é igual ao produto da sua massa pela aceleração: F = m × a", subject: "Física I" },
  { front: "O que é o princípio da legalidade?", back: "Ninguém pode ser obrigado a fazer ou deixar de fazer algo senão em virtude da lei.", subject: "Direito" },
  { front: "O que é ROI?", back: "Return on Investment - indica o retorno financeiro obtido em relação ao investimento realizado: ROI = (Ganho - Custo) / Custo × 100", subject: "Gestão" },
];

interface StudySession {
  subject: string;
  topic: string;
  duration: number; // minutes
  status: "pending" | "active" | "done";
  day: string;
}

const studyPlanItems: StudySession[] = [
  { subject: "Programação I", topic: "Ponteiros e Alocação Dinâmica", duration: 90, status: "done", day: "Segunda" },
  { subject: "Cálculo I", topic: "Integrais por Substituição", duration: 60, status: "active", day: "Segunda" },
  { subject: "Álgebra Linear", topic: "Espaços Vectoriais", duration: 45, status: "pending", day: "Terça" },
  { subject: "Física I", topic: "Cinemática — Revisão", duration: 30, status: "pending", day: "Terça" },
  { subject: "Programação I", topic: "Estruturas de Dados: Listas", duration: 60, status: "pending", day: "Quarta" },
  { subject: "Cálculo I", topic: "Integrais Definidos", duration: 45, status: "pending", day: "Quarta" },
  { subject: "Direito", topic: "Princípios Fundamentais", duration: 40, status: "pending", day: "Quinta" },
  { subject: "Gestão", topic: "Análise SWOT", duration: 35, status: "pending", day: "Sexta" },
];

export default function AIAssistantPage() {
  const [messages, setMessages] = useState<Message[]>([
    { role: "assistant", content: "Olá! 👋 Sou o teu assistente de estudo inteligente. Posso ajudar-te a:\n\n• 📚 Explicar conteúdos e gerar resumos\n• 🎯 Criar quizzes personalizados\n• 📝 Gerar flashcards de qualquer tema\n• 📅 Criar planos de estudo adaptados ao teu desempenho\n• 🧪 Simular exames e testes\n\nComo posso ajudar-te hoje?" },
  ]);
  const [input, setInput] = useState("");
  const bottomRef = useRef<HTMLDivElement>(null);

  const [activeQuiz, setActiveQuiz] = useState<string | null>(null);
  const [currentQ, setCurrentQ] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [answered, setAnswered] = useState(false);
  const [quizFinished, setQuizFinished] = useState(false);

  const [currentCard, setCurrentCard] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [studyMode, setStudyMode] = useState<"plan" | "pomodoro">("plan");
  const [pomodoroActive, setPomodoroActive] = useState(false);
  const [generatePlanMode, setGeneratePlanMode] = useState(false);

  const send = (text: string) => {
    if (!text.trim()) return;
    const aiResponses: Record<string, string> = {
      "plano": "📅 Com base no teu desempenho, recomendo:\n\n**Prioridade Alta:**\n• Programação I - Ponteiros (nota abaixo da média)\n• Cálculo I - Integrais (teste em 5 dias)\n\n**Prioridade Média:**\n• Álgebra Linear - Espaços Vectoriais\n\nQueres que eu gere um plano detalhado com horários?",
      "exame": "🧪 Posso simular um exame! Escolhe a disciplina:\n\n1. Programação I (25 questões)\n2. Cálculo I (18 questões)\n3. Física I (22 questões)\n\nOu vai à aba **Quiz de Treino** para um treino interactivo!",
      "flashcard": "📝 Claro! Vou gerar flashcards sobre o tema. Vai à aba **Flashcards** para vê-los e estudar no modo interactivo!\n\nTambém posso gerar flashcards sobre qualquer tema novo — basta dizeres!",
    };

    let response = "Óptima pergunta! Esta é uma resposta de demonstração. Quando o backend estiver conectado, a IA irá fornecer respostas personalizadas baseadas no teu desempenho académico, conteúdos e disciplinas. 🎓";
    const lower = text.toLowerCase();
    if (lower.includes("plano") || lower.includes("estudo")) response = aiResponses["plano"];
    else if (lower.includes("exame") || lower.includes("simul") || lower.includes("teste")) response = aiResponses["exame"];
    else if (lower.includes("flash") || lower.includes("card")) response = aiResponses["flashcard"];

    setMessages((prev) => [...prev, { role: "user", content: text }, { role: "assistant", content: response }]);
    setInput("");
    setTimeout(() => bottomRef.current?.scrollIntoView({ behavior: "smooth" }), 100);
  };

  const startQuiz = (topicId: string) => {
    setActiveQuiz(topicId); setCurrentQ(0); setSelected(null); setScore(0); setAnswered(false); setQuizFinished(false);
  };

  const answerQuiz = (idx: number) => {
    if (answered) return;
    setSelected(idx); setAnswered(true);
    if (idx === sampleQuiz[currentQ].correct) setScore((s) => s + 1);
  };

  const nextQuestion = () => {
    if (currentQ + 1 >= sampleQuiz.length) setQuizFinished(true);
    else { setCurrentQ((q) => q + 1); setSelected(null); setAnswered(false); }
  };

  const totalStudyMins = studyPlanItems.reduce((a, b) => a + b.duration, 0);
  const doneMins = studyPlanItems.filter(s => s.status === "done").reduce((a, b) => a + b.duration, 0);

  return (
    <div className="space-y-6 animate-fade-in">
      <PageHeader title="Assistente IA" description="Tutor pessoal inteligente — estude, treine e aprenda com IA" />

      <Tabs defaultValue="chat">
        <TabsList className="bg-card border border-border flex-wrap h-auto gap-1 p-1">
          <TabsTrigger value="chat" className="text-xs"><BrainCircuit className="w-3.5 h-3.5 mr-1" />Chat IA</TabsTrigger>
          <TabsTrigger value="quiz" className="text-xs"><Target className="w-3.5 h-3.5 mr-1" />Quiz</TabsTrigger>
          <TabsTrigger value="flashcards" className="text-xs"><Zap className="w-3.5 h-3.5 mr-1" />Flashcards</TabsTrigger>
          <TabsTrigger value="study" className="text-xs"><BookOpen className="w-3.5 h-3.5 mr-1" />Plano de Estudo</TabsTrigger>
          <TabsTrigger value="simulate" className="text-xs"><BarChart3 className="w-3.5 h-3.5 mr-1" />Simulações</TabsTrigger>
        </TabsList>

        {/* Chat Tab */}
        <TabsContent value="chat" className="space-y-0">
          <div className="flex flex-col h-[calc(100vh-16rem)]">
            <div className="flex-1 overflow-y-auto space-y-4 pb-4 custom-scroll">
              {messages.map((m, i) => (
                <div key={i} className={`flex gap-3 ${m.role === "user" ? "justify-end" : ""}`}>
                  {m.role === "assistant" && (
                    <div className="w-8 h-8 rounded-lg gradient-primary flex items-center justify-center flex-shrink-0 shadow-glow">
                      <BrainCircuit className="w-4 h-4 text-primary-foreground" />
                    </div>
                  )}
                  <div className={`max-w-[85%] p-4 rounded-2xl text-sm whitespace-pre-wrap ${m.role === "user" ? "gradient-primary text-primary-foreground rounded-br-sm" : "bg-card border border-border text-card-foreground rounded-bl-sm"}`}>
                    {m.content}
                  </div>
                  {m.role === "user" && (
                    <div className="w-8 h-8 rounded-lg bg-muted flex items-center justify-center flex-shrink-0">
                      <User className="w-4 h-4 text-muted-foreground" />
                    </div>
                  )}
                </div>
              ))}
              <div ref={bottomRef} />
            </div>

            {messages.length <= 1 && (
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 pb-3">
                {suggestions.map((s, i) => (
                  <button key={i} onClick={() => send(s)} className="px-3 py-2 rounded-xl border border-border bg-card text-xs text-foreground hover:bg-muted hover:border-primary/30 transition-all text-left flex items-start gap-1.5">
                    <Sparkles className="w-3 h-3 text-primary mt-0.5 flex-shrink-0" /> {s}
                  </button>
                ))}
              </div>
            )}

            <div className="flex items-center gap-2 p-3 bg-card border border-border rounded-xl">
              <input value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={(e) => e.key === "Enter" && send(input)} placeholder="Pergunta ao assistente..." className="flex-1 bg-transparent outline-none text-sm text-foreground placeholder:text-muted-foreground" />
              <button onClick={() => send(input)} className="p-2.5 rounded-lg gradient-primary text-primary-foreground disabled:opacity-40" disabled={!input.trim()}>
                <Send className="w-4 h-4" />
              </button>
            </div>
          </div>
        </TabsContent>

        {/* Quiz Tab */}
        <TabsContent value="quiz" className="space-y-4">
          {!activeQuiz ? (
            <>
              <div className="bg-card border border-border rounded-xl p-5 shadow-card">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 rounded-lg gradient-primary flex items-center justify-center shadow-glow">
                    <Target className="w-5 h-5 text-primary-foreground" />
                  </div>
                  <div>
                    <h3 className="font-display font-semibold text-foreground">Treino com Quizzes</h3>
                    <p className="text-xs text-muted-foreground">Teste os seus conhecimentos — perguntas adaptadas ao seu nível</p>
                  </div>
                </div>
              </div>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {quizTopics.map((t) => (
                  <button key={t.id} onClick={() => startQuiz(t.id)} className="bg-card border border-border rounded-xl p-4 shadow-card hover:shadow-elevated transition-all text-left group">
                    <div className="flex items-center gap-3 mb-3">
                      <span className="text-2xl">{t.icon}</span>
                      <div className="flex-1">
                        <h4 className="font-display font-semibold text-foreground group-hover:text-primary transition-colors text-sm">{t.name}</h4>
                        <p className="text-[11px] text-muted-foreground">{t.questions} perguntas · {t.difficulty}</p>
                      </div>
                    </div>
                    {t.bestScore !== null && (
                      <div className="flex items-center gap-2 mb-2">
                        <div className="flex-1 bg-muted rounded-full h-1.5">
                          <div className="h-1.5 rounded-full bg-success" style={{ width: `${(t.bestScore / t.questions) * 100}%` }} />
                        </div>
                        <span className="text-[10px] font-semibold text-success">{t.bestScore}/{t.questions}</span>
                      </div>
                    )}
                    <div className="flex items-center gap-2 text-xs text-primary font-medium">
                      <Zap className="w-3.5 h-3.5" /> Iniciar Quiz
                    </div>
                  </button>
                ))}
              </div>
            </>
          ) : quizFinished ? (
            <div className="bg-card border border-border rounded-xl p-8 shadow-card text-center max-w-md mx-auto">
              <Trophy className="w-16 h-16 text-warning mx-auto mb-4" />
              <h3 className="font-display text-2xl font-bold text-foreground mb-2">Quiz Concluído!</h3>
              <p className="text-4xl font-display font-bold text-primary mb-1">{score}/{sampleQuiz.length}</p>
              <p className="text-sm text-muted-foreground mb-6">{score >= 4 ? "Excelente! 🎉" : score >= 3 ? "Bom trabalho! 💪" : "Revisa e tenta novamente! 📚"}</p>
              <div className="flex gap-3 justify-center">
                <button onClick={() => startQuiz(activeQuiz)} className="px-4 py-2 rounded-lg gradient-primary text-primary-foreground text-sm font-medium flex items-center gap-2"><RotateCcw className="w-4 h-4" /> Repetir</button>
                <button onClick={() => setActiveQuiz(null)} className="px-4 py-2 rounded-lg border border-border text-foreground text-sm font-medium hover:bg-muted transition-colors">Voltar</button>
              </div>
            </div>
          ) : (
            <div className="max-w-2xl mx-auto space-y-4">
              <div className="flex items-center justify-between">
                <button onClick={() => setActiveQuiz(null)} className="text-sm text-muted-foreground hover:text-foreground transition-colors">← Voltar</button>
                <span className="text-sm font-medium text-foreground">Pergunta {currentQ + 1}/{sampleQuiz.length}</span>
                <span className="text-sm font-semibold text-primary">Pontos: {score}</span>
              </div>
              <div className="w-full bg-muted rounded-full h-2">
                <div className="h-2 rounded-full gradient-primary transition-all" style={{ width: `${((currentQ + 1) / sampleQuiz.length) * 100}%` }} />
              </div>
              <div className="bg-card border border-border rounded-xl p-6 shadow-card">
                <div className="flex items-start gap-3 mb-6">
                  <HelpCircle className="w-6 h-6 text-primary flex-shrink-0 mt-0.5" />
                  <p className="text-foreground font-medium">{sampleQuiz[currentQ].question}</p>
                </div>
                <div className="space-y-3">
                  {sampleQuiz[currentQ].options.map((opt, idx) => {
                    let cls = "bg-muted/50 border-border hover:bg-muted";
                    if (answered) {
                      if (idx === sampleQuiz[currentQ].correct) cls = "bg-success/10 border-success text-success";
                      else if (idx === selected) cls = "bg-destructive/10 border-destructive text-destructive";
                    }
                    return (
                      <button key={idx} onClick={() => answerQuiz(idx)} disabled={answered} className={`w-full text-left p-4 rounded-xl border text-sm font-medium transition-all flex items-center gap-3 ${cls}`}>
                        <span className="w-8 h-8 rounded-lg bg-background border border-border flex items-center justify-center text-xs font-bold flex-shrink-0">{String.fromCharCode(65 + idx)}</span>
                        <span className="flex-1">{opt}</span>
                        {answered && idx === sampleQuiz[currentQ].correct && <CheckCircle2 className="w-5 h-5 text-success" />}
                        {answered && idx === selected && idx !== sampleQuiz[currentQ].correct && <XCircle className="w-5 h-5 text-destructive" />}
                      </button>
                    );
                  })}
                </div>
                {answered && (
                  <button onClick={nextQuestion} className="mt-4 w-full py-3 rounded-xl gradient-primary text-primary-foreground text-sm font-semibold">
                    {currentQ + 1 >= sampleQuiz.length ? "Ver Resultado" : "Próxima Pergunta →"}
                  </button>
                )}
              </div>
            </div>
          )}
        </TabsContent>

        {/* Flashcards Tab */}
        <TabsContent value="flashcards" className="space-y-4">
          <div className="max-w-lg mx-auto">
            <div className="flex items-center justify-between mb-4">
              <span className="text-sm text-muted-foreground">Card {currentCard + 1} de {flashcards.length}</span>
              <span className="px-2 py-0.5 rounded-full bg-primary/10 text-primary text-xs font-medium">{flashcards[currentCard].subject}</span>
            </div>

            <button onClick={() => setFlipped(!flipped)} className="w-full min-h-[220px] bg-card border border-border rounded-2xl shadow-elevated p-8 text-center transition-all hover:shadow-prominent cursor-pointer group">
              {!flipped ? (
                <div>
                  <HelpCircle className="w-8 h-8 text-primary mx-auto mb-4 group-hover:scale-110 transition-transform" />
                  <p className="font-display text-lg font-semibold text-foreground">{flashcards[currentCard].front}</p>
                  <p className="text-xs text-muted-foreground mt-4">Clica para ver a resposta</p>
                </div>
              ) : (
                <div>
                  <CheckCircle2 className="w-8 h-8 text-success mx-auto mb-4" />
                  <p className="text-sm text-foreground leading-relaxed">{flashcards[currentCard].back}</p>
                </div>
              )}
            </button>

            <div className="flex items-center justify-between mt-4">
              <button onClick={() => { setCurrentCard((c) => Math.max(0, c - 1)); setFlipped(false); }} disabled={currentCard === 0} className="px-4 py-2 rounded-lg border border-border text-sm text-foreground hover:bg-muted transition-colors disabled:opacity-40">← Anterior</button>
              <div className="flex gap-1.5">
                {flashcards.map((_, i) => (
                  <button key={i} onClick={() => { setCurrentCard(i); setFlipped(false); }} className={`w-2.5 h-2.5 rounded-full transition-colors ${i === currentCard ? "bg-primary" : "bg-muted-foreground/30 hover:bg-muted-foreground/50"}`} />
                ))}
              </div>
              <button onClick={() => { setCurrentCard((c) => Math.min(flashcards.length - 1, c + 1)); setFlipped(false); }} disabled={currentCard === flashcards.length - 1} className="px-4 py-2 rounded-lg border border-border text-sm text-foreground hover:bg-muted transition-colors disabled:opacity-40">Próximo →</button>
            </div>
          </div>
        </TabsContent>

        {/* Study Plan Tab */}
        <TabsContent value="study" className="space-y-4">
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="bg-card border border-border rounded-xl p-5 shadow-card flex-1">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-lg gradient-primary flex items-center justify-center shadow-glow">
                  <BookOpen className="w-5 h-5 text-primary-foreground" />
                </div>
                <div>
                  <h3 className="font-display font-semibold text-foreground">Plano Semanal</h3>
                  <p className="text-xs text-muted-foreground">Gerado pela IA com base no desempenho</p>
                </div>
              </div>
              <div className="flex items-center gap-3 mt-2">
                <div className="flex-1 bg-muted rounded-full h-2">
                  <div className="h-2 rounded-full bg-success transition-all" style={{ width: `${(doneMins / totalStudyMins) * 100}%` }} />
                </div>
                <span className="text-xs font-semibold text-foreground">{Math.round((doneMins / totalStudyMins) * 100)}%</span>
              </div>
            </div>
            <button onClick={() => setGeneratePlanMode(true)} className="px-4 py-3 rounded-xl gradient-primary text-primary-foreground text-sm font-medium flex items-center gap-2 shadow-glow hover:shadow-elevated transition-all self-start">
              <Sparkles className="w-4 h-4" /> Gerar Novo Plano com IA
            </button>
          </div>

          {generatePlanMode && (
            <div className="bg-card border border-primary/20 rounded-xl p-5 shadow-card">
              <h4 className="font-display font-semibold text-foreground mb-2">🤖 Gerar Plano de Estudo Personalizado</h4>
              <p className="text-xs text-muted-foreground mb-4">A IA vai analisar o teu desempenho, próximos testes e áreas fracas para criar um plano optimizado.</p>
              <div className="grid gap-3 sm:grid-cols-2 mb-4">
                <div>
                  <label className="text-xs font-medium text-foreground mb-1 block">Horas disponíveis por dia</label>
                  <input type="number" defaultValue={3} min={1} max={8} className="w-full px-3 py-2 rounded-lg bg-muted border border-border text-sm text-foreground outline-none focus:ring-2 focus:ring-ring" />
                </div>
                <div>
                  <label className="text-xs font-medium text-foreground mb-1 block">Foco principal</label>
                  <select className="w-full px-3 py-2 rounded-lg bg-muted border border-border text-sm text-foreground outline-none focus:ring-2 focus:ring-ring">
                    <option>Preparação para testes</option>
                    <option>Revisão geral</option>
                    <option>Áreas fracas</option>
                    <option>Equilibrado</option>
                  </select>
                </div>
              </div>
              <div className="flex gap-2">
                <button onClick={() => setGeneratePlanMode(false)} className="px-4 py-2 rounded-lg border border-border text-sm text-foreground hover:bg-muted transition-colors">Cancelar</button>
                <button onClick={() => setGeneratePlanMode(false)} className="px-4 py-2 rounded-lg gradient-primary text-primary-foreground text-sm font-medium flex items-center gap-2">
                  <BrainCircuit className="w-4 h-4" /> Gerar Plano
                </button>
              </div>
            </div>
          )}

          {/* Study sessions by day */}
          {["Segunda", "Terça", "Quarta", "Quinta", "Sexta"].map(day => {
            const sessions = studyPlanItems.filter(s => s.day === day);
            if (sessions.length === 0) return null;
            return (
              <div key={day}>
                <h4 className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-2">{day}</h4>
                <div className="space-y-2">
                  {sessions.map((item, i) => {
                    const colors = item.status === "done" ? "bg-success/5 border-success/20" : item.status === "active" ? "bg-primary/5 border-primary/20" : "bg-card border-border";
                    return (
                      <div key={i} className={`border rounded-xl p-4 shadow-card ${colors} flex items-center gap-3`}>
                        <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 ${item.status === "done" ? "bg-success/10" : item.status === "active" ? "bg-primary/10" : "bg-muted"}`}>
                          {item.status === "done" ? <CheckCircle2 className="w-4 h-4 text-success" /> : item.status === "active" ? <Play className="w-4 h-4 text-primary" /> : <Clock className="w-4 h-4 text-muted-foreground" />}
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-semibold text-foreground">{item.subject}</p>
                          <p className="text-xs text-muted-foreground">{item.topic}</p>
                        </div>
                        <div className="text-right flex-shrink-0">
                          <p className="text-sm font-bold text-foreground">{item.duration}min</p>
                          <p className={`text-[10px] font-medium ${item.status === "done" ? "text-success" : item.status === "active" ? "text-primary" : "text-muted-foreground"}`}>
                            {item.status === "done" ? "Concluído" : item.status === "active" ? "Em curso" : "Pendente"}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}

          <div className="grid gap-3 sm:grid-cols-3">
            <div className="bg-card border border-border rounded-xl p-4 shadow-card text-center">
              <p className="text-2xl font-display font-bold text-primary">{Math.round(totalStudyMins / 60)}h {totalStudyMins % 60}min</p>
              <p className="text-xs text-muted-foreground">Estudo semanal total</p>
            </div>
            <div className="bg-card border border-border rounded-xl p-4 shadow-card text-center">
              <p className="text-2xl font-display font-bold text-success">3</p>
              <p className="text-xs text-muted-foreground">Testes nos próximos 14 dias</p>
            </div>
            <div className="bg-card border border-border rounded-xl p-4 shadow-card text-center">
              <p className="text-2xl font-display font-bold text-warning">2</p>
              <p className="text-xs text-muted-foreground">Disciplinas que precisam atenção</p>
            </div>
          </div>
        </TabsContent>

        {/* Simulate Tab */}
        <TabsContent value="simulate" className="space-y-4">
          <div className="bg-card border border-border rounded-xl p-5 shadow-card">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-lg gradient-accent flex items-center justify-center">
                <BarChart3 className="w-5 h-5 text-primary-foreground" />
              </div>
              <div>
                <h3 className="font-display font-semibold text-foreground">Simulações de Exame</h3>
                <p className="text-xs text-muted-foreground">Pratique com exames simulados cronometrados em formato real</p>
              </div>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { title: "Exame Final - Programação I", questions: 30, duration: "120 min", difficulty: "Difícil", attempts: 2, bestScore: "72%" },
              { title: "Teste Intermédio - Cálculo I", questions: 15, duration: "60 min", difficulty: "Médio", attempts: 0, bestScore: null },
              { title: "Exame Final - Álgebra Linear", questions: 25, duration: "90 min", difficulty: "Difícil", attempts: 1, bestScore: "68%" },
              { title: "Mini-Teste - Física I", questions: 10, duration: "30 min", difficulty: "Fácil", attempts: 3, bestScore: "90%" },
              { title: "Exame - Direito Constitucional", questions: 20, duration: "90 min", difficulty: "Médio", attempts: 0, bestScore: null },
              { title: "Caso Prático - Gestão", questions: 5, duration: "45 min", difficulty: "Médio", attempts: 1, bestScore: "80%" },
            ].map((exam, i) => (
              <div key={i} className="bg-card border border-border rounded-xl p-5 shadow-card hover:shadow-elevated transition-all">
                <h4 className="font-display font-semibold text-foreground text-sm mb-1">{exam.title}</h4>
                <div className="flex flex-wrap gap-2 text-[11px] text-muted-foreground mb-3">
                  <span className="flex items-center gap-1"><HelpCircle className="w-3 h-3" />{exam.questions}q</span>
                  <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{exam.duration}</span>
                  <span className={`px-1.5 py-0.5 rounded ${exam.difficulty === "Fácil" ? "bg-success/10 text-success" : exam.difficulty === "Médio" ? "bg-warning/10 text-warning" : "bg-destructive/10 text-destructive"}`}>{exam.difficulty}</span>
                </div>
                {exam.bestScore && (
                  <div className="flex items-center gap-2 mb-3">
                    <TrendingUp className="w-3.5 h-3.5 text-success" />
                    <span className="text-xs text-foreground">Melhor: <span className="font-semibold text-success">{exam.bestScore}</span></span>
                    <span className="text-[10px] text-muted-foreground">({exam.attempts} tentativas)</span>
                  </div>
                )}
                <button className="w-full py-2 rounded-lg gradient-primary text-primary-foreground text-xs font-medium flex items-center justify-center gap-1.5">
                  <Play className="w-3.5 h-3.5" /> {exam.attempts > 0 ? "Tentar Novamente" : "Iniciar Simulação"}
                </button>
              </div>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}

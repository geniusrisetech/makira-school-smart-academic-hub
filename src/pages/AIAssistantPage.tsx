import { PageHeader } from "@/components/PageComponents";
import { useState, useRef } from "react";
import { Send, BrainCircuit, User, Sparkles, Zap, BookOpen, Target, Trophy, RotateCcw, CheckCircle2, XCircle, HelpCircle } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

interface Message {
  role: "user" | "assistant";
  content: string;
}

const suggestions = [
  "Explica-me o conceito de derivadas",
  "Resume o capítulo sobre Termodinâmica",
  "Quais temas devo estudar para o próximo teste de Programação?",
  "Ajuda-me com exercícios de Álgebra Linear",
];

// Quiz training data
const quizTopics = [
  { id: "prog", name: "Programação I", icon: "💻", questions: 25, difficulty: "Médio" },
  { id: "alg", name: "Álgebra Linear", icon: "📐", questions: 20, difficulty: "Difícil" },
  { id: "calc", name: "Cálculo I", icon: "📊", questions: 18, difficulty: "Médio" },
  { id: "fis", name: "Física I", icon: "⚡", questions: 22, difficulty: "Fácil" },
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
];

export default function AIAssistantPage() {
  const [messages, setMessages] = useState<Message[]>([
    { role: "assistant", content: "Olá! 👋 Sou o assistente de estudo da Makira School. Como posso ajudar-te hoje? Posso explicar conteúdos, gerar resumos, criar quizzes ou ajudar com exercícios." },
  ]);
  const [input, setInput] = useState("");
  const bottomRef = useRef<HTMLDivElement>(null);

  // Quiz state
  const [activeQuiz, setActiveQuiz] = useState<string | null>(null);
  const [currentQ, setCurrentQ] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [answered, setAnswered] = useState(false);
  const [quizFinished, setQuizFinished] = useState(false);

  // Flashcard state
  const [currentCard, setCurrentCard] = useState(0);
  const [flipped, setFlipped] = useState(false);

  const send = (text: string) => {
    if (!text.trim()) return;
    setMessages((prev) => [
      ...prev,
      { role: "user", content: text },
      { role: "assistant", content: "Esta é uma resposta de demonstração. Quando o backend estiver conectado, a IA irá fornecer respostas personalizadas com base no seu desempenho académico e conteúdos das disciplinas." },
    ]);
    setInput("");
    setTimeout(() => bottomRef.current?.scrollIntoView({ behavior: "smooth" }), 100);
  };

  const startQuiz = (topicId: string) => {
    setActiveQuiz(topicId);
    setCurrentQ(0);
    setSelected(null);
    setScore(0);
    setAnswered(false);
    setQuizFinished(false);
  };

  const answerQuiz = (idx: number) => {
    if (answered) return;
    setSelected(idx);
    setAnswered(true);
    if (idx === sampleQuiz[currentQ].correct) setScore((s) => s + 1);
  };

  const nextQuestion = () => {
    if (currentQ + 1 >= sampleQuiz.length) {
      setQuizFinished(true);
    } else {
      setCurrentQ((q) => q + 1);
      setSelected(null);
      setAnswered(false);
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <PageHeader title="Assistente IA" description="O seu tutor pessoal inteligente — estude, treine e aprenda" />

      <Tabs defaultValue="chat">
        <TabsList className="bg-card border border-border">
          <TabsTrigger value="chat"><BrainCircuit className="w-4 h-4 mr-1.5" />Chat IA</TabsTrigger>
          <TabsTrigger value="quiz"><Target className="w-4 h-4 mr-1.5" />Quiz de Treino</TabsTrigger>
          <TabsTrigger value="flashcards"><Zap className="w-4 h-4 mr-1.5" />Flashcards</TabsTrigger>
          <TabsTrigger value="study"><BookOpen className="w-4 h-4 mr-1.5" />Plano de Estudo</TabsTrigger>
        </TabsList>

        {/* Chat Tab */}
        <TabsContent value="chat" className="space-y-0">
          <div className="flex flex-col h-[calc(100vh-16rem)]">
            <div className="flex-1 overflow-y-auto space-y-4 pb-4">
              {messages.map((m, i) => (
                <div key={i} className={`flex gap-3 ${m.role === "user" ? "justify-end" : ""}`}>
                  {m.role === "assistant" && (
                    <div className="w-8 h-8 rounded-lg gradient-primary flex items-center justify-center flex-shrink-0">
                      <BrainCircuit className="w-4 h-4 text-primary-foreground" />
                    </div>
                  )}
                  <div className={`max-w-[80%] p-4 rounded-xl text-sm ${m.role === "user" ? "gradient-primary text-primary-foreground rounded-br-sm" : "bg-card border border-border text-card-foreground rounded-bl-sm"}`}>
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
              <div className="flex flex-wrap gap-2 pb-3">
                {suggestions.map((s, i) => (
                  <button key={i} onClick={() => send(s)} className="px-3 py-1.5 rounded-full border border-border bg-card text-xs text-foreground hover:bg-muted transition-colors flex items-center gap-1.5">
                    <Sparkles className="w-3 h-3 text-primary" /> {s}
                  </button>
                ))}
              </div>
            )}

            <div className="flex items-center gap-2 p-3 bg-card border border-border rounded-xl">
              <input value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={(e) => e.key === "Enter" && send(input)} placeholder="Escreve a tua pergunta..." className="flex-1 bg-transparent outline-none text-sm text-foreground placeholder:text-muted-foreground" />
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
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-lg gradient-primary flex items-center justify-center">
                    <Target className="w-5 h-5 text-primary-foreground" />
                  </div>
                  <div>
                    <h3 className="font-display font-semibold text-foreground">Treino com Quizzes</h3>
                    <p className="text-xs text-muted-foreground">Teste os seus conhecimentos com perguntas geradas pela IA</p>
                  </div>
                </div>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                {quizTopics.map((t) => (
                  <button key={t.id} onClick={() => startQuiz(t.id)} className="bg-card border border-border rounded-xl p-5 shadow-card hover:shadow-elevated transition-all text-left group">
                    <div className="flex items-center gap-3 mb-3">
                      <span className="text-2xl">{t.icon}</span>
                      <div>
                        <h4 className="font-display font-semibold text-foreground group-hover:text-primary transition-colors">{t.name}</h4>
                        <p className="text-xs text-muted-foreground">{t.questions} perguntas · {t.difficulty}</p>
                      </div>
                    </div>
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
              <p className="text-sm text-muted-foreground mb-6">{score >= 4 ? "Excelente! Estás a dominar este tema! 🎉" : score >= 3 ? "Bom trabalho! Continua a praticar! 💪" : "Revisa o conteúdo e tenta novamente! 📚"}</p>
              <div className="flex gap-3 justify-center">
                <button onClick={() => startQuiz(activeQuiz)} className="px-4 py-2 rounded-lg gradient-primary text-primary-foreground text-sm font-medium flex items-center gap-2">
                  <RotateCcw className="w-4 h-4" /> Repetir
                </button>
                <button onClick={() => setActiveQuiz(null)} className="px-4 py-2 rounded-lg border border-border text-foreground text-sm font-medium hover:bg-muted transition-colors">
                  Voltar
                </button>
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
                        <span className="w-8 h-8 rounded-lg bg-background border border-border flex items-center justify-center text-xs font-bold flex-shrink-0">
                          {String.fromCharCode(65 + idx)}
                        </span>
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

            <button onClick={() => setFlipped(!flipped)} className="w-full min-h-[220px] bg-card border border-border rounded-2xl shadow-elevated p-8 text-center transition-all hover:shadow-prominent cursor-pointer">
              {!flipped ? (
                <div>
                  <HelpCircle className="w-8 h-8 text-primary mx-auto mb-4" />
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
                  <div key={i} className={`w-2 h-2 rounded-full transition-colors ${i === currentCard ? "bg-primary" : "bg-muted-foreground/30"}`} />
                ))}
              </div>
              <button onClick={() => { setCurrentCard((c) => Math.min(flashcards.length - 1, c + 1)); setFlipped(false); }} disabled={currentCard === flashcards.length - 1} className="px-4 py-2 rounded-lg border border-border text-sm text-foreground hover:bg-muted transition-colors disabled:opacity-40">Próximo →</button>
            </div>
          </div>
        </TabsContent>

        {/* Study Plan Tab */}
        <TabsContent value="study" className="space-y-4">
          <div className="bg-card border border-border rounded-xl p-5 shadow-card">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 rounded-lg gradient-primary flex items-center justify-center">
                <BookOpen className="w-5 h-5 text-primary-foreground" />
              </div>
              <div>
                <h3 className="font-display font-semibold text-foreground">Plano de Estudo Personalizado</h3>
                <p className="text-xs text-muted-foreground">Baseado no seu desempenho e próximos testes</p>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            {[
              { priority: "Alta", subject: "Programação I", topic: "Ponteiros e Alocação Dinâmica", reason: "Nota abaixo da média no último teste", hours: "3h", color: "bg-destructive/10 text-destructive border-destructive/20" },
              { priority: "Alta", subject: "Cálculo I", topic: "Integrais por Substituição", reason: "Teste em 5 dias", hours: "2h", color: "bg-destructive/10 text-destructive border-destructive/20" },
              { priority: "Média", subject: "Álgebra Linear", topic: "Espaços Vectoriais", reason: "Conteúdo novo — consolidar", hours: "1.5h", color: "bg-warning/10 text-warning border-warning/20" },
              { priority: "Baixa", subject: "Física I", topic: "Cinemática — Revisão", reason: "Bom desempenho, manter ritmo", hours: "1h", color: "bg-success/10 text-success border-success/20" },
            ].map((item, i) => (
              <div key={i} className={`border rounded-xl p-4 shadow-card ${item.color}`}>
                <div className="flex items-start justify-between">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-[10px] font-bold uppercase tracking-wider">Prioridade {item.priority}</span>
                    </div>
                    <h4 className="font-display font-semibold text-foreground">{item.subject}: {item.topic}</h4>
                    <p className="text-xs text-muted-foreground mt-0.5">{item.reason}</p>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <p className="text-sm font-bold text-foreground">{item.hours}</p>
                    <p className="text-[10px] text-muted-foreground">recomendado</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            <div className="bg-card border border-border rounded-xl p-4 shadow-card text-center">
              <p className="text-2xl font-display font-bold text-primary">7.5h</p>
              <p className="text-xs text-muted-foreground">Estudo recomendado esta semana</p>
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
      </Tabs>
    </div>
  );
}

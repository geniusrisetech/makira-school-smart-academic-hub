import { PageHeader } from "@/components/PageComponents";
import { useState, useRef } from "react";
import { Send, BrainCircuit, User, Sparkles } from "lucide-react";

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

export default function AIAssistantPage() {
  const [messages, setMessages] = useState<Message[]>([
    { role: "assistant", content: "Olá! 👋 Sou o assistente de estudo da Makira School. Como posso ajudar-te hoje? Posso explicar conteúdos, gerar resumos ou ajudar com exercícios." },
  ]);
  const [input, setInput] = useState("");
  const bottomRef = useRef<HTMLDivElement>(null);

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

  return (
    <div className="flex flex-col h-[calc(100vh-7rem)] animate-fade-in">
      <PageHeader title="Assistente IA" description="O seu tutor pessoal inteligente" />

      <div className="flex-1 overflow-y-auto space-y-4 pb-4">
        {messages.map((m, i) => (
          <div key={i} className={`flex gap-3 ${m.role === "user" ? "justify-end" : ""}`}>
            {m.role === "assistant" && (
              <div className="w-8 h-8 rounded-lg gradient-primary flex items-center justify-center flex-shrink-0">
                <BrainCircuit className="w-4 h-4 text-primary-foreground" />
              </div>
            )}
            <div className={`max-w-[80%] p-4 rounded-xl text-sm ${
              m.role === "user"
                ? "gradient-primary text-primary-foreground rounded-br-sm"
                : "bg-card border border-border text-card-foreground rounded-bl-sm"
            }`}>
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

      {/* Suggestions */}
      {messages.length <= 1 && (
        <div className="flex flex-wrap gap-2 pb-3">
          {suggestions.map((s, i) => (
            <button
              key={i}
              onClick={() => send(s)}
              className="px-3 py-1.5 rounded-full border border-border bg-card text-xs text-foreground hover:bg-muted transition-colors flex items-center gap-1.5"
            >
              <Sparkles className="w-3 h-3 text-primary" /> {s}
            </button>
          ))}
        </div>
      )}

      {/* Input */}
      <div className="flex items-center gap-2 p-3 bg-card border border-border rounded-xl">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && send(input)}
          placeholder="Escreve a tua pergunta..."
          className="flex-1 bg-transparent outline-none text-sm text-foreground placeholder:text-muted-foreground"
        />
        <button
          onClick={() => send(input)}
          className="p-2.5 rounded-lg gradient-primary text-primary-foreground disabled:opacity-40"
          disabled={!input.trim()}
        >
          <Send className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}

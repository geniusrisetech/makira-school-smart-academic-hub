import { PageHeader } from "@/components/PageComponents";
import { MessageSquare, Send, Search } from "lucide-react";
import { useState } from "react";

const conversations = [
  { id: 1, name: "Prof. António Ferreira", lastMsg: "O trabalho está muito bom, parabéns!", time: "10:30", unread: 2 },
  { id: 2, name: "Secretaria Académica", lastMsg: "A sua matrícula foi confirmada.", time: "Ontem", unread: 0 },
  { id: 3, name: "Prof.ª Maria Gomes", lastMsg: "Lembre-se do prazo de entrega.", time: "Ontem", unread: 1 },
  { id: 4, name: "Direção", lastMsg: "Aviso: aulas suspensas dia 15.", time: "12 Mar", unread: 0 },
];

export default function MessagesPage() {
  const [active, setActive] = useState(1);
  const [input, setInput] = useState("");

  return (
    <div className="animate-fade-in h-[calc(100vh-7rem)]">
      <PageHeader title="Mensagens" description="Comunicação interna" />
      <div className="flex h-[calc(100%-4rem)] bg-card rounded-xl border border-border shadow-card overflow-hidden">
        {/* List */}
        <div className="w-full sm:w-80 border-r border-border flex flex-col">
          <div className="p-3 border-b border-border">
            <div className="flex items-center gap-2 px-3 py-2 bg-muted rounded-lg">
              <Search className="w-4 h-4 text-muted-foreground" />
              <input placeholder="Pesquisar..." className="bg-transparent outline-none text-sm flex-1 text-foreground placeholder:text-muted-foreground" />
            </div>
          </div>
          <div className="flex-1 overflow-y-auto">
            {conversations.map((c) => (
              <button
                key={c.id}
                onClick={() => setActive(c.id)}
                className={`w-full text-left p-3 border-b border-border flex items-center gap-3 transition-colors ${active === c.id ? "bg-sidebar-accent" : "hover:bg-muted/50"}`}
              >
                <div className="w-10 h-10 rounded-full gradient-primary flex items-center justify-center text-primary-foreground text-sm font-bold flex-shrink-0">
                  {c.name[0]}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-medium text-foreground truncate">{c.name}</p>
                    <span className="text-xs text-muted-foreground">{c.time}</span>
                  </div>
                  <p className="text-xs text-muted-foreground truncate">{c.lastMsg}</p>
                </div>
                {c.unread > 0 && (
                  <span className="w-5 h-5 rounded-full gradient-primary flex items-center justify-center text-xs text-primary-foreground font-bold">{c.unread}</span>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Chat */}
        <div className="hidden sm:flex flex-1 flex-col">
          <div className="p-4 border-b border-border">
            <p className="font-medium text-foreground">{conversations.find((c) => c.id === active)?.name}</p>
          </div>
          <div className="flex-1 p-4 flex items-center justify-center">
            <div className="text-center text-muted-foreground">
              <MessageSquare className="w-12 h-12 mx-auto mb-3 opacity-30" />
              <p className="text-sm">Selecione uma conversa para ver as mensagens</p>
            </div>
          </div>
          <div className="p-3 border-t border-border flex items-center gap-2">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Escrever mensagem..."
              className="flex-1 bg-muted rounded-lg px-3 py-2 text-sm outline-none text-foreground placeholder:text-muted-foreground"
            />
            <button className="p-2.5 rounded-lg gradient-primary text-primary-foreground">
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

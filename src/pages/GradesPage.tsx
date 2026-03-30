import { PageHeader, DataCard } from "@/components/PageComponents";
import { PenTool, Search, Filter } from "lucide-react";
import { useState } from "react";

const grades = [
  { subject: "Matemática I", test1: 16, test2: 18, exam: 17, final: 17, status: "Aprovado" },
  { subject: "Programação", test1: 14, test2: 15, exam: 16, final: 15.2, status: "Aprovado" },
  { subject: "Física", test1: 12, test2: 10, exam: 11, final: 11, status: "Aprovado" },
  { subject: "Inglês Técnico", test1: 18, test2: 19, exam: 17, final: 18, status: "Aprovado" },
  { subject: "Álgebra Linear", test1: 8, test2: 9, exam: 7, final: 8, status: "Reprovado" },
  { subject: "Química Geral", test1: 14, test2: 13, exam: 15, final: 14, status: "Aprovado" },
];

export default function GradesPage() {
  return (
    <div className="space-y-6 animate-fade-in">
      <PageHeader title="Notas e Avaliações" description="Registo e consulta de notas">
        <button className="px-4 py-2 rounded-lg gradient-primary text-primary-foreground text-sm font-medium shadow-card flex items-center gap-2">
          <PenTool className="w-4 h-4" /> Lançar Notas
        </button>
      </PageHeader>

      <div className="bg-card rounded-xl border border-border shadow-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border bg-muted/50">
                <th className="text-left text-xs font-medium text-muted-foreground px-4 py-3">Disciplina</th>
                <th className="text-center text-xs font-medium text-muted-foreground px-4 py-3">Teste 1</th>
                <th className="text-center text-xs font-medium text-muted-foreground px-4 py-3">Teste 2</th>
                <th className="text-center text-xs font-medium text-muted-foreground px-4 py-3">Exame</th>
                <th className="text-center text-xs font-medium text-muted-foreground px-4 py-3">Final</th>
                <th className="text-center text-xs font-medium text-muted-foreground px-4 py-3">Estado</th>
              </tr>
            </thead>
            <tbody>
              {grades.map((g, i) => (
                <tr key={i} className="border-b border-border last:border-0 hover:bg-muted/30 transition-colors">
                  <td className="px-4 py-3 text-sm font-medium text-foreground">{g.subject}</td>
                  <td className="px-4 py-3 text-sm text-center text-foreground">{g.test1}</td>
                  <td className="px-4 py-3 text-sm text-center text-foreground">{g.test2}</td>
                  <td className="px-4 py-3 text-sm text-center text-foreground">{g.exam}</td>
                  <td className="px-4 py-3 text-sm text-center font-bold text-foreground">{g.final}</td>
                  <td className="px-4 py-3 text-center">
                    <span className={`inline-flex px-2.5 py-1 rounded-full text-xs font-medium ${
                      g.status === "Aprovado" ? "bg-success/10 text-success" : "bg-destructive/10 text-destructive"
                    }`}>{g.status}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

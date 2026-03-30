import { PageHeader } from "@/components/PageComponents";
import { construction } from "lucide-react";

interface PlaceholderPageProps {
  title: string;
  description: string;
}

export function PlaceholderPage({ title, description }: PlaceholderPageProps) {
  return (
    <div className="animate-fade-in">
      <PageHeader title={title} description={description} />
      <div className="bg-card rounded-xl border border-border shadow-card p-12 text-center">
        <div className="w-16 h-16 rounded-2xl gradient-soft flex items-center justify-center mx-auto mb-4">
          <span className="text-3xl">🚧</span>
        </div>
        <h3 className="font-display font-bold text-foreground text-lg">Em Desenvolvimento</h3>
        <p className="text-sm text-muted-foreground mt-2 max-w-md mx-auto">
          Esta funcionalidade está a ser desenvolvida. Em breve estará disponível com todas as características planeadas.
        </p>
      </div>
    </div>
  );
}

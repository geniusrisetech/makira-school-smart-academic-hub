import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AppLayout } from "@/components/AppLayout";
import DashboardPage from "@/pages/DashboardPage";
import StudentsPage from "@/pages/StudentsPage";
import TeachersPage from "@/pages/TeachersPage";
import CoursesPage from "@/pages/CoursesPage";
import GradesPage from "@/pages/GradesPage";
import PaymentsPage from "@/pages/PaymentsPage";
import ExamsPage from "@/pages/ExamsPage";
import AttendancePage from "@/pages/AttendancePage";
import AIAssistantPage from "@/pages/AIAssistantPage";
import MessagesPage from "@/pages/MessagesPage";
import ReportsPage from "@/pages/ReportsPage";
import SettingsPage from "@/pages/SettingsPage";
import { PlaceholderPage } from "@/components/PlaceholderPage";
import NotFound from "./pages/NotFound.tsx";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<AppLayout><DashboardPage /></AppLayout>} />
          <Route path="/students" element={<AppLayout><StudentsPage /></AppLayout>} />
          <Route path="/teachers" element={<AppLayout><TeachersPage /></AppLayout>} />
          <Route path="/courses" element={<AppLayout><CoursesPage /></AppLayout>} />
          <Route path="/subjects" element={<AppLayout><PlaceholderPage title="Disciplinas" description="Gestão de disciplinas" /></AppLayout>} />
          <Route path="/classes" element={<AppLayout><PlaceholderPage title="Turmas" description="Gestão de turmas" /></AppLayout>} />
          <Route path="/enrollments" element={<AppLayout><PlaceholderPage title="Matrículas" description="Inscrições e matrículas" /></AppLayout>} />
          <Route path="/grades" element={<AppLayout><GradesPage /></AppLayout>} />
          <Route path="/attendance" element={<AppLayout><PlaceholderPage title="Presenças" description="Controlo de presenças" /></AppLayout>} />
          <Route path="/payments" element={<AppLayout><PaymentsPage /></AppLayout>} />
          <Route path="/exams" element={<AppLayout><ExamsPage /></AppLayout>} />
          <Route path="/assignments" element={<AppLayout><PlaceholderPage title="Trabalhos" description="Submissão e avaliação de trabalhos" /></AppLayout>} />
          <Route path="/ai-assistant" element={<AppLayout><AIAssistantPage /></AppLayout>} />
          <Route path="/messages" element={<AppLayout><MessagesPage /></AppLayout>} />
          <Route path="/reports" element={<AppLayout><ReportsPage /></AppLayout>} />
          <Route path="/user-management" element={<AppLayout><PlaceholderPage title="Gestão de Utilizadores" description="Permissões e perfis" /></AppLayout>} />
          <Route path="/settings" element={<AppLayout><SettingsPage /></AppLayout>} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;

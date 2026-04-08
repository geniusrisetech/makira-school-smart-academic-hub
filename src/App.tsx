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
import SubjectsPage from "@/pages/SubjectsPage";
import ClassesPage from "@/pages/ClassesPage";
import EnrollmentsPage from "@/pages/EnrollmentsPage";
import GradesPage from "@/pages/GradesPage";
import PaymentsPage from "@/pages/PaymentsPage";
import ExamsPage from "@/pages/ExamsPage";
import AttendancePage from "@/pages/AttendancePage";
import AssignmentsPage from "@/pages/AssignmentsPage";
import AIAssistantPage from "@/pages/AIAssistantPage";
import MessagesPage from "@/pages/MessagesPage";
import ReportsPage from "@/pages/ReportsPage";
import SettingsPage from "@/pages/SettingsPage";
import UserManagementPage from "@/pages/UserManagementPage";
import AcademicCalendarPage from "@/pages/AcademicCalendarPage";
import AuditPage from "@/pages/AuditPage";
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
          <Route path="/subjects" element={<AppLayout><SubjectsPage /></AppLayout>} />
          <Route path="/classes" element={<AppLayout><ClassesPage /></AppLayout>} />
          <Route path="/enrollments" element={<AppLayout><EnrollmentsPage /></AppLayout>} />
          <Route path="/grades" element={<AppLayout><GradesPage /></AppLayout>} />
          <Route path="/attendance" element={<AppLayout><AttendancePage /></AppLayout>} />
          <Route path="/payments" element={<AppLayout><PaymentsPage /></AppLayout>} />
          <Route path="/exams" element={<AppLayout><ExamsPage /></AppLayout>} />
          <Route path="/assignments" element={<AppLayout><AssignmentsPage /></AppLayout>} />
          <Route path="/calendar" element={<AppLayout><AcademicCalendarPage /></AppLayout>} />
          <Route path="/ai-assistant" element={<AppLayout><AIAssistantPage /></AppLayout>} />
          <Route path="/messages" element={<AppLayout><MessagesPage /></AppLayout>} />
          <Route path="/reports" element={<AppLayout><ReportsPage /></AppLayout>} />
          <Route path="/user-management" element={<AppLayout><UserManagementPage /></AppLayout>} />
          <Route path="/audit" element={<AppLayout><AuditPage /></AppLayout>} />
          <Route path="/settings" element={<AppLayout><SettingsPage /></AppLayout>} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;

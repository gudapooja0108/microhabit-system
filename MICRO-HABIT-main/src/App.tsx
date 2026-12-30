import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { StoreProvider } from "@/contexts/StoreContext";
import AppLayout from "@/components/AppLayout";
import SmartReminders from "@/components/SmartReminders";
import Dashboard from "@/pages/Dashboard";
import HabitsPage from "@/pages/HabitsPage";
import ChatPage from "@/pages/ChatPage";
import RelaxPage from "@/pages/RelaxPage";
import StatsPage from "@/pages/StatsPage";
import WeeklySummary from "@/pages/WeeklySummary";
import MirrorNotesPage from "@/pages/MirrorNotesPage";
import HabitTrackingLanding from "@/pages/HabitTrackingLanding";
import LoginPage from "@/pages/LoginPage";
import SignupPage from "@/pages/SignupPage";
import FeaturesPage from "@/pages/FeaturesPage";
import BenefitsPage from "@/pages/BenefitsPage";
import ProtectedRoute from "@/components/ProtectedRoute";
import NotFound from "./pages/NotFound.tsx";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Sonner />
      <StoreProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<HabitTrackingLanding />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/signup" element={<SignupPage />} />
            <Route path="/features" element={<FeaturesPage />} />
            <Route path="/benefits" element={<BenefitsPage />} />
            <Route element={<AppLayout />}>
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/habits" element={<><SmartReminders /><HabitsPage /></>} />
              <Route path="/chat" element={<ProtectedRoute><ChatPage /></ProtectedRoute>} />
              <Route path="/relax" element={<RelaxPage />} />
              <Route path="/stats" element={<StatsPage />} />
              <Route path="/weekly" element={<WeeklySummary />} />
              <Route path="/mirror" element={<MirrorNotesPage />} />
            </Route>
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </StoreProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;

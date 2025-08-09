import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import StreakTracker from "./pages/StreakTracker";
import DailyJournal from "./pages/DailyJournal";
import UrgeRescue from "./pages/UrgeRescue";
import HabitReplacement from "./pages/HabitReplacement";
import LearnAndHeal from "./pages/LearnAndHeal";
import MotivationWall from "./pages/MotivationWall";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/tracker" element={<StreakTracker />} />
            <Route path="/journal" element={<DailyJournal />} />
            <Route path="/urge-rescue" element={<UrgeRescue />} />
            <Route path="/habits" element={<HabitReplacement />} />
            <Route path="/learn" element={<LearnAndHeal />} />
            <Route path="/motivation" element={<MotivationWall />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;

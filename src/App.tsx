import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import LandingPage from "./pages/LandingPage";
import EventCategories from "./pages/EventCategories";
import EventListPage from "./pages/EventListPage";
import EventPage from "./pages/EventPage";
import NotFound from "./pages/NotFound";
import { technicalEvents, nonTechnicalEvents } from "./data/events";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/categories" element={<EventCategories />} />
          <Route path="/technical" element={<EventListPage title="Technical Events" events={technicalEvents} />} />
          <Route path="/non-technical" element={<EventListPage title="Non-Technical Events" events={nonTechnicalEvents} />} />
          <Route path="/event/:slug" element={<EventPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;

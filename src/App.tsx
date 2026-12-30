import { useEffect } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Index from "./pages/Index";
import About from "./pages/About";
import Events from "./pages/Events";
import Pilot from "./pages/Pilot";
import CoachingWomen from "./pages/CoachingWomen";
import LoveTriviaFundraiser from "./pages/LoveTriviaFundraiser";
// Coaching page is hidden from the nav for now; import retained so it can be
// restored by swapping the /coaching redirect back to <Coaching /> below.
import Coaching from "./pages/Coaching";
import Privacy from "./pages/Privacy";
import Speaking from "./pages/Speaking";
import Admin from "./pages/Admin";
import NotFound from "./pages/NotFound";
import ScrollToTop from "./components/ScrollToTop";

// Hard redirect to a path served OUTSIDE the SPA (e.g. /field-guide/ is a
// standalone HTML page in public/). React Router's <Navigate> would stay
// client-side and land on NotFound, so this does a real browser navigation.
const HardRedirect = ({ to }: { to: string }) => {
  useEffect(() => {
    window.location.replace(to);
  }, [to]);
  return null;
};

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/about" element={<About />} />
          <Route path="/events" element={<Events />} />
          <Route path="/privacy" element={<Privacy />} />
          {/* Coaching page is hidden — temporary redirect to the Field Guide.
              The Field Guide itself is a standalone HTML page in
              public/genx_fieldguide/ (not a React route), so we need a full
              page navigation here, not <Navigate>.
              To restore the coaching page: replace this line with
              <Route path="/coaching" element={<Coaching />} /> */}
          <Route path="/coaching" element={<HardRedirect to="/genx_fieldguide/" />} />
          {/* Old interim URLs — in case anything linked to them. */}
          <Route path="/gen-x-field-guide" element={<HardRedirect to="/genx_fieldguide/" />} />
          <Route path="/field-guide" element={<HardRedirect to="/genx_fieldguide/" />} />
          <Route path="/coaching/women" element={<CoachingWomen />} />
          <Route path="/pilot" element={<Pilot />} />
          <Route path="/love-trivia-fundraiser" element={<LoveTriviaFundraiser />} />
          <Route path="/speaking" element={<Speaking />} />
          <Route path="/admin" element={<Admin />} />

          {/* Redirects from retired routes — content folded into nav pages */}
          <Route path="/work-with-me" element={<HardRedirect to="/genx_fieldguide/" />} />
          <Route path="/research" element={<Navigate to="/events#listening" replace />} />
          <Route path="/originals" element={<Navigate to="/events#originals" replace />} />
          <Route path="/lakshmi" element={<Navigate to="/about#career" replace />} />
          <Route path="/gallery" element={<Navigate to="/events" replace />} />
          <Route path="/press" element={<Navigate to="/about#press" replace />} />

          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;

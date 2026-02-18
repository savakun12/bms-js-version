
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import UsersPage from "./pages/users";
import BuildingPage from "./pages/building";
import ResidencePage from "./pages/residence";
import BillingPage from "./pages/billing";
import TicketsPage from "./pages/tickets";
import FacilitiesPage from "./pages/facilities";
import CommunityPage from "./pages/community";
import PackagesPage from "./pages/packages";
// import NotFound from "./pages/NotFound";
import ReportsPage from "./pages/report";
import TenantsPage from "./pages/tenant";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/users" element={<UsersPage />} />
          <Route path="/building" element={<BuildingPage />} />
          <Route path="/residence" element={<ResidencePage />} />
          <Route path="/billing" element={<BillingPage />} />
          <Route path="/tickets" element={<TicketsPage />} />
          <Route path="/facilities" element={<FacilitiesPage />} />
          <Route path="/community" element={<CommunityPage />} />
          <Route path="/packages" element={<PackagesPage />} />
          <Route path="/tenant" element={<TenantsPage />} />
          <Route path="/report" element={<ReportsPage />} />
          {/* <Route path="*" element={<NotFound />} /> */}
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;

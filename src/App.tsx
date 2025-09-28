import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/contexts/AuthContext";
import ProtectedRoute from "@/components/auth/ProtectedRoute";
import { VendorProvider } from "@/contexts/VendorContext";
import Index from "./pages/Index";
import Itinerary from "./pages/Itinerary";
import CulturalInsights from "./pages/CulturalInsights";
import Marketplace from "./pages/Marketplace";
import Events from "./pages/Events";
import Safety from "./pages/Safety";
import Journal from "./pages/Journal";
import Login from "./pages/Login";
import NotFound from "./pages/NotFound";
import Chat from "./pages/Chat";
import VendorDashboard from "./pages/VendorDashboard";
import AdminDashboard from "./pages/AdminDashboard";
import Auth from "./pages/Auth";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <AuthProvider>
        <VendorProvider>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/itinerary" element={<Itinerary />} />
            <Route path="/cultural-insights" element={<CulturalInsights />} />
            <Route path="/marketplace" element={<Marketplace />} />
            <Route path="/events" element={<Events />} />
            <Route path="/safety" element={<Safety />} />
            <Route path="/journal" element={<Journal />} />
            <Route path="/chat" element={<Chat />} />
            <Route path="/login" element={<Login />} />
            {/* Unified Auth */}
            <Route path="/auth" element={<Auth />} />

            {/* Protected Dashboards */}
            <Route path="/vendor/dashboard" element={
              <ProtectedRoute allowed={["local"]}>
                <VendorDashboard />
              </ProtectedRoute>
            } />
            <Route path="/admin/dashboard" element={
              <ProtectedRoute allowed={["admin"]}>
                <AdminDashboard />
              </ProtectedRoute>
            } />
            {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </VendorProvider>
        </AuthProvider>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;

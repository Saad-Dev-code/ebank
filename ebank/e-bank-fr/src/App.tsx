import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/contexts/AuthContext";
import ProtectedRoute from "@/components/ProtectedRoute";

// Pages
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import LoginPage from "./pages/LoginPage";
import ChangePasswordPage from "./pages/ChangePasswordPage";

// Client Pages
import ClientDashboard from "./pages/client/ClientDashboard";
import AccountsPage from "./pages/client/AccountsPage";
import OperationsPage from "./pages/client/OperationsPage";
import VirementsPage from "./pages/client/VirementsPage";

// Agent Pages
import AgentDashboard from "./pages/agent/AgentDashboard";
import CreateClientPage from "./pages/agent/CreateClientPage";
import CreateAccountPage from "./pages/agent/CreateAccountPage";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <AuthProvider>
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<Index />} />
            <Route path="/login" element={<LoginPage />} />

            {/* Client Routes */}
            <Route
              path="/client"
              element={
                <ProtectedRoute requiredRole="CLIENT">
                  <ClientDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/client/accounts"
              element={
                <ProtectedRoute requiredRole="CLIENT">
                  <AccountsPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/client/operations"
              element={
                <ProtectedRoute requiredRole="CLIENT">
                  <OperationsPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/client/virements"
              element={
                <ProtectedRoute requiredRole="CLIENT">
                  <VirementsPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/client/password"
              element={
                <ProtectedRoute requiredRole="CLIENT">
                  <ChangePasswordPage />
                </ProtectedRoute>
              }
            />

            {/* Agent Routes */}
            <Route
              path="/agent"
              element={
                <ProtectedRoute requiredRole="AGENT_GUICHET">
                  <AgentDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/agent/clients"
              element={
                <ProtectedRoute requiredRole="AGENT_GUICHET">
                  <CreateClientPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/agent/accounts"
              element={
                <ProtectedRoute requiredRole="AGENT_GUICHET">
                  <CreateAccountPage />
                </ProtectedRoute>
              }
            />
            <Route
              path="/agent/password"
              element={
                <ProtectedRoute requiredRole="AGENT_GUICHET">
                  <ChangePasswordPage />
                </ProtectedRoute>
              }
            />

            {/* Catch-all */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </AuthProvider>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;

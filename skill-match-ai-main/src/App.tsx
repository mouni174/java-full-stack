import React from "react";
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Toaster as Sonner } from '@/components/ui/sonner';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Navbar } from './components/Navbar';
import Dashboard from './pages/Dashboard';
import EmployeesPage from './pages/EmployeesPage';
import SkillsPage from './pages/SkillsPage';
import JobRolesPage from './pages/JobRolesPage';
import SkillGapAnalysis from './pages/SkillGapAnalysis';
import AnalysisResult from './pages/AnalysisResult';
import NotFound from './pages/NotFound';
import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import ApiDemo from './pages/ApiDemo';
import RequireAuth from './components/RequireAuth';
import { AuthProvider } from './contexts/AuthContext';

function App() {
  const queryClient = new QueryClient();
  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <div className="min-h-screen bg-background">
              <Navbar />
              <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <Routes>
                  <Route path="/" element={<RequireAuth><Dashboard /></RequireAuth>} />
                  <Route path="/employees" element={<RequireAuth><EmployeesPage /></RequireAuth>} />
                  <Route path="/skills" element={<RequireAuth><SkillsPage /></RequireAuth>} />
                  <Route path="/job-roles" element={<RequireAuth><JobRolesPage /></RequireAuth>} />
                  <Route path="/analysis" element={<RequireAuth><SkillGapAnalysis /></RequireAuth>} />
                  <Route path="/analysis/result" element={<RequireAuth><AnalysisResult /></RequireAuth>} />
                  <Route path="/api-demo" element={<ApiDemo />} />
                  <Route path='/login' element={<LoginPage />} />
                  <Route path='/signup' element={<SignupPage />} />
                  {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
                  <Route path="*" element={<NotFound />} />
                </Routes>
              </main>
            </div>
          </BrowserRouter>
        </TooltipProvider>
      </AuthProvider>
    </QueryClientProvider>
  );
}

export default App;

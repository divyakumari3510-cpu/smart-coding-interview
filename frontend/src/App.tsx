
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { AuthProvider } from "@/contexts/AuthContext";
import PrivateRoute from "@/components/PrivateRoute";

import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";
import ForgotPassword from "./pages/auth/ForgotPassword";
import VerifyOtp from "./pages/auth/VerifyOtp";
import ResetPassword from "./pages/auth/ResetPassword";

import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminCompanies from "./pages/admin/AdminCompanies";
import AdminQuestions from "./pages/admin/AdminQuestions";
import AdminPlans from "./pages/admin/AdminPlans";
import AdminPayments from "./pages/admin/AdminPayments";

import CompanyDashboard from "./pages/company/CompanyDashboard";
import CompanyProfile from "./pages/company/CompanyProfile";
import CompanyJobs from "./pages/company/CompanyJobs";
import CompanyInterviewers from "./pages/company/CompanyInterviewers";
import CompanyInterviews from "./pages/company/CompanyInterviews";
import CompanyTests from "./pages/company/CompanyTests";
import CompanyResults from "./pages/company/CompanyResults";

import CandidateDashboard from "./pages/candidate/CandidateDashboard";
import CandidateProfile from "./pages/candidate/CandidateProfile";
import CandidatePractice from "./pages/candidate/CandidatePractice";
import CandidateMock from "./pages/candidate/CandidateMock";
import CandidateResult from "./pages/candidate/CandidateResult";
import CandidatePerformance from "./pages/candidate/CandidatePerformance";

import CodeEditor from "./pages/code/CodeEditor";
import Notifications from "./pages/notifications/Notifications";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

function App() {

  const token = localStorage.getItem("token");

  return (
    <QueryClientProvider client={queryClient}>

      <TooltipProvider>
        <Toaster />
        <Sonner />

        <BrowserRouter>

          <AuthProvider>

            <Routes>

              {/* Home Redirect */}
              <Route
                path="/"
                element={
                  token
                    ? <Navigate to="/candidate/dashboard" replace />
                    : <Navigate to="/login" replace />
                }
              />

              {/* Auth Routes */}
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/forgot-password" element={<ForgotPassword />} />
              <Route path="/verify-otp" element={<VerifyOtp />} />
              <Route path="/reset-password" element={<ResetPassword />} />

              {/* Admin Routes */}
              <Route path="/admin/dashboard" element={<PrivateRoute roles={["admin"]}><AdminDashboard /></PrivateRoute>} />
              <Route path="/admin/companies" element={<PrivateRoute roles={["admin"]}><AdminCompanies /></PrivateRoute>} />
              <Route path="/admin/questions" element={<PrivateRoute roles={["admin"]}><AdminQuestions /></PrivateRoute>} />
              <Route path="/admin/plans" element={<PrivateRoute roles={["admin"]}><AdminPlans /></PrivateRoute>} />
              <Route path="/admin/payments" element={<PrivateRoute roles={["admin"]}><AdminPayments /></PrivateRoute>} />

              {/* Company Routes */}
              <Route path="/company/dashboard" element={<PrivateRoute roles={["company"]}><CompanyDashboard /></PrivateRoute>} />
              <Route path="/company/profile" element={<PrivateRoute roles={["company"]}><CompanyProfile /></PrivateRoute>} />
              <Route path="/company/jobs" element={<PrivateRoute roles={["company"]}><CompanyJobs /></PrivateRoute>} />
              <Route path="/company/interviewers" element={<PrivateRoute roles={["company"]}><CompanyInterviewers /></PrivateRoute>} />
              <Route path="/company/interviews" element={<PrivateRoute roles={["company"]}><CompanyInterviews /></PrivateRoute>} />
              <Route path="/company/tests" element={<PrivateRoute roles={["company"]}><CompanyTests /></PrivateRoute>} />
              <Route path="/company/results" element={<PrivateRoute roles={["company"]}><CompanyResults /></PrivateRoute>} />

              {/* Candidate Routes */}
              <Route path="/candidate/dashboard" element={<PrivateRoute roles={["candidate"]}><CandidateDashboard /></PrivateRoute>} />
              <Route path="/candidate/profile" element={<PrivateRoute roles={["candidate"]}><CandidateProfile /></PrivateRoute>} />
              <Route path="/candidate/practice" element={<PrivateRoute roles={["candidate"]}><CandidatePractice /></PrivateRoute>} />
              <Route path="/candidate/mock" element={<PrivateRoute roles={["candidate"]}><CandidateMock /></PrivateRoute>} />
              <Route path="/candidate/result" element={<PrivateRoute roles={["candidate"]}><CandidateResult /></PrivateRoute>} />
              <Route path="/candidate/performance" element={<PrivateRoute roles={["candidate"]}><CandidatePerformance /></PrivateRoute>} />

              {/* Code Editor (Fixed with Question ID) */}
              <Route
                path="/code/run/"
                element={
                  <PrivateRoute>
                    <CodeEditor />
                  </PrivateRoute>
                }
              />








              {/* Notifications */}
              <Route
                path="/notifications"
                element={
                  <PrivateRoute>
                    <Notifications />
                  </PrivateRoute>
                }
              />

              {/* 404 Page */}
              <Route path="*" element={<NotFound />} />

            </Routes>

          </AuthProvider>

        </BrowserRouter>

      </TooltipProvider>

    </QueryClientProvider>
  );
}

export default App;

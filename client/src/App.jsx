import { Navigate, Route, Routes } from "react-router-dom";
import AppShell from "./components/AppShell";
import RoleGuard from "./components/RoleGuard";
import DashboardPage from "./pages/DashboardPage";
import LandingPage from "./pages/LandingPage";
import LoginPage from "./pages/LoginPage";
import NotFoundPage from "./pages/NotFoundPage";
import ProfilePage from "./pages/ProfilePage";
import RegisterPage from "./pages/RegisterPage";

function App() {
  return (
    <Routes>
      <Route
        path="/"
        element={
          <AppShell>
            <LandingPage />
          </AppShell>
        }
      />
      <Route
        path="/login"
        element={
          <AppShell>
            <LoginPage />
          </AppShell>
        }
      />
      <Route
        path="/register"
        element={
          <AppShell>
            <RegisterPage />
          </AppShell>
        }
      />
      <Route
        path="/dashboard"
        element={
          <RoleGuard>
            <AppShell>
              <DashboardPage />
            </AppShell>
          </RoleGuard>
        }
      />
      <Route
        path="/profile"
        element={
          <RoleGuard>
            <AppShell>
              <ProfilePage />
            </AppShell>
          </RoleGuard>
        }
      />
      <Route path="/home" element={<Navigate to="/" replace />} />
      <Route
        path="*"
        element={
          <AppShell>
            <NotFoundPage />
          </AppShell>
        }
      />
    </Routes>
  );
}

export default App;
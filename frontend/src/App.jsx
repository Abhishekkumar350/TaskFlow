import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Login from "./pages/Login.jsx";
import Register from "./pages/Register.jsx";
import PublicRoute from "./components/publicRoutes.jsx";
import ProtectedRoute from "./components/ProtectedRoutes.jsx";
import AppLayout from "./components/AppLayout.jsx";

import Dashboard from "./pages/Dashboard";
import Boards from "./pages/Boards";
import CalendarPage from "./pages/CalendarPage";
import Notes from "./pages/Notes";
import Settings from "./pages/Settings";
import About from "./pages/about";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public routes — bounce to the dashboard if already signed in. */}
        <Route
          path="/login"
          element={
            <PublicRoute>
              <Login />
            </PublicRoute>
          }
        />
        <Route
          path="/register"
          element={
            <PublicRoute>
              <Register />
            </PublicRoute>
          }
        />
        <Route path="/about" element={<About />} />

        {/* Authenticated app: guard -> shared shell -> page via <Outlet/>. */}
        <Route element={<ProtectedRoute />}>
          <Route element={<AppLayout />}>
            <Route index element={<Dashboard />} />
            <Route path="boards" element={<Boards />} />
            <Route path="calendar" element={<CalendarPage />} />
            <Route path="notes" element={<Notes />} />
            <Route path="settings" element={<Settings />} />
          </Route>
        </Route>

        {/* Unknown paths fall back to the dashboard (which redirects to login if needed). */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

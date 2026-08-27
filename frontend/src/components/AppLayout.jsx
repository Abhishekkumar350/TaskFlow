import { useState } from "react";
import { Outlet, useNavigate } from "react-router-dom";
import Sidebar from "./Sidebar";
import DashboardHeader from "./DashboardHeader";
import { useTask } from "../context/TaskContext";
import { useTheme } from "../context/ThemeContext";
import { NoteProvider } from "../context/NoteContext";

// The authenticated app shell: left Sidebar (desktop rail + mobile overlay), top
// header, and a scrollable <main> that renders the active page via <Outlet/>.
// Sits between the ProtectedRoute guard and the individual pages in App.jsx, so it
// stays mounted across route changes (no sidebar flash when navigating).
export default function AppLayout() {
  const navigate = useNavigate();
  const { dark, toggleDark } = useTheme();
  const { userName, search, setSearch, searchOpen, openSearch, closeSearch } = useTask();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const logout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  const toggleSidebar = () => {
    setSidebarOpen((value) => !value);
    setMobileMenuOpen((value) => !value);
  };

  return (
    <NoteProvider>
      <div className={`paper-texture flex min-h-screen ${dark ? "paper-bg-dark" : "paper-bg"}`}>
        <div className="hidden md:block">
          <Sidebar dark={dark} open={sidebarOpen} userName={userName} onLogout={logout} />
        </div>
        {mobileMenuOpen && (
          <div className="fixed inset-0 z-40 bg-black/40 md:hidden" onClick={() => setMobileMenuOpen(false)}>
            <div className="h-full w-56" onClick={(event) => event.stopPropagation()}>
              <Sidebar dark={dark} open userName={userName} onLogout={logout} />
            </div>
          </div>
        )}

        <div className="relative z-10 flex min-w-0 flex-1 flex-col">
          <DashboardHeader
            dark={dark}
            onToggleDark={toggleDark}
            onToggleSidebar={toggleSidebar}
            searchOpen={searchOpen}
            search={search}
            setSearch={setSearch}
            onOpenSearch={openSearch}
            onCloseSearch={closeSearch}
            userName={userName}
          />

          <main className="flex-1 overflow-y-auto">
            <Outlet />
          </main>
        </div>
      </div>
    </NoteProvider>
  );
}

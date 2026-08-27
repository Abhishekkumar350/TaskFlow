import { useNavigate } from "react-router-dom";
import {
  CalendarDays,
  CheckSquare,
  LayoutDashboard,
  LogOut,
  Moon,
  Settings,
  StickyNote,
  Sun,
} from "lucide-react";

const GREEN = "#2d5a3d";

const navItems = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard, path: "/" },
  { id: "tasks", label: "Tasks", icon: CheckSquare, path: "/completed" },
  { id: "calendar", label: "Calendar", icon: CalendarDays, path: "/" },
  { id: "notes", label: "Notes", icon: StickyNote, path: "/about" },
];

function Sidebar({
  open = true,
  onToggle,
  dark = false,
  onDarkToggle,
  activeNav = "dashboard",
  onNavChange,
}) {
  const navigate = useNavigate();

  let user = null;

  try {
    user = JSON.parse(localStorage.getItem("user"));
  } catch {
    user = null;
  }

  const userName = user?.name || "Guest User";
  const initials = userName
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0].toUpperCase())
    .join("");

  const handleLogout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  const handleNav = (item) => {
    onNavChange?.(item.id);
    navigate(item.path);

    if (window.innerWidth < 768) {
      onToggle?.();
    }
  };

  const theme = dark
    ? {
        background: "bg-[#0f1520]",
        border: "border-slate-800",
        text: "text-slate-100",
        muted: "text-slate-400",
        hover: "hover:bg-slate-800",
        profile: "bg-slate-800",
      }
    : {
        background: "bg-white",
        border: "border-stone-200",
        text: "text-stone-800",
        muted: "text-stone-500",
        hover: "hover:bg-stone-100",
        profile: "bg-stone-100",
      };

  return (
    <>
      {open && (
        <div
          className="fixed inset-0 z-30 bg-black/40 md:hidden"
          onClick={onToggle}
        />
      )}

      <aside
        className={`fixed z-40 flex h-full flex-col overflow-hidden border-r transition-all duration-300 md:static ${theme.background} ${theme.border} ${
          open ? "w-59" : "w-0 border-transparent"
        }`}
      >
        <div className="flex h-full w-59 flex-col">
          <div
            className={`flex items-center gap-2.5 border-b px-5 py-5 ${theme.border}`}
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#1a2332] text-white">
              <CheckSquare size={18} />
            </div>

            <span className={`font-serif text-xl font-bold ${theme.text}`}>
              Lyst
            </span>
          </div>

          <nav className="scrollbar-hide flex-1 overflow-y-auto px-3 py-4">
            <p className="mb-2 px-2 text-[11px] font-semibold uppercase tracking-widest text-slate-400">
              Menu
            </p>

            <div className="space-y-1">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = activeNav === item.id;

                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleNav(item)}
                    className={`flex w-full items-center gap-3 rounded-xl border-l-3 px-3 py-2.5 text-left text-sm font-medium transition-colors ${
                      isActive
                        ? "border-[#2d5a3d] bg-[#eaf2ec] text-[#2d5a3d]"
                        : `border-transparent ${theme.muted} ${theme.hover}`
                    }`}
                  >
                    <Icon size={17} />
                    {item.label}
                  </button>
                );
              })}
            </div>
          </nav>

          <div className={`border-t px-3 pb-4 pt-3 ${theme.border}`}>
            <button
              type="button"
              onClick={() => navigate("/about")}
              className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium ${theme.muted} ${theme.hover}`}
            >
              <Settings size={17} />
              Settings
            </button>

            <button
              type="button"
              onClick={onDarkToggle}
              className={`mt-1 flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium ${theme.muted} ${theme.hover}`}
            >
              {dark ? <Sun size={17} /> : <Moon size={17} />}
              {dark ? "Light mode" : "Dark mode"}
            </button>

            <button
              type="button"
              onClick={handleLogout}
              className={`mt-1 flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-red-500 ${theme.hover}`}
            >
              <LogOut size={17} />
              Logout
            </button>

            <div
              className={`mt-3 flex items-center gap-2.5 rounded-xl px-3 py-2.5 ${theme.profile}`}
            >
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#2d5a3d] text-xs font-semibold text-white">
                {initials || "G"}
              </div>

              <div className="min-w-0">
                <p className={`truncate text-xs font-semibold ${theme.text}`}>
                  {userName}
                </p>
                <p className="truncate text-[11px] text-slate-400">Free plan</p>
              </div>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;

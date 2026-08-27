import { NavLink } from "react-router-dom";
import {
  CalendarDays,
  Columns3,
  FileText,
  LayoutDashboard,
  ListTodo,
  LogOut,
  Settings,
} from "lucide-react";

const NAV_ITEMS = [
  { to: "/", label: "Dashboard", icon: LayoutDashboard, end: true },
  { to: "/boards", label: "Boards", icon: Columns3 },
  { to: "/calendar", label: "Calendar", icon: CalendarDays },
  { to: "/notes", label: "Notes", icon: FileText },
];

// Left navigation rail. Collapses to zero width when `open` is false.
// Links use NavLink so the active route is highlighted automatically.
export default function Sidebar({ dark, open, userName, onLogout }) {
  const linkClass = ({ isActive }) =>
    `mt-1 flex w-full items-center gap-3 rounded-lg border-l-3 px-3 py-2.5 text-left text-sm transition ${
      isActive
        ? dark
          ? "border-[#2d5a3d] bg-[#122a1c] font-semibold text-[#6ee7b7]"
          : "border-[#2d5a3d] bg-[#eaf2ec] font-semibold text-[#2d5a3d]"
        : dark
          ? "border-transparent text-slate-400 hover:bg-slate-800"
          : "border-transparent text-stone-500 hover:bg-stone-100"
    }`;

  return (
    <aside className={`flex h-full flex-col border-r transition-all duration-300 ${dark ? "border-slate-800 bg-[#0f1520]" : "border-stone-200 bg-white"} ${open ? "w-56" : "w-0 overflow-hidden"}`}>
      <div className="min-w-56 px-4 pb-4 pt-6">
        <div className="flex items-center gap-2.5 px-1">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#1a2332] text-white"><ListTodo size={18} /></div>
          <span className={`font-serif text-xl font-bold ${dark ? "text-slate-100" : "text-stone-800"}`}>Lyst</span>
        </div>
        <div className={`my-5 h-px ${dark ? "bg-slate-800" : "bg-stone-200"}`} />
        {NAV_ITEMS.map(({ to, label, icon: Icon, end }) => (
          <NavLink key={to} to={to} end={end} className={linkClass}>
            <Icon size={16} /> {label}
          </NavLink>
        ))}
      </div>
      <div className="mt-auto min-w-56 px-4 pb-5">
        <div className={`mb-3 h-px ${dark ? "bg-slate-800" : "bg-stone-200"}`} />
        <NavLink to="/settings" className={linkClass}><Settings size={16} /> Settings</NavLink>
        <button type="button" onClick={onLogout} className={`mt-1 flex w-full items-center gap-3 rounded-lg border-l-3 border-transparent px-3 py-2.5 text-sm ${dark ? "text-slate-400 hover:bg-slate-800" : "text-stone-500 hover:bg-stone-100"}`}><LogOut size={16} /> Log out</button>
        <div className={`mt-4 flex items-center gap-3 border-t px-2 pt-4 ${dark ? "border-slate-800" : "border-stone-200"}`}>
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#1a2332] text-sm font-semibold text-white">{userName.charAt(0).toUpperCase()}</span>
          <div className="min-w-0"><p className={`truncate text-sm font-semibold ${dark ? "text-slate-100" : "text-stone-800"}`}>{userName}</p><p className="text-xs text-slate-400">Free plan</p></div>
        </div>
      </div>
    </aside>
  );
}

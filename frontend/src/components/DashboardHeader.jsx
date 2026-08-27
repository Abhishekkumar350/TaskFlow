import { useLocation } from "react-router-dom";
import { Menu, Moon, Search, Sun, X } from "lucide-react";

const PAGE_LABELS = {
  "/": "Dashboard",
  "/boards": "Boards",
  "/calendar": "Calendar",
  "/notes": "Notes",
  "/settings": "Settings",
};

// Top bar: sidebar toggle, breadcrumb, expandable search, dark-mode toggle, avatar.
// The breadcrumb tracks the current route; the task-search box only appears on the
// dashboard, since search lives in TaskContext and only filters the dashboard list.
export default function DashboardHeader({
  dark,
  onToggleDark,
  onToggleSidebar,
  searchOpen,
  search,
  setSearch,
  onOpenSearch,
  onCloseSearch,
  userName,
}) {
  const { pathname } = useLocation();
  const pageLabel = PAGE_LABELS[pathname] ?? "Dashboard";
  const showSearch = pathname === "/";

  return (
    <header className={`flex h-14 items-center gap-3 border-b px-4 backdrop-blur md:px-6 ${dark ? "border-slate-800 bg-[#0d1117]/95" : "border-stone-200 bg-white/95"}`}>
      <button type="button" onClick={onToggleSidebar} aria-label="Toggle sidebar" className={`rounded-md p-2 ${dark ? "text-slate-400 hover:bg-slate-800" : "text-stone-500 hover:bg-stone-100"}`}><Menu size={19} /></button>
      <div className={`hidden items-center gap-2 text-sm sm:flex ${dark ? "text-slate-400" : "text-stone-500"}`}><span>Lyst</span><span>/</span><span className={dark ? "text-slate-100" : "text-stone-800"}>{pageLabel}</span></div>
      <div className="flex-1" />
      {showSearch && (searchOpen ? <div className={`flex items-center rounded-lg border px-2 ${dark ? "border-slate-700 bg-slate-800" : "border-stone-200 bg-stone-50"}`}><Search size={15} className="text-slate-400" /><input autoFocus value={search} onChange={(event) => setSearch(event.target.value)} onBlur={() => !search && onCloseSearch()} placeholder="Search tasks…" className={`w-28 bg-transparent px-2 py-1.5 text-sm outline-none sm:w-48 ${dark ? "text-slate-100" : "text-stone-800"}`} />{search && <button type="button" onClick={onCloseSearch} aria-label="Clear search"><X size={14} className="text-slate-400" /></button>}</div> : <button type="button" onClick={onOpenSearch} aria-label="Search tasks" className={`rounded-lg p-2 ${dark ? "text-slate-400 hover:bg-slate-800" : "text-stone-500 hover:bg-stone-100"}`}><Search size={18} /></button>)}
      <button type="button" onClick={onToggleDark} aria-label="Toggle dark mode" className={`rounded-full border p-2 ${dark ? "border-slate-700 bg-slate-800 text-amber-300" : "border-stone-200 bg-stone-100 text-stone-600"}`}>{dark ? <Sun size={16} /> : <Moon size={16} />}</button>
      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#1a2332] text-sm font-semibold text-white">{userName.charAt(0).toUpperCase()}</span>
    </header>
  );
}

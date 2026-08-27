import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { buildMonthCells } from "../utils/calendar";

// Right-hand "At a glance" calendar shown on wide screens (xl+).
// Purely presentational: it reads `tasks` for the counts but has its own
// local state for which month/day is in view.
export default function CalendarWidget({ dark, tasks }) {
  const today = new Date();
  const [cursor, setCursor] = useState(
    new Date(today.getFullYear(), today.getMonth(), 1),
  );
  const [selectedDate, setSelectedDate] = useState(today.toDateString());
  const year = cursor.getFullYear();
  const month = cursor.getMonth();
  const monthName = cursor.toLocaleDateString("en-US", { month: "long" });
  const completed = tasks.filter((item) => item.completed).length;
  const active = tasks.length - completed;
  const cells = buildMonthCells(year, month);

  return (
    <aside className="hidden w-56 shrink-0 space-y-4 xl:block">
      <div className={`rounded-2xl border p-4 shadow-sm ${dark ? "border-slate-800 bg-slate-900" : "border-stone-200 bg-white"}`}>
        <div className="mb-3 flex items-center justify-between">
          <button type="button" onClick={() => setCursor(new Date(year, month - 1, 1))} aria-label="Previous month" className={`rounded-md p-1 ${dark ? "text-slate-400 hover:bg-slate-800" : "text-stone-500 hover:bg-stone-100"}`}><ChevronLeft size={15} /></button>
          <p className={`font-serif text-sm font-semibold ${dark ? "text-slate-100" : "text-stone-800"}`}>{monthName} {year}</p>
          <button type="button" onClick={() => setCursor(new Date(year, month + 1, 1))} aria-label="Next month" className={`rounded-md p-1 ${dark ? "text-slate-400 hover:bg-slate-800" : "text-stone-500 hover:bg-stone-100"}`}><ChevronRight size={15} /></button>
        </div>
        <div className="grid grid-cols-7 gap-y-1 text-center text-[10px] font-semibold text-slate-400">{['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((day, index) => <span key={`${day}-${index}`}>{day}</span>)}</div>
        <div className="mt-1 grid grid-cols-7 justify-items-center gap-y-1 text-xs">{cells.map((cell) => {
          const dateKey = cell.date.toDateString();
          const isToday = dateKey === today.toDateString();
          const isSelected = dateKey === selectedDate;
          return <button key={dateKey} type="button" onClick={() => setSelectedDate(dateKey)} className={`flex h-7 w-7 items-center justify-center rounded-md transition ${isToday ? "bg-[#2d5a3d] font-semibold text-white" : isSelected ? dark ? "bg-slate-800 text-slate-100" : "bg-[#eaf2ec] text-[#2d5a3d]" : cell.muted ? "text-slate-300" : dark ? "text-slate-300 hover:bg-slate-800" : "text-stone-600 hover:bg-stone-100"}`}>{cell.day}</button>;
        })}</div>
      </div>
      <div className={`rounded-2xl border p-4 ${dark ? "border-slate-800 bg-slate-900" : "border-stone-200 bg-white"}`}>
        <h3 className={`font-serif text-sm font-semibold ${dark ? "text-slate-100" : "text-stone-800"}`}>At a glance</h3>
        <div className={`my-3 h-px ${dark ? "bg-slate-800" : "bg-stone-100"}`} />
        <dl className="space-y-2 text-xs"><div className="flex justify-between"><dt className="text-slate-400">Total</dt><dd className={dark ? "text-slate-100" : "text-stone-700"}>{tasks.length}</dd></div><div className="flex justify-between"><dt className="text-slate-400">Active</dt><dd className={dark ? "text-slate-100" : "text-stone-700"}>{active}</dd></div><div className="flex justify-between"><dt className="text-slate-400">Completed</dt><dd className="text-[#2d5a3d]">{completed}</dd></div></dl>
      </div>
    </aside>
  );
}

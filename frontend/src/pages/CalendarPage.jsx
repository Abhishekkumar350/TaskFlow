import { useMemo, useState } from "react";
import { CalendarDays, ChevronLeft, ChevronRight, Plus } from "lucide-react";
import TaskItem from "../components/taskItem";
import { useTask } from "../context/TaskContext";
import { useTheme } from "../context/ThemeContext";
import { priorityBadgeClass } from "../constants/taskMeta";
import { buildMonthCells, localDayKey, utcDayKey, toDateInputValue } from "../utils/calendar";

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MAX_CHIPS = 3;

// Full-month calendar. Tasks are placed on their dueDate; clicking a day opens a
// panel listing that day's tasks with a quick-add that prefills the date.
export default function CalendarPage() {
  const { tasks, addTask } = useTask();
  const { dark } = useTheme();
  const [cursor, setCursor] = useState(() => {
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), 1);
  });
  const [selected, setSelected] = useState(() => new Date());
  const [draft, setDraft] = useState("");

  const year = cursor.getFullYear();
  const month = cursor.getMonth();
  const monthName = cursor.toLocaleDateString("en-US", { month: "long" });
  const cells = buildMonthCells(year, month);
  const todayKey = localDayKey(new Date());
  const selectedKey = localDayKey(selected);

  // Group tasks with a dueDate by their UTC day key (see utils/calendar).
  const tasksByDay = useMemo(() => {
    const map = {};
    for (const task of tasks) {
      if (!task.dueDate) continue;
      const parsed = new Date(task.dueDate);
      if (Number.isNaN(parsed.getTime())) continue;
      const key = utcDayKey(parsed);
      if (!map[key]) map[key] = [];
      map[key].push(task);
    }
    return map;
  }, [tasks]);

  const dayTasks = tasksByDay[selectedKey] || [];

  const goToday = () => {
    const now = new Date();
    setCursor(new Date(now.getFullYear(), now.getMonth(), 1));
    setSelected(now);
  };

  const handleQuickAdd = async (event) => {
    event.preventDefault();
    const title = draft.trim();
    if (!title) return;
    const created = await addTask({ title, dueDate: toDateInputValue(selected) });
    if (created) setDraft("");
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 md:px-6 lg:py-10">
      <div className="mb-6 flex flex-wrap items-center gap-3">
        <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#1a2332] text-white"><CalendarDays size={20} /></span>
        <div className="mr-auto">
          <h1 className={`font-serif text-3xl font-bold tracking-tight ${dark ? "text-slate-100" : "text-stone-800"}`}>Calendar</h1>
          <p className={`mt-0.5 text-sm ${dark ? "text-slate-400" : "text-stone-500"}`}>Your tasks laid out across the month.</p>
        </div>
        <div className="flex items-center gap-1.5">
          <button type="button" onClick={goToday} className={`rounded-lg border px-3 py-1.5 text-sm font-medium transition ${dark ? "border-slate-700 text-slate-300 hover:bg-slate-800" : "border-stone-200 text-stone-600 hover:bg-stone-100"}`}>Today</button>
          <button type="button" onClick={() => setCursor(new Date(year, month - 1, 1))} aria-label="Previous month" className={`rounded-md p-2 ${dark ? "text-slate-400 hover:bg-slate-800" : "text-stone-500 hover:bg-stone-100"}`}><ChevronLeft size={17} /></button>
          <p className={`w-32 text-center font-serif text-sm font-semibold ${dark ? "text-slate-100" : "text-stone-800"}`}>{monthName} {year}</p>
          <button type="button" onClick={() => setCursor(new Date(year, month + 1, 1))} aria-label="Next month" className={`rounded-md p-2 ${dark ? "text-slate-400 hover:bg-slate-800" : "text-stone-500 hover:bg-stone-100"}`}><ChevronRight size={17} /></button>
        </div>
      </div>

      <div className="grid gap-6 xl:grid-cols-[1fr_20rem]">
        <div className={`rounded-2xl border p-3 shadow-sm ${dark ? "border-slate-800 bg-slate-900" : "border-stone-200 bg-white"}`}>
          <div className="grid grid-cols-7 text-center text-[11px] font-semibold text-slate-400">{WEEKDAYS.map((day) => <span key={day} className="py-1">{day}</span>)}</div>
          <div className="mt-1 grid grid-cols-7 gap-1">
            {cells.map((cell) => {
              const key = localDayKey(cell.date);
              const cellTasks = tasksByDay[key] || [];
              const isToday = key === todayKey;
              const isSelected = key === selectedKey;
              return (
                <button
                  key={cell.date.toISOString()}
                  type="button"
                  onClick={() => { setSelected(cell.date); setCursor(new Date(cell.date.getFullYear(), cell.date.getMonth(), 1)); }}
                  className={`flex min-h-20 flex-col rounded-lg border p-1.5 text-left transition md:min-h-24 ${isSelected ? "border-[#2d5a3d] ring-1 ring-[#2d5a3d]/30" : dark ? "border-slate-800 hover:border-slate-700" : "border-stone-100 hover:border-stone-300"} ${cell.muted ? "opacity-40" : ""} ${dark ? "bg-slate-900" : "bg-white"}`}
                >
                  <span className={`mb-1 flex h-6 w-6 items-center justify-center rounded-full text-xs ${isToday ? "bg-[#2d5a3d] font-semibold text-white" : dark ? "text-slate-300" : "text-stone-600"}`}>{cell.day}</span>
                  <span className="flex flex-1 flex-col gap-0.5 overflow-hidden">
                    {cellTasks.slice(0, MAX_CHIPS).map((task) => (
                      <span key={task._id} className={`truncate rounded px-1 py-0.5 text-[10px] font-medium ${priorityBadgeClass(task.priority || "medium", dark)} ${task.completed ? "line-through opacity-60" : ""}`}>{task.title}</span>
                    ))}
                    {cellTasks.length > MAX_CHIPS && <span className="px-1 text-[10px] text-slate-400">+{cellTasks.length - MAX_CHIPS} more</span>}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <aside className={`flex flex-col rounded-2xl border p-4 shadow-sm ${dark ? "border-slate-800 bg-slate-900" : "border-stone-200 bg-white"}`}>
          <h2 className={`font-serif text-lg font-semibold ${dark ? "text-slate-100" : "text-stone-800"}`}>{selected.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })}</h2>
          <p className={`mt-0.5 text-xs ${dark ? "text-slate-400" : "text-stone-500"}`}>{dayTasks.length === 0 ? "Nothing due" : `${dayTasks.length} task${dayTasks.length > 1 ? "s" : ""} due`}</p>

          <form onSubmit={handleQuickAdd} className={`mt-4 flex items-center gap-2 rounded-xl border px-2.5 py-1.5 transition focus-within:border-[#2d5a3d] ${dark ? "border-slate-700 bg-slate-800" : "border-stone-200 bg-stone-50"}`}>
            <Plus size={16} className="shrink-0 text-[#2d5a3d]" />
            <input value={draft} onChange={(event) => setDraft(event.target.value)} placeholder="Add a task…" className={`min-w-0 flex-1 bg-transparent text-sm outline-none ${dark ? "text-slate-100 placeholder:text-slate-500" : "text-stone-800 placeholder:text-stone-400"}`} />
            <button type="submit" disabled={!draft.trim()} className="rounded-lg bg-[#2d5a3d] px-2.5 py-1 text-xs font-semibold text-white transition hover:brightness-110 disabled:opacity-40">Add</button>
          </form>

          <div className="mt-3 space-y-2 overflow-y-auto">
            {dayTasks.length === 0 ? (
              <p className={`rounded-xl border border-dashed px-3 py-8 text-center text-xs ${dark ? "border-slate-800 text-slate-600" : "border-stone-300 text-stone-400"}`}>No tasks on this day yet.</p>
            ) : (
              dayTasks.map((task) => <TaskItem key={task._id} item={task} dark={dark} />)
            )}
          </div>
        </aside>
      </div>
    </div>
  );
}

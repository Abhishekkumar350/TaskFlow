import { useState } from "react";
import { ChevronDown, ListTodo, Star } from "lucide-react";
import TaskItem from "../components/taskItem";
import EmptyState from "../components/EmptyState";
import CalendarWidget from "../components/CalendarWidget";
import TaskComposer from "../components/TaskComposer";
import { useTask } from "../context/TaskContext";
import { useTheme } from "../context/ThemeContext";

const filters = ["all", "active", "completed"];

// Dashboard page content. The surrounding shell (sidebar, header, scroll container)
// lives in AppLayout; this component renders only what goes inside <main>.
export default function Dashboard() {
  const { tasks, filteredTasks, filter, setFilter, counts, greeting, userName, search } = useTask();
  const { dark } = useTheme();
  const [completedOpen, setCompletedOpen] = useState(true);

  const activeTasks = filteredTasks.filter((item) => !item.completed);
  const completedTasks = filteredTasks.filter((item) => item.completed);
  const progress = counts.all ? Math.round((counts.completed / counts.all) * 100) : 0;

  return (
    <div className="mx-auto flex max-w-6xl gap-6 px-4 py-8 md:px-6 lg:py-10">
      <section className="min-w-0 flex-1">
        <h1 className={`font-serif text-3xl font-bold tracking-tight ${dark ? "text-slate-100" : "text-stone-800"}`}>{greeting}, {userName} 👋</h1>
        <p className={`mt-1 text-sm ${dark ? "text-slate-400" : "text-stone-500"}`}>Stay organized and finish today&apos;s tasks.</p>
        <div className="mb-7 mt-5 flex items-center gap-3"><div className={`h-1.5 w-40 overflow-hidden rounded-full ${dark ? "bg-slate-800" : "bg-stone-200"}`}><div className="h-full rounded-full bg-[#2d5a3d] transition-all duration-500" style={{ width: `${progress}%` }} /></div><span className="text-xs text-slate-400">{counts.completed} / {counts.all} done</span></div>

        <div className="mb-5 flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
          {filters.map((item) => {
            const label = item === "all" ? "My Tasks" : item[0].toUpperCase() + item.slice(1);
            const icon = item === "all" ? <ListTodo size={14} /> : item === "completed" ? <Star size={14} /> : null;
            return <button key={item} type="button" onClick={() => setFilter(item)} className={`flex shrink-0 items-center gap-1.5 rounded-full border px-3.5 py-2 text-sm font-medium transition ${filter === item ? "border-[#2d5a3d] bg-[#2d5a3d] text-white shadow-sm" : dark ? "border-slate-700 bg-slate-900 text-slate-400" : "border-stone-200 bg-white text-stone-500"}`}>{icon}{label} <span className="rounded-full bg-black/10 px-1.5 py-0.5 text-[11px]">{counts[item]}</span></button>;
          })}
          <button type="button" disabled title="Custom lists need backend support" className={`shrink-0 rounded-full border border-dashed px-3.5 py-2 text-sm ${dark ? "border-slate-700 text-slate-500" : "border-stone-300 text-stone-400"}`}>+ New List</button>
        </div>

        <h2 className={`mb-4 font-serif text-2xl font-semibold ${dark ? "text-slate-100" : "text-stone-800"}`}>{filter === "all" ? "My Tasks" : filter[0].toUpperCase() + filter.slice(1)}</h2>

        <TaskComposer dark={dark} />

        {filteredTasks.length === 0 ? <EmptyState filter={filter} searchQuery={search} /> : <>
          <div className="space-y-2">{activeTasks.map((item) => <TaskItem key={item._id} item={item} dark={dark} />)}</div>
          {completedTasks.length > 0 && <div className="mt-6"><button type="button" onClick={() => setCompletedOpen((value) => !value)} className={`flex items-center gap-2 rounded-lg px-2 py-2 text-sm font-semibold ${dark ? "text-slate-300 hover:bg-slate-800" : "text-stone-700 hover:bg-stone-100"}`}><ChevronDown size={16} className={`transition-transform ${completedOpen ? "rotate-0" : "-rotate-90"}`} /> Completed <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${dark ? "bg-slate-800 text-slate-400" : "bg-stone-100 text-stone-500"}`}>{completedTasks.length}</span></button>{completedOpen && <div className="mt-2 space-y-2">{completedTasks.map((item) => <TaskItem key={item._id} item={item} dark={dark} />)}</div>}</div>}
        </>}
      </section>
      <CalendarWidget dark={dark} tasks={tasks} />
    </div>
  );
}

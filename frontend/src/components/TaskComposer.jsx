import { useState } from "react";
import { CalendarDays, Plus } from "lucide-react";
import { useTask } from "../context/TaskContext";
import {
  PRIORITIES,
  CATEGORIES,
  priorityBadgeClass,
  categoryTagClass,
  categoryDotClass,
} from "../constants/taskMeta";

// The "Add a task" box. Collapsed it's a single input; on focus it expands to
// reveal priority / category / due-date pickers before you create the task.
export default function TaskComposer({ dark = false }) {
  const { task, setTask, addTask } = useTask();
  const [expanded, setExpanded] = useState(false);
  const [priority, setPriority] = useState("medium");
  const [category, setCategory] = useState("");
  const [dueDate, setDueDate] = useState("");

  const reset = () => {
    setPriority("medium");
    setCategory("");
    setDueDate("");
    setExpanded(false);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!task.trim()) return;

    const details = { priority };
    if (category) details.category = category;
    if (dueDate) details.dueDate = dueDate;

    const created = await addTask(details);
    if (created) reset();
  };

  return (
    <form
      onSubmit={handleSubmit}
      className={`mb-5 rounded-2xl border p-3 shadow-sm transition focus-within:border-[#2d5a3d] focus-within:ring-4 focus-within:ring-[#2d5a3d]/10 ${dark ? "border-slate-700 bg-slate-900" : "border-stone-200 bg-white"}`}
    >
      <div className="flex items-center gap-3">
        <Plus size={18} className="shrink-0 text-[#2d5a3d]" />
        <input
          value={task}
          onChange={(event) => setTask(event.target.value)}
          onFocus={() => setExpanded(true)}
          placeholder="Add a task…"
          className={`min-w-0 flex-1 bg-transparent text-sm outline-none ${dark ? "text-slate-100 placeholder:text-slate-500" : "text-stone-800 placeholder:text-stone-400"}`}
        />
      </div>

      {expanded && (
        <div className={`mt-3 flex flex-wrap items-center gap-x-4 gap-y-3 border-t pt-3 ${dark ? "border-slate-800" : "border-stone-100"}`}>
          <div className="flex items-center gap-1.5">
            <span className={`text-xs font-medium ${dark ? "text-slate-400" : "text-stone-500"}`}>Priority</span>
            {PRIORITIES.map((option) => {
              const active = priority === option.value;
              return (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => setPriority(option.value)}
                  className={`rounded-full px-2.5 py-1 text-xs font-semibold transition ${active ? priorityBadgeClass(option.value, dark) : dark ? "text-slate-500 hover:bg-slate-800" : "text-stone-400 hover:bg-stone-100"}`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-1.5">
            <span className={`text-xs font-medium ${dark ? "text-slate-400" : "text-stone-500"}`}>List</span>
            {CATEGORIES.map((option) => {
              const active = category === option;
              return (
                <button
                  key={option}
                  type="button"
                  onClick={() => setCategory(active ? "" : option)}
                  className={`flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium transition ${active ? categoryTagClass(option, dark) : dark ? "text-slate-500 hover:bg-slate-800" : "text-stone-400 hover:bg-stone-100"}`}
                >
                  <span className={`h-1.5 w-1.5 rounded-full ${categoryDotClass(option)}`} />
                  {option}
                </button>
              );
            })}
          </div>

          <label className={`flex items-center gap-1.5 rounded-lg border px-2 py-1 text-xs ${dark ? "border-slate-700 text-slate-300" : "border-stone-200 text-stone-600"}`}>
            <CalendarDays size={13} className="text-slate-400" />
            <input
              type="date"
              value={dueDate}
              onChange={(event) => setDueDate(event.target.value)}
              className="bg-transparent text-xs outline-none"
            />
          </label>

          <div className="ml-auto flex items-center gap-2">
            <button
              type="button"
              onClick={reset}
              className={`text-xs ${dark ? "text-slate-400 hover:text-slate-100" : "text-stone-400 hover:text-stone-700"}`}
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={!task.trim()}
              className="rounded-lg bg-[#2d5a3d] px-3.5 py-2 text-sm font-semibold text-white transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Add Task
            </button>
          </div>
        </div>
      )}
    </form>
  );
}

import { useState } from "react";
import { Circle, CircleCheck, CircleDot, Columns3, GripVertical } from "lucide-react";
import { useTask } from "../context/TaskContext";
import { useTheme } from "../context/ThemeContext";
import {
  priorityBadgeClass,
  priorityLabel,
  categoryTagClass,
  categoryDotClass,
} from "../constants/taskMeta";

const COLUMNS = [
  { status: "todo", label: "To do", icon: Circle, iconClass: "text-slate-400" },
  { status: "in-progress", label: "In progress", icon: CircleDot, iconClass: "text-amber-500" },
  { status: "done", label: "Done", icon: CircleCheck, iconClass: "text-[#2d5a3d]" },
];

// Where a task lives on the board. Falls back to completed-ness so tasks created
// before the `status` field existed (status === undefined) still sort correctly.
const bucketOf = (task) => task.status || (task.completed ? "done" : "todo");

function formatDue(date) {
  if (!date) return "";
  const parsed = new Date(date);
  if (Number.isNaN(parsed.getTime())) return "";
  return parsed.toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

function BoardCard({ task, dark, dragging, onDragStart, onDragEnd }) {
  const due = formatDue(task.dueDate);
  return (
    <div
      draggable
      onDragStart={onDragStart}
      onDragEnd={onDragEnd}
      className={`group flex cursor-grab items-start gap-2 rounded-xl border px-3 py-2.5 transition active:cursor-grabbing ${dark ? "border-slate-800 bg-slate-900 hover:border-slate-700" : "border-stone-200 bg-white shadow-sm hover:border-stone-300 hover:shadow-md"} ${dragging ? "opacity-40" : ""}`}
    >
      <GripVertical size={15} className="mt-0.5 shrink-0 text-slate-400 opacity-60 group-hover:opacity-100" />
      <div className="min-w-0 flex-1">
        <p className={`text-sm leading-snug ${task.completed ? "text-slate-400 line-through" : dark ? "text-slate-100" : "text-stone-800"}`}>{task.title}</p>
        <div className="mt-1.5 flex flex-wrap items-center gap-1.5">
          <span className={`rounded-md px-1.5 py-0.5 text-[11px] font-semibold ${priorityBadgeClass(task.priority || "medium", dark)}`}>{priorityLabel(task.priority || "medium")}</span>
          {task.category && (
            <span className={`flex items-center gap-1 rounded-md px-1.5 py-0.5 text-[11px] font-medium ${categoryTagClass(task.category, dark)}`}>
              <span className={`h-1.5 w-1.5 rounded-full ${categoryDotClass(task.category)}`} />
              {task.category}
            </span>
          )}
          {due && <span className="text-[11px] text-slate-400">{due}</span>}
        </div>
      </div>
    </div>
  );
}

// Kanban board. Three columns driven by each task's `status`; native HTML5
// drag-and-drop moves a task between columns via TaskContext.updateTaskStatus
// (optimistic, and reverts if the server rejects it).
export default function Boards() {
  const { tasks, updateTaskStatus } = useTask();
  const { dark } = useTheme();
  const [draggingId, setDraggingId] = useState(null);
  const [dragOverCol, setDragOverCol] = useState(null);

  const handleDrop = (event, status) => {
    event.preventDefault();
    const id = event.dataTransfer.getData("text/plain") || draggingId;
    setDragOverCol(null);
    setDraggingId(null);
    if (!id) return;
    const task = tasks.find((item) => item._id === id);
    if (task && bucketOf(task) !== status) {
      updateTaskStatus(id, status);
    }
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 md:px-6 lg:py-10">
      <div className="mb-7 flex items-center gap-3">
        <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#1a2332] text-white"><Columns3 size={20} /></span>
        <div>
          <h1 className={`font-serif text-3xl font-bold tracking-tight ${dark ? "text-slate-100" : "text-stone-800"}`}>Boards</h1>
          <p className={`mt-0.5 text-sm ${dark ? "text-slate-400" : "text-stone-500"}`}>Drag your tasks across To do, In progress, and Done.</p>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {COLUMNS.map((column) => {
          const columnTasks = tasks.filter((task) => bucketOf(task) === column.status);
          const isOver = dragOverCol === column.status;
          const Icon = column.icon;
          return (
            <div
              key={column.status}
              onDragOver={(event) => {
                event.preventDefault();
                event.dataTransfer.dropEffect = "move";
                setDragOverCol(column.status);
              }}
              onDrop={(event) => handleDrop(event, column.status)}
              className={`flex flex-col rounded-2xl border p-3 transition ${dark ? "border-slate-800 bg-slate-900/40" : "border-stone-200 bg-stone-50/60"} ${isOver ? "border-[#2d5a3d] ring-2 ring-[#2d5a3d]/30" : ""}`}
            >
              <div className="mb-3 flex items-center gap-2 px-1">
                <Icon size={16} className={column.iconClass} />
                <span className={`text-sm font-semibold ${dark ? "text-slate-100" : "text-stone-800"}`}>{column.label}</span>
                <span className={`ml-auto rounded-full px-2 py-0.5 text-xs font-medium ${dark ? "bg-slate-800 text-slate-400" : "bg-stone-200/70 text-stone-500"}`}>{columnTasks.length}</span>
              </div>

              <div className="flex min-h-24 flex-col gap-2">
                {columnTasks.length === 0 ? (
                  <p className={`rounded-xl border border-dashed px-3 py-6 text-center text-xs ${dark ? "border-slate-800 text-slate-600" : "border-stone-300 text-stone-400"}`}>Drop tasks here</p>
                ) : (
                  columnTasks.map((task) => (
                    <BoardCard
                      key={task._id}
                      task={task}
                      dark={dark}
                      dragging={draggingId === task._id}
                      onDragStart={(event) => {
                        event.dataTransfer.setData("text/plain", task._id);
                        event.dataTransfer.effectAllowed = "move";
                        setDraggingId(task._id);
                      }}
                      onDragEnd={() => {
                        setDraggingId(null);
                        setDragOverCol(null);
                      }}
                    />
                  ))
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

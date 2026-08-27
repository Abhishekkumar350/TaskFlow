import { useEffect, useRef, useState, useContext } from "react";
import { CalendarDays, Pencil, Trash2 } from "lucide-react";
import TaskContext from "../context/TaskContext";
import {
  priorityBadgeClass,
  priorityLabel,
  categoryTagClass,
  categoryDotClass,
} from "../constants/taskMeta";

function formatDate(date) {
  if (!date) return "";

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) return "";

  return parsedDate.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function TaskItem({ item, dark = false }) {
  const { deleteTask, toggleTask, editTask } = useContext(TaskContext);

  const [isEditing, setIsEditing] = useState(false);
  const [editedTitle, setEditedTitle] = useState(item.title);
  const inputRef = useRef(null);

  useEffect(() => {
    if (isEditing) {
      inputRef.current?.focus();
      inputRef.current?.select();
    }
  }, [isEditing]);

  const startEditing = () => {
    setEditedTitle(item.title);
    setIsEditing(true);
  };

  const cancelEditing = () => {
    setEditedTitle(item.title);
    setIsEditing(false);
  };

  const saveEditing = async () => {
    const trimmedTitle = editedTitle.trim();

    if (!trimmedTitle) {
      cancelEditing();
      return;
    }

    await editTask(item._id, trimmedTitle);
    setIsEditing(false);
  };

  const displayDate = formatDate(item.dueDate || item.createdAt);

  return (
    <div
      className={`task-enter group flex items-start gap-4 rounded-xl border px-4 py-3.5 transition-all ${dark ? "border-slate-800 bg-slate-900 hover:border-slate-700" : "border-stone-200 bg-white shadow-sm hover:border-stone-300 hover:shadow-md"} ${item.completed ? "opacity-60" : ""}`}
    >
      <input
        type="checkbox"
        checked={item.completed}
        onChange={() => toggleTask(item._id)}
        aria-label={
          item.completed ? "Mark task as incomplete" : "Mark task as complete"
        }
        className={`mt-0.5 task-checkbox ${dark ? "dark-checkbox" : ""}`}
      />

      <div className="flex-1 min-w-0">
        {isEditing ? (
          <input
            ref={inputRef}
            type="text"
            value={editedTitle}
            onChange={(e) => setEditedTitle(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") saveEditing();
              if (e.key === "Escape") cancelEditing();
            }}
            onBlur={saveEditing}
            className={`w-full border-b border-[#2d5a3d] bg-transparent pb-0.5 text-sm outline-none ${dark ? "text-slate-100" : "text-stone-800"}`}
          />
        ) : (
          <p
            className={`truncate text-sm leading-snug transition-all ${item.completed ? "line-through text-slate-400" : dark ? "text-slate-100" : "text-stone-800"}`}
          >
            {item.title}
          </p>
        )}

        {!isEditing && (
          <div className="mt-1.5 flex flex-wrap items-center gap-2">
            {displayDate && (
              <span className="flex items-center gap-1 text-[11px] text-slate-400">
                <CalendarDays size={12} />
                {displayDate}
              </span>
            )}

            <span
              className={`rounded-md px-1.5 py-0.5 text-[11px] font-semibold ${priorityBadgeClass(item.priority || "medium", dark)}`}
            >
              {priorityLabel(item.priority || "medium")}
            </span>

            {item.category && (
              <span
                className={`flex items-center gap-1 rounded-md px-1.5 py-0.5 text-[11px] font-medium ${categoryTagClass(item.category, dark)}`}
              >
                <span className={`h-1.5 w-1.5 rounded-full ${categoryDotClass(item.category)}`} />
                {item.category}
              </span>
            )}
          </div>
        )}
      </div>

      {!isEditing ? (
        <div className="flex items-center gap-0.5 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity">
          <button
            type="button"
            onClick={startEditing}
            title="Edit task"
            aria-label="Edit task"
            className={`rounded-md p-1.5 text-slate-400 transition-colors ${dark ? "hover:bg-slate-800 hover:text-[#6ee7b7]" : "hover:bg-[#eaf2ec] hover:text-[#2d5a3d]"}`}
          >
            <Pencil className="w-3.5 h-3.5" />
          </button>

          <button
            type="button"
            onClick={() => deleteTask(item._id)}
            title="Delete task"
            aria-label="Delete task"
            className={`rounded-md p-1.5 text-slate-400 transition-colors ${dark ? "hover:bg-red-950/40 hover:text-red-300" : "hover:bg-red-50 hover:text-red-500"}`}
          >
            <Trash2 className="w-3.5 h-3.5" />
          </button>
        </div>
      ) : (
        <div className="flex items-center gap-1">
          <button
            type="button"
            onMouseDown={(e) => e.preventDefault()}
            onClick={saveEditing}
            className={`text-xs font-medium hover:underline ${dark ? "text-slate-100" : "text-stone-800"}`}
          >
            Save
          </button>

          <button
            type="button"
            onMouseDown={(e) => e.preventDefault()}
            onClick={cancelEditing}
            className={`text-xs text-slate-400 ${dark ? "hover:text-slate-100" : "hover:text-stone-800"}`}
          >
            Cancel
          </button>
        </div>
      )}
    </div>
  );
}

export default TaskItem;

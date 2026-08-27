import { useContext } from "react";
import TaskContext from "../context/TaskContext";

const FILTERS = ["all", "active", "completed"];

function FilterButtons() {
  const { tasks, filter, setFilter, search } = useContext(TaskContext);

  const completedCount = tasks.filter((task) => task.completed).length;

  const counts = {
    all: tasks.length,
    active: tasks.length - completedCount,
    completed: completedCount,
  };

  return (
    <div className="flex flex-wrap items-center gap-1.5 mb-6">
      {FILTERS.map((currentFilter) => (
        <button
          key={currentFilter}
          type="button"
          onClick={() => setFilter(currentFilter)}
          className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-[13px] font-medium transition-all ${
            filter === currentFilter
              ? "bg-[#111110] text-white shadow-sm"
              : "text-[#6f6e69] hover:text-[#111110] hover:bg-[#111110]/[0.06]"
          }`}
        >
          <span className="capitalize">{currentFilter}</span>

          <span
            className={`text-[11px] font-semibold tabular-nums ${
              filter === currentFilter ? "text-white/60" : "text-[#9b9a97]"
            }`}
          >
            {counts[currentFilter]}
          </span>
        </button>
      ))}

      {search && (
        <span className="ml-auto text-[12px] text-[#9b9a97]">
          Showing results for{" "}
          <span className="text-[#111110] font-medium">"{search}"</span>
        </span>
      )}
    </div>
  );
}

export default FilterButtons;

import { useContext } from "react";
import { Plus } from "lucide-react";
import TaskContext from "../context/TaskContext";

function AddTaskForm() {
  const { task, setTask, addTask } = useContext(TaskContext);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await addTask();
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="flex items-center gap-3 bg-white border border-[#e8e8e6] rounded-xl px-4 py-3.5 shadow-[0_1px_4px_rgba(0,0,0,0.06)] focus-within:border-[#c8c8c6] focus-within:shadow-[0_1px_8px_rgba(0,0,0,0.09)] transition-all">
        <Plus className="w-4 h-4 text-[#c8c8c6] shrink-0" />

        <input
          type="text"
          value={task}
          onChange={(e) => setTask(e.target.value)}
          placeholder="What do you want to accomplish today?"
          className="flex-1 min-w-0 text-[14px] text-[#111110] placeholder:text-[#b8b8b6] outline-none bg-transparent"
        />

        <button
          type="submit"
          disabled={!task.trim()}
          className="px-4 py-2 bg-[#111110] text-white text-[13px] font-medium rounded-lg hover:bg-[#2a2a28] active:scale-[0.98] disabled:opacity-30 disabled:cursor-not-allowed transition-all shrink-0"
        >
          Add Task
        </button>
      </div>
    </form>
  );
}

export default AddTaskForm;

import { useContext } from "react";
import TaskContext from "../context/TaskContext";
import TaskItem from "../components/taskItem";
import EmptyState from "../components/EmptyState";

function TaskList() {
  const { tasks, search, filter } = useContext(TaskContext);

  const searchedTasks = tasks.filter((item) =>
    item.title.toLowerCase().includes(search.toLowerCase()),
  );

  const filteredTasks = searchedTasks.filter((item) => {
    if (filter === "active") {
      return !item.completed;
    }

    if (filter === "completed") {
      return item.completed;
    }

    return true;
  });

  return (
    <section className="mt-6">
      {filteredTasks.length === 0 ? (
        <EmptyState filter={filter} searchQuery={search} />
      ) : (
        <div className="space-y-3">
          {filteredTasks.map((item) => (
            <TaskItem key={item._id} item={item} />
          ))}
        </div>
      )}
    </section>
  );
}

export default TaskList;

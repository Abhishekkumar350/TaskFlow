import { createContext, useContext, useEffect, useMemo, useState } from "react";
import API from "../api/taskApi";

const TaskContext = createContext(null);

function getGreeting() {
  const hour = new Date().getHours();

  if (hour < 12) return "Good Morning";
  if (hour < 17) return "Good Afternoon";

  return "Good Evening";
}

function getStoredUserName() {
  try {
    const user = JSON.parse(localStorage.getItem("user"));
    return user?.name?.trim() || "there";
  } catch {
    return "there";
  }
}

export function TaskProvider({ children }) {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [editValue, setEditValue] = useState("");
  const [userName, setUserName] = useState(getStoredUserName);

  useEffect(() => {
    const fetchTasks = async () => {
      try {
        const res = await API.get("/");
        setTasks(res.data);
      } catch (error) {
        console.error(error);
      }
    };

    fetchTasks();
  }, []);

  const addTask = async (details = {}) => {
    // The composer passes no `title` and relies on the shared `task` input state;
    // callers like the calendar's quick-add pass an explicit title instead.
    const { title: explicitTitle, ...rest } = details;
    const trimmedTask = (explicitTitle ?? task).trim();

    if (!trimmedTask) return null;

    try {
      const res = await API.post("/", {
        title: trimmedTask,
        ...rest,
      });

      setTasks((currentTasks) => [...currentTasks, res.data]);
      if (explicitTitle === undefined) setTask("");
      return res.data;
    } catch (error) {
      console.error(error);
      return null;
    }
  };

  const toggleTask = async (taskId) => {
    try {
      const currentTask = tasks.find((item) => item._id === taskId);

      if (!currentTask) return;

      const res = await API.patch(`/${taskId}`, {
        completed: !currentTask.completed,
      });

      setTasks((currentTasks) =>
        currentTasks.map((item) => (item._id === taskId ? res.data : item)),
      );
    } catch (error) {
      console.error(error);
    }
  };

  const deleteTask = async (taskId) => {
    try {
      await API.delete(`/${taskId}`);

      setTasks((currentTasks) =>
        currentTasks.filter((item) => item._id !== taskId),
      );
    } catch (error) {
      console.error(error);
    }
  };

  const editTask = async (taskId, newTitle) => {
    const trimmedTitle = newTitle.trim();

    if (!trimmedTitle) return false;

    try {
      const res = await API.patch(`/${taskId}`, {
        title: trimmedTitle,
      });

      setTasks((currentTasks) =>
        currentTasks.map((item) => (item._id === taskId ? res.data : item)),
      );

      return true;
    } catch (error) {
      console.error(error);
      return false;
    }
  };

  // Generic optimistic PATCH used by the board's drag-and-drop (and anywhere a
  // field needs to change without a full form). Updates local state immediately,
  // then reconciles with the server response — reverting if the request fails.
  const updateTaskFields = async (taskId, fields) => {
    const previousTasks = tasks;

    setTasks((currentTasks) =>
      currentTasks.map((item) =>
        item._id === taskId ? { ...item, ...fields } : item,
      ),
    );

    try {
      const res = await API.patch(`/${taskId}`, fields);

      setTasks((currentTasks) =>
        currentTasks.map((item) => (item._id === taskId ? res.data : item)),
      );

      return true;
    } catch (error) {
      console.error(error);
      setTasks(previousTasks);
      return false;
    }
  };

  const updateTaskStatus = (taskId, status) =>
    updateTaskFields(taskId, { status });

  const startEdit = (currentTask) => {
    setEditingId(currentTask._id);
    setEditValue(currentTask.title);
  };

  const saveEdit = async (taskId) => {
    const saved = await editTask(taskId, editValue);

    if (saved) {
      setEditingId(null);
      setEditValue("");
    }
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditValue("");
  };

  const openSearch = () => setSearchOpen(true);

  const closeSearch = () => {
    setSearch("");
    setSearchOpen(false);
  };

  const filteredTasks = useMemo(() => {
    return tasks.filter((currentTask) => {
      const matchesFilter =
        filter === "all"
          ? true
          : filter === "active"
            ? !currentTask.completed
            : currentTask.completed;

      const matchesSearch = currentTask.title
        .toLowerCase()
        .includes(search.toLowerCase());

      return matchesFilter && matchesSearch;
    });
  }, [tasks, filter, search]);

  const completedCount = tasks.filter(
    (currentTask) => currentTask.completed,
  ).length;

  const value = {
    // Existing app values
    task,
    setTask,
    tasks,
    addTask,
    deleteTask,
    toggleTask,
    editTask,
    updateTaskFields,
    updateTaskStatus,
    search,
    setSearch,
    filter,
    setFilter,

    // Figma-friendly aliases for AddTaskForm
    inputValue: task,
    setInputValue: setTask,

    // Figma-friendly search values
    searchQuery: search,
    setSearchQuery: setSearch,
    searchOpen,
    openSearch,
    closeSearch,

    // Figma-friendly task data
    filteredTasks,
    counts: {
      all: tasks.length,
      active: tasks.length - completedCount,
      completed: completedCount,
    },

    // Figma-friendly inline editing
    editingId,
    editValue,
    setEditValue,
    startEdit,
    saveEdit,
    cancelEdit,

    // Dashboard welcome content
    greeting: getGreeting(),
    userName,
    setUserName,
  };

  return <TaskContext.Provider value={value}>{children}</TaskContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useTask() {
  const context = useContext(TaskContext);

  if (!context) {
    throw new Error("useTask must be used inside a TaskProvider");
  }

  return context;
}

export default TaskContext;

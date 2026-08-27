import { Search, List } from "lucide-react";

export default function EmptyState({ filter = "all", searchQuery = "" }) {
  const isSearch = Boolean(searchQuery);

  const icon = isSearch ? (
    <Search className="w-5 h-5 text-[#9b9a97]" />
  ) : (
    <List className="w-5 h-5 text-[#9b9a97]" />
  );

  const heading = isSearch
    ? "No matching tasks"
    : filter === "completed"
      ? "No completed tasks"
      : filter === "active"
        ? "No active tasks"
        : "No tasks yet";

  const sub = isSearch
    ? `No tasks match "${searchQuery}"`
    : filter === "completed"
      ? "Complete a task to see it here."
      : filter === "active"
        ? "All caught up! Nothing left to do."
        : "Start by creating your first task.";

  return (
    <div className="flex flex-col items-center justify-center py-24 text-center">
      <div className="w-12 h-12 rounded-xl bg-[#f4f4f3] border border-[#e8e8e6] flex items-center justify-center mb-4">
        {icon}
      </div>

      <p className="text-[15px] font-medium text-[#111110] mb-1">{heading}</p>

      <p className="text-[13px] text-[#9b9a97] max-w-[220px] leading-relaxed">
        {sub}
      </p>
    </div>
  );
}

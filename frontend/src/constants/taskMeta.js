// Shared metadata for tasks: the priority + category options and their colors.
// Used by both the add-task composer and the task card so they never drift apart.

export const PRIORITIES = [
  { value: "low", label: "Low" },
  { value: "medium", label: "Medium" },
  { value: "high", label: "High" },
];

export const CATEGORIES = ["Work", "Personal", "Study"];

// Priority badge colors. Mirrors the .badge-* rules in index.css but as full
// class strings (so they work without a global `.dark` class and Tailwind can
// see them at build time).
export function priorityBadgeClass(priority, dark) {
  const map = {
    high: dark ? "bg-[#2a1515] text-[#f87171]" : "bg-[#fde8e8] text-[#c0392b]",
    medium: dark ? "bg-[#2a2010] text-[#fbbf24]" : "bg-[#fef3e2] text-[#d97706]",
    low: dark ? "bg-[#122a1c] text-[#6ee7b7]" : "bg-[#e8f4ea] text-[#2d5a3d]",
  };
  return map[priority] || map.medium;
}

export function priorityLabel(priority) {
  const found = PRIORITIES.find((option) => option.value === priority);
  return found ? found.label : "Medium";
}

// Category tag colors, keyed by category name.
const CATEGORY_STYLES = {
  Work: { dot: "bg-amber-500", light: "bg-amber-50 text-amber-700", dark: "bg-amber-500/10 text-amber-300" },
  Personal: { dot: "bg-blue-500", light: "bg-blue-50 text-blue-700", dark: "bg-blue-500/10 text-blue-300" },
  Study: { dot: "bg-purple-500", light: "bg-purple-50 text-purple-700", dark: "bg-purple-500/10 text-purple-300" },
};

export function categoryTagClass(category, dark) {
  const style = CATEGORY_STYLES[category];
  if (!style) return dark ? "bg-slate-800 text-slate-300" : "bg-stone-100 text-stone-600";
  return dark ? style.dark : style.light;
}

export function categoryDotClass(category) {
  return CATEGORY_STYLES[category]?.dot || "bg-slate-400";
}

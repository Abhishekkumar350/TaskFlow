import { useTask } from "../context/TaskContext";

export default function ProgressSection() {
  const { counts } = useTask();
  const { completed, all: total } = counts;

  if (total === 0) return null;

  const percent = Math.round((completed / total) * 100);

  return (
    <div className="mt-5 flex items-center gap-4 mb-10">
      <div className="flex items-center gap-2.5">
        <div className="h-1.5 w-40 bg-[#e8e8e6] rounded-full overflow-hidden">
          <div
            className="h-full bg-[#111110] rounded-full transition-all duration-500"
            style={{ width: `${percent}%` }}
          />
        </div>
        <span className="text-[12px] text-[#9b9a97] font-medium tabular-nums">
          {completed} / {total} done
        </span>
      </div>
    </div>
  );
}

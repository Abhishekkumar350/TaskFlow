import { useTask } from "../context/TaskContext";

export default function WelcomeSection() {
  const { greeting, userName } = useTask();

  return (
    <div className="mb-6">
      <h1 className="text-[28px] font-semibold text-[#111110] tracking-tight leading-snug mb-1.5">
        {greeting}, {userName} 👋
      </h1>
      <p className="text-[15px] text-[#6f6e69]">
        Stay organized and finish today's tasks.
      </p>
    </div>
  );
}

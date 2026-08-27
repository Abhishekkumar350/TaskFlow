import { Link } from "react-router-dom";
import {
  ArrowRight,
  CalendarDays,
  Columns3,
  FileText,
  LayoutDashboard,
  Moon,
  Sun,
} from "lucide-react";
import AuthDoodleBackground from "../components/AuthDoodleBackground";
import { useTheme } from "../context/ThemeContext";

const FEATURES = [
  {
    icon: LayoutDashboard,
    title: "Dashboard",
    description: "Track progress with filters, search, and a completion overview.",
  },
  {
    icon: Columns3,
    title: "Boards",
    description: "Move work across To do, In progress, and Done with drag-and-drop.",
  },
  {
    icon: CalendarDays,
    title: "Calendar",
    description: "See tasks on a month grid and schedule due dates in a click.",
  },
  {
    icon: FileText,
    title: "Notes",
    description: "Capture ideas on colorful sticky notes that save as you type.",
  },
];

function About() {
  const { dark, toggleDark } = useTheme();

  return (
    <div
      className={`relative min-h-screen overflow-hidden transition-colors duration-300 ${dark ? "paper-bg-dark" : "paper-bg"}`}
    >
      <AuthDoodleBackground dark={dark} />

      <button
        type="button"
        onClick={toggleDark}
        aria-label="Toggle dark mode"
        className={`absolute right-5 top-5 z-20 flex h-9 w-9 items-center justify-center rounded-full border shadow-sm transition-transform hover:scale-110 ${dark ? "border-slate-700 bg-slate-800 text-amber-300" : "border-slate-200 bg-slate-100 text-slate-600"}`}
      >
        {dark ? <Sun size={18} /> : <Moon size={18} />}
      </button>

      <main className="relative z-10 flex min-h-screen items-center justify-center px-4 py-12">
        <div
          className={`w-full max-w-xl rounded-3xl border px-8 py-10 shadow-2xl ${dark ? "border-slate-800 bg-slate-950" : "border-slate-200/80 bg-white"}`}
        >
          <div className="flex flex-col items-center text-center">
            <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#1e2433]">
              <svg width="18" height="18" viewBox="0 0 12 12" fill="none">
                <path
                  d="M2 3h8M2 6h5M2 9h7"
                  stroke="white"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>
            </div>

            <h1
              className={`text-3xl font-bold tracking-tight ${dark ? "text-slate-100" : "text-[#1e2433]"}`}
            >
              About <span className="text-[#2d6a4f]">Lyst</span>
            </h1>

            <p className={`mt-3 max-w-md text-sm leading-relaxed ${dark ? "text-slate-400" : "text-slate-500"}`}>
              Lyst is a calm, focused task manager for turning a busy head into a clear
              plan. Organize tasks by priority and category, then work the way that
              suits you — a list, a board, or a calendar.
            </p>
          </div>

          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            {FEATURES.map(({ icon: Icon, title, description }) => (
              <div
                key={title}
                className={`rounded-2xl border p-4 ${dark ? "border-slate-800 bg-slate-900" : "border-slate-200 bg-slate-50"}`}
              >
                <div className="flex items-center gap-2">
                  <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#eaf2ec] text-[#2d5a3d]">
                    <Icon size={16} />
                  </span>
                  <h2 className={`text-sm font-semibold ${dark ? "text-slate-100" : "text-stone-800"}`}>{title}</h2>
                </div>
                <p className={`mt-2 text-xs leading-relaxed ${dark ? "text-slate-400" : "text-slate-500"}`}>
                  {description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
            <Link
              to="/register"
              className="flex items-center justify-center gap-2 rounded-xl bg-[#2d6a4f] px-5 py-3 text-sm font-bold tracking-wide text-white shadow-lg shadow-[#2d6a4f]/30 transition-all hover:brightness-110 active:scale-[0.98]"
            >
              Get started <ArrowRight size={16} />
            </Link>
            <Link
              to="/login"
              className={`text-sm font-semibold underline-offset-2 hover:underline ${dark ? "text-slate-200" : "text-[#1e2433]"}`}
            >
              Sign in
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}

export default About;

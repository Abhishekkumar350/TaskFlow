import { useContext, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { LogOut, Search, X } from "lucide-react";
import TaskContext from "../context/TaskContext";

const Navbar = () => {
  const navigate = useNavigate();
  const { search, setSearch } = useContext(TaskContext);
  const [searchOpen, setSearchOpen] = useState(false);

  let user = null;

  try {
    user = JSON.parse(localStorage.getItem("user"));
  } catch {
    user = null;
  }

  const logout = () => {
    localStorage.removeItem("user");
    navigate("/login");
  };

  const openSearch = () => {
    setSearchOpen(true);
  };

  const closeSearch = () => {
    setSearch("");
    setSearchOpen(false);
  };

  return (
    <nav className="sticky top-0 z-40 bg-[#f9f9f8]/95 backdrop-blur-sm border-b border-[#e8e8e6]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 h-14 flex items-center gap-3 sm:gap-6">
        <Link to="/" className="flex items-center gap-2 mr-1 sm:mr-2 shrink-0">
          <div className="w-6 h-6 bg-[#111110] rounded-[5px] flex items-center justify-center">
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
              <path
                d="M2 3h8M2 6h5M2 9h7"
                stroke="white"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
          </div>

          <span className="text-[15px] font-semibold text-[#111110] tracking-tight">
            Lyst
          </span>
        </Link>

        <div className="hidden sm:flex items-center gap-1">
          <Link
            to="/"
            className="px-3 py-1.5 text-[13px] font-medium text-[#111110] bg-[#111110]/[0.06] rounded-md"
          >
            Dashboard
          </Link>

          <button
            type="button"
            onClick={() => {
              document
                .getElementById("tasks")
                ?.scrollIntoView({ behavior: "smooth", block: "start" });
            }}
            className="px-3 py-1.5 text-[13px] font-medium text-[#6f6e69] hover:text-[#111110] hover:bg-[#111110]/[0.04] rounded-md transition-colors"
          >
            Tasks
          </button>
        </div>

        <div className="flex-1" />

        <div className="flex items-center">
          {searchOpen ? (
            <div className="flex items-center gap-2 bg-white border border-[#e8e8e6] rounded-lg px-3 py-1.5 shadow-sm">
              <Search className="w-3.5 h-3.5 text-[#9b9a97] shrink-0" />

              <input
                autoFocus
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                onBlur={() => {
                  if (!search) setSearchOpen(false);
                }}
                placeholder="Search tasks..."
                className="w-28 sm:w-40 text-[13px] text-[#111110] placeholder:text-[#9b9a97] outline-none bg-transparent"
              />

              {search && (
                <button
                  type="button"
                  onClick={closeSearch}
                  aria-label="Clear search"
                  className="text-[#9b9a97] hover:text-[#111110] transition-colors"
                >
                  <X className="w-3 h-3" />
                </button>
              )}
            </div>
          ) : (
            <button
              type="button"
              onClick={openSearch}
              aria-label="Search tasks"
              className="p-2 text-[#6f6e69] hover:text-[#111110] hover:bg-[#111110]/[0.05] rounded-md transition-colors"
            >
              <Search className="w-4 h-4" />
            </button>
          )}
        </div>

        {user && (
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <div className="w-7 h-7 rounded-full bg-[#111110] flex items-center justify-center">
              <span className="text-[11px] font-semibold text-white leading-none">
                {user.name?.charAt(0).toUpperCase() || "U"}
              </span>
            </div>

            <span className="hidden md:block text-[13px] text-[#6f6e69]">
              {user.name}
            </span>

            <button
              type="button"
              onClick={logout}
              className="flex items-center gap-1.5 px-2 sm:px-3 py-1.5 text-[13px] font-medium text-[#6f6e69] hover:text-[#111110] hover:bg-[#111110]/[0.05] rounded-md transition-colors border border-[#e8e8e6]"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Logout</span>
            </button>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;

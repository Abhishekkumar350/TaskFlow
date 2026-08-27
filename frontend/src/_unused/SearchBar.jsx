import { useContext, useState } from "react";
import { Search, X } from "lucide-react";
import TaskContext from "../context/TaskContext";

function SearchBar() {
  const { search, setSearch } = useContext(TaskContext);
  const [searchOpen, setSearchOpen] = useState(false);

  const openSearch = () => setSearchOpen(true);

  const closeSearch = () => {
    setSearch("");
    setSearchOpen(false);
  };

  if (!searchOpen) {
    return (
      <button
        onClick={openSearch}
        className="p-2 text-[#6f6e69] hover:text-[#111110] hover:bg-[#111110]/[0.05] rounded-md transition-colors"
      >
        <Search className="w-4 h-4" />
      </button>
    );
  }

  return (
    <div className="flex items-center gap-2 bg-white border border-[#e8e8e6] rounded-lg px-3 py-1.5 shadow-sm">
      <Search className="w-3.5 h-3.5 text-[#9b9a97] shrink-0" />

      <input
        autoFocus
        type="text"
        placeholder="Search tasks..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        onBlur={() => {
          if (!search) setSearchOpen(false);
        }}
        className="w-44 bg-transparent outline-none text-[13px] text-[#111110] placeholder:text-[#9b9a97]"
      />

      {search && (
        <button
          onClick={closeSearch}
          className="text-[#9b9a97] hover:text-[#111110] transition-colors"
        >
          <X className="w-3 h-3" />
        </button>
      )}
    </div>
  );
}

export default SearchBar;

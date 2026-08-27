export default function Footer({ year = new Date().getFullYear() }) {
  return (
    <footer className="border-t border-[#e8e8e6] mt-16 py-8">
      <div className="max-w-5xl mx-auto px-6 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-5 h-5 bg-[#111110] rounded-[4px] flex items-center justify-center">
            <svg width="10" height="10" viewBox="0 0 12 12" fill="none">
              <path
                d="M2 3h8M2 6h5M2 9h7"
                stroke="white"
                strokeWidth="1.5"
                strokeLinecap="round"
              />
            </svg>
          </div>
          <span className="text-[13px] font-semibold text-[#111110]">Lyst</span>
        </div>
        <p className="text-[12px] text-[#9b9a97]">
          © {year} Lyst. All rights reserved.
        </p>
        <div className="flex items-center gap-4">
          <button className="text-[12px] text-[#9b9a97] hover:text-[#111110] transition-colors">
            Privacy
          </button>
          <button className="text-[12px] text-[#9b9a97] hover:text-[#111110] transition-colors">
            Terms
          </button>
        </div>
      </div>
    </footer>
  );
}

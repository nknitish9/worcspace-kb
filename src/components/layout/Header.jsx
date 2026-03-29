// src/components/layout/Header.jsx
import Icon from "../ui/Icon";

export default function Header() {
  return (
    <header className="h-14 bg-secondary flex items-center px-4 gap-3 shrink-0 z-10">
      {/* Logo */}
      <div className="flex items-center gap-2">
        <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-primary to-violet-600 flex items-center justify-center">
          <Icon name="logo" size={14} className="text-white" />
        </div>
        <span className="text-white font-bold text-[15px] tracking-tight">Worcspace</span>
      </div>

      {/* Workspace pill */}
      <button className="flex items-center gap-1.5 bg-white/10 hover:bg-white/15 border border-white/15 rounded-full px-2.5 py-1 text-indigo-200 text-[13px] font-medium transition-colors ml-1">
        Worcspace 1
        <Icon name="chevDown" size={13} />
      </button>

      {/* Search */}
      <div className="flex-1 max-w-md mx-auto relative">
        <Icon name="search" size={14} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-white/40" />
        <input
          readOnly
          placeholder="Search..."
          className="w-full bg-white/10 border border-white/15 rounded-lg py-[7px] pl-8 pr-12 text-white text-[13px] placeholder-white/40 outline-none"
        />
        <span className="absolute right-2.5 top-1/2 -translate-y-1/2 bg-white/10 text-white/40 text-[10px] px-1.5 py-0.5 rounded">
          ⌘K
        </span>
      </div>

      {/* Actions */}
      <div className="ml-auto flex items-center gap-2.5">
        <button className="w-8 h-8 flex items-center justify-center rounded-lg text-indigo-200 hover:bg-white/10 transition-colors">
          <Icon name="bell" size={18} />
        </button>
        <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center text-white text-xs font-bold cursor-pointer select-none">
          GK
        </div>
      </div>
    </header>
  );
}

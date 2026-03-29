// src/components/ui/SearchInput.jsx
import Icon from "./Icon";

/**
 * @param {{ value: string; onChange: (v: string) => void; placeholder?: string; className?: string }} props
 */
export default function SearchInput({ value, onChange, placeholder = "Search...", className = "" }) {
  return (
    <div
      className={`flex items-center gap-2 border border-gray-200 rounded-lg px-3 py-[7px] bg-white focus-within:ring-2 focus-within:ring-primary focus-within:border-primary transition-all ${className}`}
    >
      <Icon name="search" size={14} className="text-gray-400 shrink-0" />
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="border-none outline-none text-[13px] text-gray-700 placeholder-gray-400 bg-transparent w-40"
      />
    </div>
  );
}

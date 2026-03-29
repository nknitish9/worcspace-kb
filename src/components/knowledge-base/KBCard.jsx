// src/components/knowledge-base/KBCard.jsx
import { useState, useEffect, useRef } from "react";
import Icon from "../ui/Icon";

/**
 * @param {{ title: string; description: string; createdOn: string; onDelete?: () => void; onEdit?: () => void; onClick?: () => void }} props
 */
export default function KBCard({ title, description, createdOn, onDelete, onEdit, onClick }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);

  // Close menu when clicking outside
  useEffect(() => {
    if (!menuOpen) return;
    const handler = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [menuOpen]);

  return (
    <div
      className="bg-white border border-gray-200 rounded-xl p-[18px] flex flex-col min-h-[220px] cursor-pointer transition-all duration-200 hover:shadow-md hover:border-indigo-200 group"
      onClick={onClick}
    >
      {/* Card Header */}
      <div className="flex justify-between items-start">
        <span className="text-[14.5px] font-semibold text-gray-900">{title}</span>
        <div className="relative" ref={menuRef}>
          <button
            className="p-1 rounded text-gray-300 hover:text-gray-500 hover:bg-gray-100 transition-colors"
            onClick={(e) => {
              e.stopPropagation();
              setMenuOpen((v) => !v);
            }}
            aria-label="Card options"
          >
            <Icon name="dots" size={16} />
          </button>

          {/* Dropdown Menu */}
          {menuOpen && (
            <div className="absolute right-0 top-8 w-32 bg-white border border-gray-200 rounded-lg shadow-lg py-1 z-20 animate-fade-in">
              <button
                className="w-full flex items-center gap-2 px-3 py-2 text-[13px] text-gray-700 hover:bg-gray-50 transition-colors"
                onClick={(e) => {
                  e.stopPropagation();
                  setMenuOpen(false);
                  onEdit?.();
                }}
              >
                <Icon name="edit" size={14} />
                Edit
              </button>
              <button
                className="w-full flex items-center gap-2 px-3 py-2 text-[13px] text-red-600 hover:bg-red-50 transition-colors"
                onClick={(e) => {
                  e.stopPropagation();
                  setMenuOpen(false);
                  onDelete?.();
                }}
              >
                <Icon name="trash" size={14} />
                Delete
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Description */}
      <p className="mt-2 text-[12.5px] text-gray-500 leading-relaxed flex-1 line-clamp-3">
        {description}
      </p>

      {/* Footer */}
      <div className="mt-4 pt-3 border-t border-gray-100 text-[11.5px] text-gray-400">
        Created On: {createdOn}
      </div>
    </div>
  );
}

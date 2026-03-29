// src/components/knowledge-base/KBDetailModal.jsx
import { useEffect } from "react";
import Icon from "../ui/Icon";

/**
 * Centered dialog that shows the full details of a Knowledge Base card.
 * @param {{ isOpen: boolean; onClose: () => void; item: { title: string; description: string; createdOn: string } | null }} props
 */
export default function KBDetailModal({ isOpen, onClose, item }) {
  // Close on Escape
  useEffect(() => {
    if (!isOpen) return;
    const handler = (e) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [isOpen, onClose]);

  if (!isOpen || !item) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-gray-900/40 animate-fade-in"
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
      aria-modal="true"
      role="dialog"
      aria-label={item.title}
    >
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-lg mx-4 p-7 animate-fade-in flex flex-col max-h-[80vh]">
        {/* Header */}
        <div className="flex justify-between items-start mb-4">
          <h2 className="text-lg font-bold text-gray-900">{item.title}</h2>
          <button
            onClick={onClose}
            className="p-1 rounded-md text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition-colors"
            aria-label="Close"
          >
            <Icon name="close" size={18} />
          </button>
        </div>

        {/* Description */}
        <div className="mb-6 overflow-y-auto flex-1">
          <label className="block text-[12.5px] font-semibold text-gray-500 mb-1.5 uppercase tracking-wide">
            Description
          </label>
          <p className="text-[14px] text-gray-700 leading-relaxed whitespace-pre-wrap">
            {item.description}
          </p>
        </div>

        {/* Footer */}
        <div className="pt-4 border-t border-gray-100 text-[12.5px] text-gray-400">
          Created On: {item.createdOn}
        </div>
      </div>
    </div>
  );
}

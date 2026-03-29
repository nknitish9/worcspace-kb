// src/components/ui/Modal.jsx
import { useEffect } from "react";
import Icon from "./Icon";

/**
 * Right-side drawer modal.
 * @param {{ isOpen: boolean; onClose: () => void; title: string; subtitle?: string; children: React.ReactNode }} props
 */
export default function Modal({ isOpen, onClose, title, subtitle, children }) {
  // Close on Escape
  useEffect(() => {
    if (!isOpen) return;
    const handler = (e) => { if (e.key === "Escape") onClose(); };
    document.addEventListener("keydown", handler);
    return () => document.removeEventListener("keydown", handler);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-stretch justify-end bg-gray-900/35 animate-fade-in"
      onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}
      aria-modal="true"
      role="dialog"
      aria-label={title}
    >
      <div className="w-[460px] bg-white flex flex-col p-7 overflow-y-auto animate-slide-in shadow-2xl">
        {/* Header */}
        <div className="flex justify-between items-start mb-1">
          <div>
            <h2 className="text-base font-bold text-gray-900">{title}</h2>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-md text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition-colors"
            aria-label="Close"
          >
            <Icon name="close" size={18} />
          </button>
        </div>
        {subtitle && (
          <p className="text-[12.5px] text-gray-500 mb-6">{subtitle}</p>
        )}

        {/* Body */}
        <div className="flex flex-col flex-1">{children}</div>
      </div>
    </div>
  );
}

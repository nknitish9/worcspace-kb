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
      <div className="w-[460px] bg-white flex flex-col overflow-y-auto animate-slide-in shadow-2xl rounded-l-md">
        {/* Header */}
        <div className="border-b border-gray-200 shrink-0">
          <div className="px-7 pt-7 pb-4">
            <div className="flex justify-between items-start mb-1">
              <h2 className="text-base font-bold text-gray-900">{title}</h2>
              <button
                onClick={onClose}
                className="p-1 -mr-2 -mt-1 rounded-md text-gray-400 hover:text-gray-700 hover:bg-gray-100 transition-colors"
                aria-label="Close"
              >
                <Icon name="close" size={18} />
              </button>
            </div>
            {subtitle && (
              <p className="text-[12.5px] text-gray-500 pt-0.5">{subtitle}</p>
            )}
          </div>
        </div>

        {/* Body */}
        <div className="flex flex-col flex-1 p-7 pt-6">{children}</div>
      </div>
    </div>
  );
}

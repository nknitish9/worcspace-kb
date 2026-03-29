// src/components/layout/Sidebar.jsx
import Icon from "../ui/Icon";
import { NAV_GROUPS } from "../../constants/navigation";

// Map nav item IDs → icon names
const ICON_MAP = {
  "agents": "agents",
  "ai-models": "models",
  "library": "library",
  "published": "published",
  "machines": "machines",
  "queues": "queues",
  "triggers": "triggers",
  "jobs": "jobs",
  "executions": "executions",
  "vault": "vault",
  "knowledge-base": "kb",
  "key-store": "keystore",
  "tenant": "tenant",
  "integrations": "integrations",
};

/**
 * @param {{ activeId: string }} props
 */
export default function Sidebar({ activeId }) {
  return (
    <aside className="w-[270px] bg-white border-r border-gray-200 flex flex-col overflow-y-auto shrink-0 py-3">
      {NAV_GROUPS.map((group) => (
        <div key={group.label} className="mb-2">
          <p className="text-[11px] font-semibold tracking-wider uppercase text-gray-400 px-4 py-2">
            {group.label}
          </p>
          {group.items.map((item) => {
            const isActive = item.id === activeId;
            return (
              <div key={item.id} className="px-6">
                <div
                  className={`relative flex items-center gap-3.5 px-3.5 py-[10px] text-[14px] cursor-pointer transition-colors select-none rounded-[10px]
                    ${isActive
                      ? "bg-[#F3F0FF] text-primary font-semibold"
                      : "text-gray-500 hover:bg-gray-50 hover:text-gray-800 font-medium"
                    }`}
                >
                  {isActive && (
                    <div className="absolute left-0 top-1/2 -translate-y-1/2 h-[55%] w-[4px] bg-secondary rounded-r-md" />
                  )}
                  <Icon name={ICON_MAP[item.id] ?? "file"} size={18} />
                  {item.label}
                </div>
              </div>
            );
          })}
        </div>
      ))}
    </aside>
  );
}

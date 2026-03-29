// src/components/layout/Sidebar.jsx
import Icon from "../ui/Icon";
import { NAV_GROUPS } from "../../constants/navigation";

// Map nav item IDs → icon names
const ICON_MAP = {
  "agents":        "agents",
  "ai-models":     "models",
  "library":       "library",
  "published":     "published",
  "machines":      "machines",
  "queues":        "queues",
  "triggers":      "triggers",
  "jobs":          "jobs",
  "executions":    "executions",
  "vault":         "vault",
  "knowledge-base":"kb",
  "key-store":     "keystore",
  "tenant":        "tenant",
  "integrations":  "integrations",
};

/**
 * @param {{ activeId: string }} props
 */
export default function Sidebar({ activeId }) {
  return (
    <aside className="w-60 bg-white border-r border-gray-200 flex flex-col overflow-y-auto shrink-0 py-4">
      {NAV_GROUPS.map((group) => (
        <div key={group.label} className="mb-1">
          <p className="text-[10px] font-semibold tracking-widest uppercase text-gray-400 px-4 py-2">
            {group.label}
          </p>
          {group.items.map((item) => {
            const isActive = item.id === activeId;
            return (
              <div
                key={item.id}
                className={`flex items-center gap-2.5 px-4 py-2 text-[13.5px] font-medium cursor-pointer transition-all border-l-[3px] select-none
                  ${
                    isActive
                      ? "bg-primary-light text-primary border-primary font-semibold"
                      : "text-gray-500 border-transparent hover:bg-primary-light hover:text-primary"
                  }`}
              >
                <Icon name={ICON_MAP[item.id] ?? "file"} size={15} />
                {item.label}
              </div>
            );
          })}
        </div>
      ))}
    </aside>
  );
}

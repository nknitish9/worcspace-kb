// src/components/knowledge-base/KBGrid.jsx
import KBCard from "./KBCard";
import Icon from "../ui/Icon";

/**
 * @param {{ items: Array; onDelete: (id: number) => void; onCardClick: (item: object) => void; onEdit: (item: object) => void }} props
 */
export default function KBGrid({ items, onDelete, onCardClick, onEdit }) {
  if (items.length === 0) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center text-gray-300 gap-4">
        <Icon name="file" size={56} className="opacity-30" />
        <p className="text-sm font-medium text-gray-400">No Knowledge Bases Found</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-3 gap-3 border rounded-lg p-3">
      {items.map((item) => (
        <KBCard
          key={item.id}
          title={item.title}
          description={item.description}
          createdOn={item.createdOn}
          onDelete={() => onDelete(item.id)}
          onEdit={() => onEdit(item)}
          onClick={() => onCardClick(item)}
        />
      ))}
    </div>
  );
}

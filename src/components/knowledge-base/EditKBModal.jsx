// src/components/knowledge-base/EditKBModal.jsx
import { useState, useEffect } from "react";
import Modal from "../ui/Modal";
import Button from "../ui/Button";

/**
 * Right-drawer modal for editing an existing Knowledge Base item.
 * @param {{ isOpen: boolean; onClose: () => void; onSave: (data: { id: number; description: string }) => void; item: object | null }} props
 */
export default function EditKBModal({ isOpen, onClose, onSave, item }) {
  const [description, setDescription] = useState("");

  // Sync form when item changes
  useEffect(() => {
    if (item) setDescription(item.description);
  }, [item]);

  const handleSave = () => {
    onSave({ id: item.id, description: description.trim() || "No description provided." });
    onClose();
  };

  const handleClose = () => {
    onClose();
  };

  if (!item) return null;

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title="Edit Knowledge Base"
      subtitle="Update the description for this knowledge base."
    >
      {/* Name (read-only) */}
      <div className="mb-5">
        <label className="block text-[12.5px] font-semibold text-gray-800 mb-1.5">
          Name (Cannot be edited)
        </label>
        <input
          readOnly
          value={item.title}
          className="w-full border border-gray-200 rounded-lg px-3 py-2 text-[13.5px] text-gray-400 bg-gray-50 outline-none cursor-not-allowed"
        />
      </div>

      {/* Description */}
      <div className="mb-5">
        <label className="block text-[12.5px] font-semibold text-gray-800 mb-1.5">
          Description
        </label>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Description"
          rows={3}
          className="w-full border border-gray-200 rounded-lg px-3 py-2 text-[13.5px] text-gray-800 placeholder-gray-400 outline-none resize-y focus:border-primary focus:ring-2 focus:ring-primary/10 transition-all"
        />
      </div>

      {/* Footer */}
      <div className="mt-auto pt-6 flex justify-end">
        <Button variant="primary" onClick={handleSave} className="px-7 py-2 text-[14px]">
          Save
        </Button>
      </div>
    </Modal>
  );
}

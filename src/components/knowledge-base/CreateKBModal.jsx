// src/components/knowledge-base/CreateKBModal.jsx
import { useState } from "react";
import Modal from "../ui/Modal";
import Button from "../ui/Button";
import { VECTOR_STORES, EMBEDDING_MODELS } from "../../constants/navigation";

const INITIAL_FORM = {
  name: "",
  description: "",
  vectorStore: "Qdrant",
  embeddingModel: "text-embedding-ada-002",
};

/**
 * @param {{ isOpen: boolean; onClose: () => void; onCreate: (data: object) => void }} props
 */
export default function CreateKBModal({ isOpen, onClose, onCreate }) {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const validate = () => {
    const newErrors = {};
    if (!form.name.trim()) newErrors.name = "Name is required";
    return newErrors;
  };

  const handleSubmit = () => {
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    onCreate({ title: form.name.trim(), description: form.description.trim() || "No description provided." });
    setForm(INITIAL_FORM);
    setErrors({});
    onClose();
  };

  const handleClose = () => {
    setForm(INITIAL_FORM);
    setErrors({});
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title="Create New Knowledge Base"
      subtitle="Best for quick answers from documents, websites and text files."
    >
      {/* Name */}
      <div className="mb-5">
        <label className="block text-[12.5px] font-semibold text-gray-800 mb-1.5">
          Name (Cannot be edited later)
          <span className="text-primary ml-0.5">*</span>
        </label>
        <input
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="Name"
          autoFocus
          className={`w-full border rounded-lg px-3 py-2 text-[13.5px] text-gray-800 placeholder-gray-400 outline-none transition-all
            ${errors.name
              ? "border-red-400 focus:ring-2 focus:ring-red-200"
              : "border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/10"
            }`}
        />
        {errors.name && (
          <p className="mt-1 text-[11px] text-red-500">{errors.name}</p>
        )}
      </div>

      {/* Description */}
      <div className="mb-5">
        <label className="block text-[12.5px] font-semibold text-gray-800 mb-1.5">
          Description
        </label>
        <textarea
          name="description"
          value={form.description}
          onChange={handleChange}
          placeholder="Description"
          rows={3}
          className="w-full border border-gray-200 rounded-lg px-3 py-2 text-[13.5px] text-gray-800 placeholder-gray-400 outline-none resize-y focus:border-primary focus:ring-2 focus:ring-primary/10 transition-all"
        />
      </div>

      {/* Vector Store */}
      <div className="mb-5">
        <label className="block text-[12.5px] font-semibold text-gray-800 mb-1.5">
          Vector Store<span className="text-primary ml-0.5">*</span>
        </label>
        <div className="relative">
          <select
            name="vectorStore"
            value={form.vectorStore}
            onChange={handleChange}
            className="w-full border border-gray-200 rounded-lg px-3 py-2 text-[13.5px] text-gray-800 outline-none appearance-none cursor-pointer focus:border-primary focus:ring-2 focus:ring-primary/10 transition-all pr-8 bg-white"
          >
            {VECTOR_STORES.map((vs) => (
              <option key={vs} value={vs}>{vs}</option>
            ))}
          </select>
          <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 border-4 border-transparent border-t-gray-400 mt-1" />
        </div>
      </div>

      {/* LLM Embedding Model */}
      <div className="mb-5">
        <label className="block text-[12.5px] font-semibold text-gray-800 mb-1.5">
          LLM Embedding Model<span className="text-primary ml-0.5">*</span>
        </label>
        <div className="relative">
          <select
            name="embeddingModel"
            value={form.embeddingModel}
            onChange={handleChange}
            className="w-full border border-gray-200 rounded-lg px-3 py-2 text-[13.5px] text-gray-800 outline-none appearance-none cursor-pointer focus:border-primary focus:ring-2 focus:ring-primary/10 transition-all pr-8 bg-white"
          >
            {EMBEDDING_MODELS.map((m) => (
              <option key={m} value={m}>{m}</option>
            ))}
          </select>
          <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 border-4 border-transparent border-t-gray-400 mt-1" />
        </div>
      </div>

      {/* Footer */}
      <div className="mt-auto pt-6 flex justify-end">
        <Button variant="primary" onClick={handleSubmit} className="px-7 py-2 text-[14px]">
          Create
        </Button>
      </div>
    </Modal>
  );
}

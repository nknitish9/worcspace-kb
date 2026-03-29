// src/hooks/useKnowledgeBase.js
import { useState } from "react";
import { MOCK_KB_ITEMS } from "../constants/mockData";

export function useKnowledgeBase() {
  const [items, setItems] = useState(MOCK_KB_ITEMS);
  const [searchQuery, setSearchQuery] = useState("");

  const filteredItems = items.filter((item) =>
    item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const addItem = (newItem) => {
    setItems((prev) => [
      ...prev,
      {
        id: Date.now(),
        ...newItem,
        createdOn: new Date().toLocaleDateString("en-GB"),
      },
    ]);
  };

  const deleteItem = (id) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  const updateItem = ({ id, description }) => {
    setItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, description } : item))
    );
  };

  return { items: filteredItems, totalCount: items.length, searchQuery, setSearchQuery, addItem, deleteItem, updateItem };
}

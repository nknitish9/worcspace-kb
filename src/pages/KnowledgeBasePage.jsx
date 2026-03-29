// src/pages/KnowledgeBasePage.jsx
import { useState } from "react";
import KBGrid from "../components/knowledge-base/KBGrid";
import CreateKBModal from "../components/knowledge-base/CreateKBModal";
import KBDetailModal from "../components/knowledge-base/KBDetailModal";
import EditKBModal from "../components/knowledge-base/EditKBModal";
import SearchInput from "../components/ui/SearchInput";
import Button from "../components/ui/Button";
import Pagination from "../components/ui/Pagination";
import Icon from "../components/ui/Icon";
import { useKnowledgeBase } from "../hooks/useKnowledgeBase";
import { useModal } from "../hooks/useModal";

const ROWS_PER_PAGE_DEFAULT = 10;

export default function KnowledgeBasePage() {
  const { items, totalCount, searchQuery, setSearchQuery, addItem, deleteItem, updateItem } =
    useKnowledgeBase();
  const modal = useModal();
  const [selectedItem, setSelectedItem] = useState(null);
  const [editingItem, setEditingItem] = useState(null);

  const [rowsPerPage, setRowsPerPage] = useState(ROWS_PER_PAGE_DEFAULT);
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.max(1, Math.ceil(items.length / rowsPerPage));
  const paginatedItems = items.slice(
    (currentPage - 1) * rowsPerPage,
    currentPage * rowsPerPage
  );

  const handleRowsChange = (n) => {
    setRowsPerPage(n);
    setCurrentPage(1);
  };

  return (
    <>
      {/* ── Page wrapper ── */}
      <div className="flex flex-col flex-1 overflow-hidden">

        {/* ── Content Header ── */}
        <div className="flex items-center justify-between px-7 py-5 shrink-0">
          <h1 className="text-xl font-bold text-gray-900">Knowledge Base</h1>
          <div className="flex items-center gap-2.5">
            <SearchInput
              value={searchQuery}
              onChange={(v) => { setSearchQuery(v); setCurrentPage(1); }}
              placeholder="Search..."
            />
            <Button variant="primary" onClick={modal.open}>
              <Icon name="plus" size={15} className="text-white" />
              Create New
            </Button>
          </div>
        </div>

        {/* ── Cards Area ── */}
        <div className="flex-1 overflow-y-auto px-7 pb-4">
          <KBGrid
            items={paginatedItems}
            onDelete={deleteItem}
            onCardClick={setSelectedItem}
            onEdit={setEditingItem}
          />
        </div>

        {/* ── Pagination ── */}
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          rowsPerPage={rowsPerPage}
          onRowsChange={handleRowsChange}
          onPageChange={setCurrentPage}
          totalRows={totalCount}
        />
      </div>

      {/* ── Create Modal ── */}
      <CreateKBModal
        isOpen={modal.isOpen}
        onClose={modal.close}
        onCreate={addItem}
      />

      {/* ── Detail Dialog ── */}
      <KBDetailModal
        isOpen={!!selectedItem}
        onClose={() => setSelectedItem(null)}
        item={selectedItem}
      />

      {/* ── Edit Modal ── */}
      <EditKBModal
        isOpen={!!editingItem}
        onClose={() => setEditingItem(null)}
        onSave={updateItem}
        item={editingItem}
      />
    </>
  );
}

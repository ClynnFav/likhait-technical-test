import React, { useState, useEffect, useCallback } from "react";
import Sidebar from "./components/Sidebar";
import HistoryPage from "./pages/HistoryPage";
import { AddCategoryForm } from "./components/AddCategoryForm";
import { Modal } from "./vibes";
import { COLORS } from "./constants/colors";
import { Category } from "./types";
import { fetchCategories } from "./services/api";

function App() {
  const [currentPage, setCurrentPage] = useState("history");
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [categories, setCategories] = useState<Category[]>([]);
  const [showAddCategoryModal, setShowAddCategoryModal] = useState(false);

  const loadCategories = useCallback(async () => {
    try {
      const data = await fetchCategories();
      setCategories(data);
    } catch (error) {
      console.error("Failed to fetch categories:", error);
    }
  }, []);

  useEffect(() => {
    loadCategories();
  }, [loadCategories]);

  const handleAddCategorySuccess = () => {
    setShowAddCategoryModal(false);
    loadCategories();
  };

  const appStyle: React.CSSProperties = {
    display: "flex",
    minHeight: "100vh",
    background: COLORS.secondary.s01,
  };

  const mainStyle: React.CSSProperties = {
    flex: 1,
    marginLeft: isSidebarCollapsed ? "80px" : "360px",
    transition: "margin-left 0.3s ease",
  };

  const handleToggleSidebar = () => {
    setIsSidebarCollapsed(!isSidebarCollapsed);
  };

  return (
    <div style={appStyle}>
      <Sidebar
        currentPage={currentPage}
        onNavigate={setCurrentPage}
        isCollapsed={isSidebarCollapsed}
        onToggleCollapse={handleToggleSidebar}
        onAddCategory={() => setShowAddCategoryModal(true)}
      />
      <main style={mainStyle}>
        {currentPage === "history" && <HistoryPage categories={categories} />}
      </main>

      <Modal
        isOpen={showAddCategoryModal}
        onClose={() => setShowAddCategoryModal(false)}
        title="Add New Category"
      >
        <AddCategoryForm
          onSuccess={handleAddCategorySuccess}
          onCancel={() => setShowAddCategoryModal(false)}
        />
      </Modal>
    </div>
  );
}

export default App;

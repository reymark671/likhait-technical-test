import React, { useEffect, useState } from "react";
import { Modal, Button } from "../vibes";
import { COLORS } from "../constants/colors";
import { fetchCategories, createCategory } from "../services/api";
import { Category } from "../types";

const CategoryPage: React.FC = () => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [newCategory, setNewCategory] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);

  const loadCategories = async () => {
    try {
      const data = await fetchCategories();
      setCategories(data);
    } catch (err) {
      console.error("Failed to load categories", err);
    }
  };

  useEffect(() => {
    loadCategories();
  }, []);

  const handleAddCategory = async () => {
    if (!newCategory.trim()) return;

    try {
      await createCategory(newCategory);
      setNewCategory("");
      setIsModalOpen(false);
      loadCategories();
    } catch (err) {
      console.error("Failed to create category", err);
    }
  };

  const pageStyle: React.CSSProperties = {
    padding: "48px 64px",
    minHeight: "100vh",
    background: COLORS.secondary.s01,
  };

  const headerStyle: React.CSSProperties = {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
  };

  const titleStyle: React.CSSProperties = {
    fontSize: "40px",
    fontWeight: 700,
    color: COLORS.secondary.s10,
    margin: 0,
  };

  const tableStyle: React.CSSProperties = {
    marginTop: "32px",
    borderRadius: "12px",
    overflow: "hidden",
    border: `1px solid ${COLORS.secondary.s04}`,
    background: "white",
  };

  const tableHeaderStyle: React.CSSProperties = {
    display: "grid",
    gridTemplateColumns: "1fr",
    padding: "16px 24px",
    fontWeight: 600,
    background: COLORS.secondary.s02,
    borderBottom: `1px solid ${COLORS.secondary.s04}`,
  };

  const rowStyle: React.CSSProperties = {
    display: "grid",
    gridTemplateColumns: "1fr",
    padding: "16px 24px",
    borderBottom: `1px solid ${COLORS.secondary.s04}`,
  };

  return (
    <div style={pageStyle}>
      <div style={headerStyle}>
        <h1 style={titleStyle}>Categories</h1>

        <Button variant="primary" onClick={() => setIsModalOpen(true)}>
          Add Category
        </Button>
      </div>

      <div style={tableStyle}>
        <div style={tableHeaderStyle}>Category Name</div>

        {categories.map((cat) => (
          <div key={cat.id} style={rowStyle}>
            {cat.name}
          </div>
        ))}
      </div>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Add Category"
      >
        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <input
            value={newCategory}
            onChange={(e) => setNewCategory(e.target.value)}
            placeholder="Category name"
            style={{
              padding: "12px",
              borderRadius: "8px",
              border: `1px solid ${COLORS.secondary.s04}`,
            }}
          />

          <Button variant="primary" onClick={handleAddCategory}>
            Save Category
          </Button>
        </div>
      </Modal>
    </div>
  );
};

export default CategoryPage;
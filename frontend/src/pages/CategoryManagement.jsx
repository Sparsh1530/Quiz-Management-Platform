import { useEffect, useState } from "react";
import api from "../services/api";

function CategoryManagement() {
  const [categories, setCategories] = useState([]);

  const [formData, setFormData] = useState({
    name: "",
    description: "",
  });

  const [editingId, setEditingId] = useState(null);
  const [message, setMessage] = useState("");

  const fetchCategories = async () => {
    try {
      const response = await api.get("/categories");
      setCategories(response.data);
    } catch (error) {
      console.error("Failed to load categories:", error);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await api.post("/categories", formData);

      setFormData({
        name: "",
        description: "",
      });

      setMessage("Category created successfully.");

      fetchCategories();
    } catch (error) {
      console.error("Failed to create category:", error);

      setMessage(
        error.response?.data || "Failed to create category."
      );
    }
  };

  const handleEdit = (category) => {
    setEditingId(category.id);

    setFormData({
      name: category.name,
      description: category.description || "",
    });

    setMessage("");
  };

  const handleUpdate = async (e) => {
    e.preventDefault();

    try {
      await api.put(`/categories/${editingId}`, formData);

      setEditingId(null);

      setFormData({
        name: "",
        description: "",
      });

      setMessage("Category updated successfully.");

      fetchCategories();
    } catch (error) {
      console.error("Failed to update category:", error);

      setMessage(
        error.response?.data || "Failed to update category."
      );
    }
  };

  const handleCancelEdit = () => {
    setEditingId(null);

    setFormData({
      name: "",
      description: "",
    });

    setMessage("");
  };

  const handleDelete = async (id) => {
    try {
      await api.delete(`/categories/${id}`);

      setMessage("Category deleted successfully.");

      fetchCategories();
    } catch (error) {
      console.error("Failed to delete category:", error);

      setMessage(
        error.response?.data || "Failed to delete category."
      );
    }
  };

  const handleStatusChange = async (id, active) => {
    try {
      await api.patch(
        `/categories/${id}/status?active=${!active}`
      );

      setMessage(
        `Category ${active ? "deactivated" : "activated"} successfully.`
      );

      fetchCategories();
    } catch (error) {
      console.error("Failed to update category status:", error);

      setMessage(
        error.response?.data ||
          "Failed to update category status."
      );
    }
  };

  return (
    <div>
      <h1>Category Management</h1>

      <form onSubmit={editingId ? handleUpdate : handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Category name"
          value={formData.name}
          onChange={handleChange}
          required
        />

        <input
          type="text"
          name="description"
          placeholder="Description"
          value={formData.description}
          onChange={handleChange}
        />

        <button type="submit">
          {editingId ? "Update Category" : "Add Category"}
        </button>

        {editingId && (
          <button
            type="button"
            onClick={handleCancelEdit}
          >
            Cancel
          </button>
        )}
      </form>

      {message && <p>{message}</p>}

      <h2>Categories</h2>

      {categories.length === 0 ? (
        <p>No categories available.</p>
      ) : (
        categories.map((category) => (
          <div key={category.id}>
            <h3>{category.name}</h3>

            <p>{category.description}</p>

            <p>
              Status:{" "}
              {category.active ? "Active" : "Inactive"}
            </p>

            <button
              onClick={() => handleEdit(category)}
            >
              Edit
            </button>

            <button
              onClick={() =>
                handleStatusChange(
                  category.id,
                  category.active
                )
              }
            >
              {category.active
                ? "Deactivate"
                : "Activate"}
            </button>

            <button
              onClick={() => handleDelete(category.id)}
            >
              Delete
            </button>
          </div>
        ))
      )}
    </div>
  );
}

export default CategoryManagement;
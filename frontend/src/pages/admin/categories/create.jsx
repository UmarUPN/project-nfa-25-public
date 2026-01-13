import { useState } from "react";
import { createCategory } from "../../../_service/categories";
import { useNavigate } from "react-router-dom";

export default function CategoryCreate() {
  const [formData, setFormData] = useState({
    name: "",
    description: "",
  });
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = async (e) => {
        e.preventDefault();
  
        try {
            const payload = new FormData();
            for (const key in formData) {
                payload.append(key, formData[key]);
            }
            
            await createCategory(payload);
            navigate("/admin/categories");
        } catch (error) {
            console.log(error);
            alert("Error creating genre");
        }
    };

  return (
    <section className="p-6">
      <h1 className="mb-6 text-2xl font-bold text-gray-800">Create New Category</h1>
      <form onSubmit={handleSubmit}>
        <div className="mb-4">
          <label className="block mb-2 text-sm font-medium text-gray-900">
            Category Name
          </label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder=" Category Name "
            className="w-full p-2 border rounded-lg"
            required
          />
        </div>
        <div className="mb-4">
          <label className="block mb-2 text-sm font-medium text-gray-900">
            Description
          </label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            rows="5"
            placeholder="Category Description"
            className="w-full p-2 border rounded-lg"
            required
          />
        </div>
        <button
          type="submit"
          className="px-4 py-2 text-white bg-green-600 rounded-lg hover:bg-green-700"
        >
          Create Category
        </button>
      </form>
    </section>
  );
}

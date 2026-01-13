import { useState, useEffect } from "react";
import { getCategories } from "../../../_service/categories";
import { createItem } from "../../../_service/items";
import { useNavigate } from "react-router-dom";

export default function CreateItem() {
  const navigate = useNavigate();
  const [categories, setCategories] = useState([]);
  const [fileName, setFileName] = useState("Tidak ada file yang dipilih");

  const [formData, setFormData] = useState({
    category_id: "",
    item_name: "",
    description: "",
    rental_price: "",
    stock: "",
    condition_status: "",
    image: null,
  });

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    const data = await getCategories();
    setCategories(data);
  };

  const handleChange = (e) => {
    const { name, value, files } = e.target;

    if (name === "image") {
      setFormData({
        ...formData,
        image: files[0],
      });
      setFileName(files[0]?.name || "Tidak ada file yang dipilih");
    } else {
      setFormData({
        ...formData,
        [name]: value,
      });
    }
  };

  const handleSubmit = async (e) => {
  e.preventDefault();

  const payload = new FormData();

  Object.keys(formData).forEach((key) => {
    if (key !== "image") {
      payload.append(key, formData[key]);
    }
  });

  if (formData.image) {
    payload.append("image", formData.image);
  }

  try {
    await createItem(payload);
    navigate("/admin/items");
  } catch (error) {
    console.log(error);
    alert("Gagal membuat item.");
  }
};


  const handleReset = () => {
    setFormData({
      category_id: "",
      item_name: "",
      description: "",
      rental_price: "",
      stock: "",
      condition_status: "",
      image: null,
    });
    setFileName("Tidak ada file yang dipilih");
  };

  return (
    <section className="p-8">
      <h1 className="mb-6 text-2xl font-bold text-gray-800">Create New Item</h1>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div>
            <label className="block mb-1 text-sm font-medium">Category</label>
            <select
              name="category_id"
              className="w-full p-2 border rounded-lg"
              value={formData.category_id}
              onChange={handleChange}
              required
            >
              <option value="">Select Category</option>
              {categories?.map((cat) => (
                <option key={cat.category_id} value={cat.category_id}>
                  {cat.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block mb-1 text-sm font-medium">Item Name</label>
            <input
              type="text"
              name="item_name"
              className="w-full p-2 border rounded-lg"
              value={formData.item_name}
              onChange={handleChange}
              required
            />
          </div>
        </div>
        <div>
          <label className="block mb-1 text-sm font-medium">Description</label>
          <textarea
            name="description"
            rows="4"
            className="w-full p-2 border rounded-lg"
            value={formData.description}
            onChange={handleChange}
            required
          ></textarea>
        </div>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div>
            <label className="block mb-1 text-sm font-medium">Price</label>
            <input
              type="number"
              name="rental_price"
              className="w-full p-2 border rounded-lg"
              value={formData.rental_price}
              onChange={handleChange}
              required
            />
          </div>

          <div>
            <label className="block mb-1 text-sm font-medium">Stock</label>
            <input
              type="number"
              name="stock"
              className="w-full p-2 border rounded-lg"
              value={formData.stock}
              onChange={handleChange}
              required
            />
          </div>
        </div>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div>
            <label className="block mb-1 text-sm font-medium">Status</label>
            <input
              type="text"
              name="condition_status"
              placeholder="baru / baik / rusak"
              className="w-full p-2 border rounded-lg"
              value={formData.condition_status}
              onChange={handleChange}
              required
            />
          </div>
          <div>
            <label className="block mb-1 text-sm font-medium">Image</label>
            <div className="flex items-center gap-2">
              <label className="px-4 py-2 text-white bg-green-700 rounded cursor-pointer hover:bg-green-800">
                Pilih File
                <input
                  type="file"
                  name="image"
                  accept="image/*"
                  onChange={handleChange}
                  className="hidden"
                />
              </label>
              <span className="text-gray-600">{fileName}</span>
            </div>
          </div>
        </div>
        <div className="flex gap-4">
          <button
            type="submit"
            className="px-6 py-2 text-white bg-green-700 rounded-lg hover:bg-green-800"
          >
            Create Item
          </button>

          <button
            type="button"
            onClick={handleReset}
            className="px-6 py-2 text-gray-700 bg-white border rounded-lg hover:bg-gray-100"
          >
            Reset
          </button>
        </div>
      </form>
    </section>
  );
}

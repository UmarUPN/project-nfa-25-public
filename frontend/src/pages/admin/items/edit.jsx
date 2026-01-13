import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getCategories } from "../../../_service/categories";
import { showItem, updateItem } from "../../../_service/items";

export default function ItemEdit() {
  const { id } = useParams();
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
    fetchItemDetail();
  }, []);

  const fetchCategories = async () => {
    const data = await getCategories();
    setCategories(data);
  };

  const fetchItemDetail = async () => {
    try {
      const item = await showItem(id);

      setFormData({
        category_id: item.category_id || "",
        item_name: item.item_name || "",
        description: item.description || "",
        rental_price: item.rental_price || "",
        stock: item.stock || "",
        condition_status: item.condition_status || "",
        image: null,
      });

      setFileName(item.image ? item.image.split("/").pop() : "Tidak ada file yang dipilih");

    } catch (err) {
      console.log(err);
      alert("Item tidak ditemukan");
      navigate("/admin/items");
    }
  };

  const handleChange = (e) => {
    const { name, value, files } = e.target;

    if (name === "image") {
      setFormData({ ...formData, image: files[0] });
      setFileName(files[0]?.name || "Tidak ada file yang dipilih");
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const payload = new FormData();
      for (const key in formData) {
        if (key === "image" && formData[key] === null) continue;
        payload.append(key, formData[key]);
      }

      await updateItem(id, payload);
      alert("Item berhasil diperbarui!");
      navigate("/admin/items");
    } catch (error) {
      console.log("DETAIL ERROR:", error.response?.data);
    }
  };

  return (
    <section className="p-8">
      <h1 className="mb-6 text-2xl font-bold text-gray-800">Update Item</h1>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div>
            <label className="block mb-1 text-sm font-medium">Category</label>
            <select
              name="category_id"
              value={formData.category_id}
              onChange={handleChange}
              className="w-full p-2 border rounded-lg"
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
              value={formData.item_name}
              onChange={handleChange}
              className="w-full p-2 border rounded-lg"
              required
            />
          </div>
        </div>

        <div>
          <label className="block mb-1 text-sm font-medium">Description</label>
          <textarea
            name="description"
            rows="4"
            value={formData.description}
            onChange={handleChange}
            className="w-full p-2 border rounded-lg"
            required
          ></textarea>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div>
            <label className="block mb-1 text-sm font-medium">Price</label>
            <input
              type="number"
              name="rental_price"
              value={formData.rental_price}
              onChange={handleChange}
              className="w-full p-2 border rounded-lg"
              required
            />
          </div>

          <div>
            <label className="block mb-1 text-sm font-medium">Stock</label>
            <input
              type="number"
              name="stock"
              value={formData.stock}
              onChange={handleChange}
              className="w-full p-2 border rounded-lg"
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
              value={formData.condition_status}
              onChange={handleChange}
              className="w-full p-2 border rounded-lg"
              placeholder="baru / baik / rusak"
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
            Update Item
          </button>

          <button
            type="button"
            onClick={() => navigate("/admin/items")}
            className="px-6 py-2 text-gray-700 bg-white border rounded-lg hover:bg-gray-100"
          >
            Cancel
          </button>
        </div>
      </form>
    </section>
  );
}

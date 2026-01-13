import { useEffect, useState } from "react";
import { getItem, deleteItem } from "../../../_service/items";
import { Link } from "react-router-dom";

export default function AdminItems() {
  const [items, setItems] = useState([]);
  const [openDropDownId, setOpenDropdownId] = useState(null);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const data = await getItem();
    setItems(data);
  };

  const toggleDropdown = (id) => {
    setOpenDropdownId(openDropDownId === id ? null : id);
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this item?")) {
      await deleteItem(id);
      setItems(items.filter((i) => i.item_id !== id));
    }
  };

  const formatPrice = (value) =>
    new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
    }).format(value);

  return (
    <section className="p-6">
      <div className="flex justify-end mb-4">
        <Link
          to="/admin/items/create"
          className="px-4 py-2 text-white bg-green-600 rounded-lg hover:bg-green-700"
        >
          + Add Item
        </Link>
      </div>

      <div className="overflow-hidden bg-white border border-gray-200 rounded-lg shadow-md">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left text-gray-600">
            <thead className="text-xs text-gray-700 uppercase bg-gray-100">
              <tr>
                <th className="px-4 py-3 border">ID</th>
                <th className="px-4 py-3 border">Image</th>
                <th className="px-4 py-3 border">Name</th>
                <th className="px-4 py-3 border">Category</th>
                <th className="px-4 py-3 border">Description</th>
                <th className="px-4 py-3 border">Price</th>
                <th className="px-4 py-3 border">Stock</th>
                <th className="px-4 py-3 border">Condition</th>
                <th className="px-4 py-3 text-center border">Actions</th>
              </tr>
            </thead>

            <tbody>
              {items.map((item) => (
                <tr key={item.item_id} className="border-b hover:bg-gray-50">
                  <td className="px-4 py-4 border">{item.item_id}</td>
                  <td className="px-4 py-4 border">
                    <img
                      src={ item.image_full_url || "/image/default.jpg" }

                      alt="Item"
                      className="object-cover w-12 h-12 rounded"
                    />
                  </td>
                  <td className="px-4 py-4 font-medium text-gray-800 border">
                    {item.item_name}
                  </td>
                  <td className="px-4 py-4 border">
                    {item.category?.name || "-"}
                  </td>

                  {/* Description */}
                  <td className="px-4 py-4 border">
                    {item.description?.substring(0, 50)}...
                  </td>

                  {/* Price */}
                  <td className="px-4 py-4 border">{formatPrice(item.rental_price)}</td>

                  {/* Stock */}
                  <td className="px-4 py-4 border">
                    <span
                      className={`px-2 py-1 rounded text-white ${
                        item.stock > 0 ? "bg-green-600" : "bg-red-600"
                      }`}
                    >
                      {item.stock}
                    </span>
                  </td>

                  {/* Condition */}
                  <td className="px-4 py-4 border">
                    <span
                      className={`px-2 py-1 rounded text-white ${
                        item.condition_status === "baru"
                          ? "bg-blue-600"
                          : item.condition_status === "baik"
                          ? "bg-green-600"
                          : "bg-red-600"
                      }`}
                    >
                      {item.condition_status}
                    </span>
                  </td>

                  {/* Actions */}
                  <td className="relative px-4 py-4 text-center">
                    <button
                      onClick={() => toggleDropdown(item.item_id)}
                      className="p-1 text-gray-500 rounded-lg hover:text-gray-800"
                    >
                      <svg
                        className="w-5 h-5"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path d="M6 10a2 2 0 11-4 0 2 2 0 014 0zM12 10a2 2 0 11-4 0 2 2 0 014 0zM18 10a2 2 0 11-4 0 2 2 0 014 0z" />
                      </svg>
                    </button>

                    {openDropDownId === item.item_id && (
                      <div
                        className="absolute right-0 z-10 w-40 mt-2 bg-white border border-gray-200 divide-y divide-gray-100 rounded shadow-lg"
                        style={{ top: "100%" }}
                      >
                        <ul className="py-1 text-sm text-gray-700">
                          <li>
                            <Link
                              to={`/admin/items/edit/${item.item_id}`}
                              className="block w-full px-4 py-2 text-sm text-left text-gray-700 hover:bg-gray-100"
                            >
                              Edit
                            </Link>
                          </li>
                        </ul>
                        <div className="py-1 text-sm text-gray-700">
                          <button
                            onClick={() => handleDelete(item.item_id)}
                            className="block w-full px-4 py-2 text-sm text-left text-gray-700 hover:bg-gray-100"
                          >
                            Delete
                          </button>
                        </div>
                      </div>
                    )}
                  </td>
                </tr>
              ))}

              {items.length === 0 && (
                <tr>
                  <td
                    colSpan="9"
                    className="px-6 py-4 text-center text-gray-500 border"
                  >
                    No items found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

import { useEffect, useState } from "react";
import { deleteCategory, getCategories } from "../../../_service/categories";
import { Link } from "react-router-dom";

export default function AdminCategories() {
  const [categories, setCategory] = useState([]);
  const [openDropDownId, setOpenDropdownId] = useState(null);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const data = await getCategories();
    setCategory(data);
  };

  const toggleDropdown = (id) => {
    setOpenDropdownId(openDropDownId === id ? null : id);
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this category?"
    );
    if (confirmDelete) {
      await deleteCategory(id);
      setCategory(categories.filter((c) => c.category_id !== id));
    }
  };

  return (
    <section className="p-6">
      {/* Header */}
      <div className="flex justify-end mb-4">
        <Link
          to="/admin/categories/create"
          className="px-4 py-2 text-white bg-green-600 rounded-lg hover:bg-green-700"
        >
          + Add Category
        </Link>
      </div>

      <div className="overflow-hidden bg-white border border-gray-200 rounded-lg shadow-md">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left text-gray-600">
            <thead className="text-xs text-gray-700 uppercase bg-gray-100">
              <tr>
                <th className="px-6 py-3 border">ID</th>
                <th className="px-6 py-3 border">Name</th>
                <th className="px-6 py-3 border">Description</th>
                <th className="px-6 py-3 text-center border">Actions</th>
              </tr>
            </thead>
            <tbody>
              {categories.map((category) => (
                <tr key={category.category_id} className="border-b hover:bg-gray-50">
                  <td className="px-6 py-4 border">{category.category_id}</td>
                  <td className="px-6 py-4 font-medium text-gray-800 border">
                    {category.name}
                  </td>
                  <td className="px-6 py-4 border">{category.description}</td>
                  <td className="relative px-6 py-4 text-center">
                    <button
                      onClick={() => toggleDropdown(category.category_id)}
                      className="p-1 text-gray-500 rounded-lg hover:text-gray-800"
                    >
                      <svg
                        className="w-5 h-5"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path
                          fillRule="evenodd"
                          d="M6 10a2 2 0 11-4 0 2 2 0 014 0zm6 0a2 2 0 11-4 0 2 2 0 014 0zm6 0a2 2 0 11-4 0 2 2 0 014 0z"
                          clipRule="evenodd"
                        />
                      </svg>

                    </button>

                    {openDropDownId === category.category_id && (
                      <div
                        className="absolute right-0 z-10 w-40 mt-2 bg-white border border-gray-200 divide-y divide-gray-100 rounded shadow-lg"
                        style={{ top: "100%" }}
                      >
                        <ul className="py-1 text-sm text-gray-700">
                          <li>
                            <Link
                              to={`/admin/categories/edit/${category.category_id}`}
                              className="block w-full px-4 py-2 text-sm text-left text-gray-700 hover:bg-gray-100"
                            >
                              Edit
                            </Link>
                          </li>
                        </ul>
                        <div className="py-1 text-sm text-gray-700">
                          <button
                            onClick={() => handleDelete(category.category_id)}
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
              {categories.length === 0 && (
                <tr>
                  <td
                    colSpan="4"
                    className="px-6 py-4 text-center text-gray-500 border"
                  >
                    No categories found.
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
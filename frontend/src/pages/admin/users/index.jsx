import { useEffect, useState } from "react";
import { getUsers, deleteUser } from "../../../_service/users";
import { Link } from "react-router-dom";

export default function AdminUsers() {
  const [users, setUsers] = useState([]);
  const [openDropDownId, setOpenDropdownId] = useState(null);

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const data = await getUsers();
      setUsers(data);
    } catch (err) {
      console.error("Gagal mengambil data user:", err);
    }
  };

  const toggleDropdown = (id) => {
    setOpenDropdownId(openDropDownId === id ? null : id);
  };

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm("Yakin ingin menghapus user ini?");
    if (!confirmDelete) return;

    try {
      await deleteUser(id);
      setUsers(users.filter((u) => u.id !== id));
    } catch (err) {
      console.log(err);
      alert("Gagal menghapus user");
    }
  };

  return (
    <section className="p-6">
      <div className="flex justify-end mb-4">
        <Link
          to="/admin/users/create"
          className="px-4 py-2 text-white bg-green-600 rounded-lg hover:bg-green-700"
        >
          + Add User
        </Link>
      </div>

      <div className="overflow-hidden bg-white border border-gray-200 rounded-lg shadow-md">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left text-gray-600">
            <thead className="text-xs text-gray-700 uppercase bg-gray-100">
              <tr>
                <th className="px-6 py-3 border">ID</th>
                <th className="px-6 py-3 border">Name</th>
                <th className="px-6 py-3 border">Email</th>
                <th className="px-6 py-3 border">Role</th>
                <th className="px-6 py-3 text-center border">Actions</th>
              </tr>
            </thead>

            <tbody>
              {users.map((user) => (
                <tr
                  key={user.id}
                  className="border-b hover:bg-gray-50"
                >
                  <td className="px-6 py-4 border">{user.id}</td>
                  <td className="px-6 py-4 font-medium text-gray-800 border">
                    {user.name}
                  </td>
                  <td className="px-6 py-4 border">{user.email}</td>
                  <td className="px-6 py-4 capitalize border">
                    <span
                      className={`px-2 py-1 rounded text-xs font-semibold ${
                        user.role === "admin"
                          ? "bg-indigo-100 text-indigo-700"
                          : "bg-green-100 text-green-700"
                      }`}
                    >
                      {user.role}
                    </span>
                  </td>

                  <td className="relative px-6 py-4 text-center border">
                    <button
                      onClick={() => toggleDropdown(user.id)}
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

                    {openDropDownId === user.id && (
                      <div
                        className="absolute right-0 z-10 w-40 mt-2 bg-white border border-gray-200 divide-y divide-gray-100 rounded shadow-lg"
                        style={{ top: "100%" }}
                      >
                        <ul className="py-1 text-sm text-gray-700">
                          <li>
                            <Link
                              to={`/admin/users/edit/${user.id}`}
                              className="block w-full px-4 py-2 text-left hover:bg-gray-100"
                            >
                              Edit
                            </Link>
                          </li>
                        </ul>

                        <div className="py-1 text-sm text-gray-700">
                          <button
                            onClick={() => handleDelete(user.id)}
                            className="block w-full px-4 py-2 text-left hover:bg-gray-100"
                          >
                            Delete
                          </button>
                        </div>
                      </div>
                    )}
                  </td>
                </tr>
              ))}

              {users.length === 0 && (
                <tr>
                  <td
                    colSpan="5"
                    className="px-6 py-4 text-center text-gray-500 border"
                  >
                    No users found.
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

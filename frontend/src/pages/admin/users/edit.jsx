import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getUserById, updateUser } from "../../../_service/users";

export default function EditUser() {
  const navigate = useNavigate();
  const { id } = useParams();

  const [formData, setFormData] = useState({
    id: "",
    name: "",
    email: "",
    password: "",
    role: "",
  });

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUser = async () => {
        try {
        const user = await getUserById(id);

        setFormData({
            id: user.id || "",
            name: user.name || "",
            email: user.email || "",
            password: "",
            role: user.role || "",
        });

        setLoading(false);
        } catch (error) {
        console.log(error);
        alert("Gagal mengambil data user!");
        navigate("/admin/users");
        }
    };

    fetchUser();
    }, [id, navigate]);


  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = new FormData();

      Object.keys(formData).forEach((key) => {
        if (key !== "password" || (key === "password" && formData[key] !== "")) {
          payload.append(key, formData[key]);
        }
      });

      await updateUser(id, payload);
      alert("User berhasil diperbarui!");
      navigate("/admin/users");
    } catch (error) {
      console.log(error);
      alert("Gagal update user.");
    }
  };

  const handleReset = () => {
    setFormData({
      id: "",
      name: "",
      email: "",
      password: "",
      role: "",
    });
  };

  if (loading) return <p className="p-8">Loading...</p>;

  return (
    <section className="p-8">
      <h1 className="mb-6 text-2xl font-bold text-gray-800">
        Edit User
      </h1>

      <form onSubmit={handleSubmit} className="space-y-6">

        <div>
          <label className="block mb-1 text-sm font-medium">Name</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            className="w-full p-2 border rounded-lg"
            required
          />
        </div>

        <div>
          <label className="block mb-1 text-sm font-medium">Email</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            className="w-full p-2 border rounded-lg"
            required
          />
        </div>

        <div>
          <label className="block mb-1 text-sm font-medium">
            Password (kosongkan jika tidak ingin mengubah)
          </label>
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            className="w-full p-2 border rounded-lg"
            placeholder="•••••••"
          />
        </div>

        <div>
          <label className="block mb-1 text-sm font-medium">Role</label>
          <select
            name="role"
            value={formData.role}
            onChange={handleChange}
            className="w-full p-2 border rounded-lg"
            required
          >
            <option value="">-- pilih role --</option>
            <option value="customer">Customer</option>
            <option value="admin">Admin</option>
          </select>
        </div>

        <div className="flex gap-4">
          <button
            type="submit"
            className="px-6 py-2 text-white bg-green-700 rounded-lg hover:bg-green-800"
          >
            Update User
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

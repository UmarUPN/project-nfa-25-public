import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { createUser } from "../../../_service/users";

export default function CreateUser() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    user_id: "",
    name: "",
    email: "",
    password: "",
    role: "",
  });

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
      Object.keys(formData).forEach((key) =>
        payload.append(key, formData[key])
      );

      await createUser(payload);
      alert("User berhasil dibuat!");
      navigate("/admin/users");
    } catch (error) {
      console.log(error);
      alert("Gagal membuat user.");
    }
  };

  const handleReset = () => {
    setFormData({
      user_id: "",
      name: "",
      email: "",
      password: "",
      role: "",
    });
  };

  return (
    <section className="p-8">
      <h1 className="mb-6 text-2xl font-bold text-gray-800">Create New User</h1>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="block mb-1 text-sm font-medium">Name</label>
          <input
            type="text"
            name="name"
            className="w-full p-2 border rounded-lg"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </div>

        <div>
          <label className="block mb-1 text-sm font-medium">Email</label>
          <input
            type="email"
            name="email"
            className="w-full p-2 border rounded-lg"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>

        <div>
          <label className="block mb-1 text-sm font-medium">Password</label>
          <input
            type="password"
            name="password"
            className="w-full p-2 border rounded-lg"
            value={formData.password}
            onChange={handleChange}
            required
          />
        </div>

        <div>
          <label className="block mb-1 text-sm font-medium">Role</label>
          <select
            name="role"
            className="w-full p-2 border rounded-lg"
            value={formData.role}
            onChange={handleChange}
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
            Create User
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

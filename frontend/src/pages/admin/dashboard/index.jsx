import React, { useEffect, useState } from "react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell, } from "recharts";
import { getItem } from "../../../_service/items";
import { getAllRentals } from "../../../_service/rentals";
import { getReturns } from "../../../_service/returns";
import { getUsers } from "../../../_service/users";

export default function Dashboard() {
  const [rentReturn, setRentReturn] = useState([]);
  const [latestRentals, setLatestRentals] = useState([]);

  const [counts, setCounts] = useState({
    items: 0,
    rentals: 0,
    returned: 0,
    users: 0,
  });

  useEffect(() => {
    loadDashboard();
  }, []);

  const loadDashboard = async () => {
    try {
      const itemRes = await getItem();
      const items = itemRes || [];
      setCounts((p) => ({ ...p, items: items.length }));
      
      const rentRes = await getAllRentals();
      const rentals = rentRes || [];
      setCounts((p) => ({ ...p, rentals: rentals.length }));

      const retRes = await getReturns();
      const returns = retRes || [];
      setCounts((p) => ({ ...p, returned: returns.length }));

      const userRes = await getUsers();
      const users = userRes || [];
      setCounts((p) => ({ ...p, users: users.length }));

      setRentReturn([
        { name: "Rentals", value: rentals.length },
        { name: "Returned", value: returns.length },
      ]);

      setLatestRentals(rentals.slice(0, 5)); 
    } catch (err) {
      console.log("ERR:", err);
    }
  };

  return (
    <div className="p-8 space-y-8">
      <div className="grid grid-cols-1 gap-6 md:grid-cols-4">
        <Card title="Total Items" value={counts.items} icon="📦" color="blue" />
        <Card title="Total Rentals" value={counts.rentals} icon="📤" color="amber" />
        <Card title="Total Returned" value={counts.returned} icon="📥" color="green" />
        <Card title="Total Users" value={counts.users} icon="👤" color="rose" />
      </div>

      <div className="p-6 bg-white border shadow rounded-xl">
        <h3 className="mb-4 text-lg font-semibold">
          Statistik Rentals dan Returns
        </h3>
        <div style={{ height: 320 }}>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={rentReturn}>
              <XAxis dataKey="name" />
              <YAxis allowDecimals={false} />
              <Tooltip />

              <Bar dataKey="value" radius={[10, 10, 0, 0]}>
                {rentReturn.map((entry, index) => (
                  <Cell
                    key={index}
                    fill={
                      entry.name === "Rentals"
                        ? "#3B82F6" 
                        : "#22C55E" 
                    }
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="p-6 bg-white border shadow rounded-xl">
        <h3 className="mb-4 text-lg font-semibold">
          Laporan Rental Terbaru
        </h3>

        <div className="overflow-x-auto">
          <table className="min-w-full text-sm">
            <thead>
              <tr className="text-gray-600 bg-gray-100">
                <th className="p-3 text-left">ID</th>
                <th className="p-3 text-left">User</th>
                <th className="p-3 text-left">Tanggal Rental</th>
                <th className="p-3 text-left">Tanggal Kembali</th>
                <th className="p-3 text-left">Status</th>
              </tr>
            </thead>
            <tbody>
              {latestRentals.map((r) => (
                <tr key={r.rental_id} className="border-b">
                  <td className="p-3">{r.rental_id}</td>
                  <td className="p-3">{r.user?.name || "Unknown"}</td>
                  <td className="p-3">{r.rental_date}</td>
                  <td className="p-3">{r.return_date}</td>
                  <td className="p-3">
                    <span
                      className={`px-3 py-1 rounded text-white ${
                        r.status === "Dikembalikan"
                          ? "bg-green-500"
                          : "bg-red-500"
                      }`}
                    >
                      {r.status}
                    </span>
                  </td>
                </tr>
              ))}

              {latestRentals.length === 0 && (
                <tr>
                  <td colSpan={5} className="py-4 text-center text-gray-500">
                    Tidak ada data rental.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function Card({ title, value, icon, color }) {
  const colorMap = {
    blue: "bg-blue-100 text-blue-600",
    green: "bg-green-100 text-green-600",
    amber: "bg-amber-100 text-amber-600",
    rose: "bg-rose-100 text-rose-600",
  };

  return (
    <div className="p-5 transition bg-white border shadow rounded-xl hover:shadow-lg">
      <div className="flex items-center gap-3">
        <div className={`p-3 rounded-full ${colorMap[color]}`}>{icon}</div>
        <div>
          <p className="text-sm text-gray-500">{title}</p>
          <h2 className="text-3xl font-bold">{value}</h2>
        </div>
      </div>
    </div>
  );
}

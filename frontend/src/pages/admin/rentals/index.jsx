import { useEffect, useState } from "react";
import {  updateStatus, deleteRentalAdmin, getAllRentals } from "../../../_service/rentals";
import { Trash2 } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function AdminRentals() {
  const [rentals, setRentals] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const data = await getAllRentals();
    setRentals(data);
  };

  const handleDelete = async (id) => {
    const confirmDelete = confirm("Hapus rental ini?");
    if (confirmDelete) {
      await deleteRentalAdmin(id);
      setRentals(rentals.filter((r) => r.rental_id !== id));
    }
  };

  const changeStatus = async (id, newStatus) => {
    await updateStatus(id, newStatus);
    setRentals((prev) =>
      prev.map((r) =>
        r.rental_id === id ? { ...r, status: newStatus } : r
      )
    );
  };

  const isLate = (rental) => {
    const today = new Date();
    const returnDate = new Date(rental.return_date);

    return rental.status === "Dipinjam" && today > returnDate;
  };


  return (
    <section className="p-6">
      <div className="overflow-hidden bg-white border rounded-lg shadow-md">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left text-gray-600">

            <thead className="text-xs text-gray-700 uppercase bg-gray-100">
              <tr>
                <th className="px-6 py-3 border">ID</th>
                <th className="px-6 py-3 border">User ID</th>
                <th className="px-6 py-3 border">Phone</th>
                <th className="px-6 py-3 border">Rental Date</th>
                <th className="px-6 py-3 border">Return Date</th>
                <th className="px-6 py-3 border">Total Price</th>
                <th className="px-6 py-3 border">Status</th>
                <th className="px-6 py-3 text-center border">Actions</th>
                <th className="px-6 py-3 text-center border">Delete</th>
              </tr>
            </thead>

            <tbody>
              {rentals.map((rental) => (
                <tr key={rental.rental_id} className="border-b hover:bg-gray-50">
                  
                  <td className="px-6 py-4 border">{rental.rental_id}</td>
                  <td className="px-6 py-4 border">{rental.user?.name}</td>
                  <td className="px-6 py-4 border">{rental.phone_number}</td>
                  <td className="px-6 py-4 border">{rental.rental_date}</td>
                  <td className="px-6 py-4 border">{rental.return_date}</td>
                  <td className="px-6 py-4 border">
                    Rp {parseInt(rental.total_price).toLocaleString()}
                  </td>
                  <td className="px-6 py-4 border">
                    <span
                      className={`px-3 py-1 text-xs font-semibold rounded
                        ${
                          isLate(rental)
                            ? "bg-red-200 text-red-700"                         
                            : rental.status === "Dipinjam"
                            ? "bg-green-100 text-green-700"
                            : rental.status === "Pending"
                            ? "bg-yellow-100 text-yellow-700"
                            : rental.status === "Dibatalkan"
                            ? "bg-red-100 text-red-700"
                            : rental.status === "Dikembalikan"
                            ? "bg-blue-100 text-blue-700"
                            : "bg-red-200 text-red-700"
                        }
                      `}
                    >
                      {isLate(rental) ? "Overdue" : rental.status}
                    </span>

                  </td>
                  <td className="px-6 py-4 space-x-2 border">
                    {rental.status === "Pending" && (
                      <>
                        <button
                          className="px-2 py-1 text-xs text-white bg-green-600 rounded"
                          onClick={() => changeStatus(rental.rental_id, "Dipinjam")}
                        >
                          Setujui
                        </button>
                        <button
                          className="px-2 py-1 text-xs text-white bg-red-600 rounded"
                          onClick={() => changeStatus(rental.rental_id, "Dibatalkan")}
                        >
                          Batalkan
                        </button>
                      </>
                    )}

                    {rental.status !== "Dikembalikan" && (
                      <button
                        className="px-2 py-1 text-xs text-white bg-indigo-600 rounded"
                        onClick={() => navigate(`/admin/returns/return/${rental.rental_id}`)}
                      >
                        Pengembalian
                      </button>
                    )}

                    {rental.status === "Dikembalikan" && (
                      <span className="text-xs text-gray-600">Selesai</span>
                    )}
                  </td>

                  <td className="px-6 py-4 text-center border">
                    <button
                      onClick={() => handleDelete(rental.rental_id)}
                      className="text-red-600 hover:text-red-800"
                    >
                      <Trash2 size={18} />
                    </button>
                  </td>

                </tr>
              ))}

              {rentals.length === 0 && (
                <tr>
                  <td colSpan="9" className="px-6 py-4 text-center text-gray-500 border">
                    No rentals found.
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

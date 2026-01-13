import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getRentalsByUser } from "../../../_service/rentals";

export default function Riwayat() {
  const [rentals, setRentals] = useState([]);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const userInfo = JSON.parse(localStorage.getItem("userInfo"));
    const data = await getRentalsByUser(userInfo.id);
    setRentals(data); 
  };

  const formatRupiah = (value) => {
    return value.toLocaleString("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    });
  };

  const isLate = (rental) => {
    const today = new Date();
    const returnDate = new Date(rental.return_date);

    return rental.status === "Dipinjam" && today > returnDate;
  };

  return (
    <div className="min-h-screen px-6 py-10 bg-green md:px-20">
      <h1 className="mb-10 text-3xl font-bold text-center">Riwayat</h1>
      <div className="overflow-x-auto">
        <table className="w-full text-left border border-collapse border-gray-300">
          <thead>
            <tr className="bg-green-200">
              <th className="px-4 py-3 font-semibold border border-gray-300">
                Nama Penyewa
              </th>
              <th className="px-4 py-3 font-semibold border border-gray-300">
                Tanggal Sewa
              </th>
              <th className="px-4 py-3 font-semibold border border-gray-300">
                Tanggal Kembali
              </th>
              <th className="px-4 py-3 font-semibold border border-gray-300">
                Status
              </th>
              <th className="px-4 py-3 font-semibold border border-gray-300">
                Harga
              </th>
              <th className="px-4 py-3 font-semibold border border-gray-300">
                Detail
              </th>
            </tr>
          </thead>

          <tbody>
            {rentals.map((rental, index) => (
              <tr key={index} className="transition hover:bg-gray-50">
                <td className="px-4 py-3 border border-gray-300">
                  {rental.user?.name}
                </td>
                <td className="px-4 py-3 border border-gray-300">
                  {rental.rental_date}
                </td>
                <td className="px-4 py-3 border border-gray-300">
                  {rental.return_date}
                </td>

                <td className="px-4 py-3 capitalize border border-gray-300">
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
                    {isLate(rental) ? "Terlambat" : rental.status}
                  </span>
                </td>

                <td className="px-4 py-3 border border-gray-300">
                  {formatRupiah(rental.total_price)}
                </td>

                <td className="px-4 py-3 border border-gray-300">
                  <Link
                    to={`/rental/${rental.rental_id}`}
                    className="bg-green-500 text-white px-4 py-1.5 rounded-md hover:bg-green-600"
                  >
                    Show
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

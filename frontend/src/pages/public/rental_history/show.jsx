import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { showRental } from "../../../_service/rentals";

export default function RentalDetail() {
  const { id } = useParams();

  const [rental, setRental] = useState(null);
  const [details, setDetails] = useState([]);
  const [lateDays, setLateDays] = useState(0); 

  useEffect(() => {
    showRental(id).then((data) => {
      setRental(data);
      setDetails(data.rental_details || []);

      // notifikasi overdue
      const today = new Date();
      const due = new Date(data.return_date);

      if (today > due) {
        const diff = today - due;
        const days = Math.ceil(diff / (1000 * 60 * 60 * 24));
        setLateDays(days);
      }
    });
  }, [id]);

  if (!rental) return <p className="mt-10 text-center">Loading...</p>;

  const formatRp = (v) =>
    Number(v).toLocaleString("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    });

  return (
    <div className="min-h-screen px-6 py-10 bg-white md:px-20">
      <h1 className="mb-10 text-3xl font-bold text-center">Detail Penyewaan</h1>
      <div className="p-6 border border-green-200 shadow-sm bg-green-50 rounded-xl">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-y-3">
          <p><b>ID Rental:</b> {rental.rental_id}</p>

          <p>
            <b>Status:</b>{" "}
            <span className="capitalize">{rental.status}</span>
          </p>

          <p><b>Tanggal Sewa:</b> {rental.rental_date}</p>
          <p><b>Tanggal Kembali:</b> {rental.return_date}</p>

          <p className="md:col-span-2">
            <b>Total Harga:</b> {formatRp(rental.total_price)}
          </p>
          {rental.status === "Overdue" && lateDays > 0 && (
            <p className="font-semibold text-red-600 md:col-span-2">
              Terlambat: {lateDays} hari
            </p>
          )}
        </div>
      </div>

      {/* TABLE BARANG */}
      <h2 className="mt-10 text-2xl font-semibold">Barang yang Disewa</h2>

      <div className="mt-4 overflow-x-auto">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-green-200">
              <th className="p-3 font-semibold text-left">Nama Item</th>
              <th className="p-3 font-semibold text-left">Qty</th>
              <th className="p-3 font-semibold text-left">Subtotal</th>
            </tr>
          </thead>

          <tbody>
            {details.map((d) => (
              <tr
                key={d.detail_id}
                className="transition border-b hover:bg-gray-50"
              >
                <td className="p-3 font-medium">
                  {d.item?.item_name ?? "Tidak Ada Nama"}
                </td>

                <td className="p-3">{d.quantity}</td>

                <td className="p-3">{formatRp(d.subtotal)}</td>
              </tr>
            ))}

            {details.length === 0 && (
              <tr>
                <td colSpan="3" className="p-4 text-center text-gray-500">
                  Tidak ada barang disewa.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

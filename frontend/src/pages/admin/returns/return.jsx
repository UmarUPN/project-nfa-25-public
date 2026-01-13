import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getRentalById, updateStatus } from "../../../_service/rentals";
import { createReturn } from "../../../_service/returns";

export default function AdminReturnForm() {
  const { rental_id } = useParams();
  const navigate = useNavigate();

  const [rental, setRental] = useState(null);
  const [loading, setLoading] = useState(true);

  const [returnDate, setReturnDate] = useState("");
  const [conditionNote, setConditionNote] = useState("");
  const [fineAmount, setFineAmount] = useState(0);
  const [lateDays, setLateDays] = useState(0);
  const [pricePerDay, setPricePerDay] = useState(0);


  useEffect(() => {
    fetchRental();
  }, []);

  const fetchRental = async () => {
    const data = await getRentalById(rental_id);

    const start = new Date(data.rental_date);
    const end = new Date(data.return_date);

    const diffTime = end - start;
    const rentalDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    const perDay = Number(data.total_price) / rentalDays;

    setPricePerDay(perDay);
    setRental(data);
    setLoading(false);
  };

  const calculateFine = (selectedDate) => {
    if (!rental) return;

    const returned = new Date(selectedDate);
    const deadline = new Date(rental.return_date);

    let daysLate = 0;

    if (returned > deadline) {
      const diff = returned - deadline;
      daysLate = Math.ceil(diff / (1000 * 60 * 60 * 24));
    }

    setLateDays(daysLate);
    setFineAmount(daysLate * pricePerDay);
  };

  const handleReturnDateChange = (e) => {
    const d = e.target.value;
    setReturnDate(d);

    if (rental) calculateFine(d);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    await createReturn({
      rental_id,
      return_date: returnDate,
      condition_note: conditionNote,
      fine_amount: fineAmount,
    });

    await updateStatus(rental_id, "Dikembalikan");

    alert("Barang berhasil dikembalikan!");
    navigate("/admin/rentals");
  };

  if (loading) return <p className="p-6">Loading...</p>;

  return (
    <section className="p-6">
      <div className="max-w-xl p-6 mx-auto bg-white border rounded shadow">

        <h2 className="mb-4 text-xl font-semibold">Form Pengembalian Barang</h2>

        <div className="p-4 mb-4 border rounded bg-gray-50">
          <p><strong>ID Rental:</strong> {rental.rental_id}</p>
          <p><strong>Penyewa:</strong> {rental.user?.name}</p>
          <p><strong>Tanggal Sewa:</strong> {rental.rental_date}</p>
          <p><strong>Batas Pengembalian:</strong> {rental.return_date}</p>

          <p className="mt-2"><strong>Harga Per Hari:</strong> Rp {pricePerDay.toLocaleString()}</p>

          {lateDays > 0 && (
            <p className="mt-2 text-red-600">
              <strong>Terlambat:</strong> {lateDays} hari
            </p>
          )}
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">

          <div>
            <label className="block mb-1 text-sm font-medium">Tanggal Pengembalian</label>
            <input
              type="date"
              required
              value={returnDate}
              onChange={handleReturnDateChange}
              className="w-full px-3 py-2 border rounded"
            />
          </div>

          <div>
            <label className="block mb-1 text-sm font-medium">Kondisi Barang</label>
            <textarea
              value={conditionNote}
              onChange={(e) => setConditionNote(e.target.value)}
              className="w-full h-20 px-3 py-2 border rounded"
            ></textarea>
          </div>

          <div>
            <label className="block mb-1 text-sm font-medium">Denda (Rp)</label>
            <input
              type="number"
              min="0"
              value={fineAmount}
              onChange={(e) => setFineAmount(e.target.value)}
              className="w-full px-3 py-2 border rounded"
            />

            {lateDays > 0 && (
              <p className="text-xs text-gray-600">
                {lateDays} hari × Rp {pricePerDay.toLocaleString()}
              </p>
            )}
          </div>

          <button
            type="submit"
            className="w-full py-2 text-white bg-green-600 rounded hover:bg-green-700"
          >
            Simpan Pengembalian
          </button>

        </form>
      </div>
    </section>
  );
}

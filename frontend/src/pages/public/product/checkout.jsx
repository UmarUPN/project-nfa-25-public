import React, { useEffect, useState } from "react";
import { useCart } from "../../../context/CartContext";
import { useNavigate } from "react-router-dom";
import { API } from "../../../_api";
import { bookImageStorage } from "../../../_api";

export default function Checkout() {
  const { cart, setCart } = useCart();
  const navigate = useNavigate();

  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");

  useEffect(() => {
    const token = localStorage.getItem("accessToken");
    const user = localStorage.getItem("userInfo");

    if (!token || !user) {
      navigate("/login");
    }
  }, []);

  const rentalDays =
    startDate && endDate
      ? Math.max(
          1,
          Math.ceil(
            (new Date(endDate) - new Date(startDate)) / (1000 * 60 * 60 * 24)
          )
        )
      : 1;

  const subtotal = cart.reduce(
    (sum, item) =>
      sum + Number(item.rental_price) * Number(item.qty) * rentalDays,
    0
  );

  const handleSubmit = async (e) => {
    e.preventDefault();

    const token = localStorage.getItem("accessToken");
    const user = JSON.parse(localStorage.getItem("userInfo"));

    if (!token || !user) {
      alert("Silakan login terlebih dahulu.");
      navigate("/login");
      return;
    }

    const userId = user.id;

    if (!phone || !startDate || !endDate) {
      alert("Lengkapi data penyewaan terlebih dahulu!");
      return;
    }

    if (cart.length === 0) {
      alert("Keranjang masih kosong!");
      return;
    }

    const rentalPayload = {
      user_id: Number(userId),
      phone_number: phone,
      rental_date: startDate,
      return_date: endDate,
      total_price: subtotal,
      status: "pending",
      items: cart.map((item) => ({
        item_id: item.item_id,
        quantity: item.qty,
        subtotal: Number(item.rental_price) * Number(item.qty) * rentalDays,
      })),
    };

    console.log("CART:", cart);
    console.log("ITEMS YANG DIKIRIM:", rentalPayload.items);

    console.log("PAYLOAD:", rentalPayload);

    try {
      const response = await API.post("/rentals", rentalPayload, {
        headers: { Authorization: `Bearer ${token}` },
      });

      console.log("RESPONSE:", response.data);

      setCart([]);

      alert("Penyewaan berhasil dibuat!");
      navigate("/riwayat");
    } catch (error) {
      console.error("CHECKOUT ERROR:", error.response?.data || error);

      const msg =
        JSON.stringify(error.response?.data, null, 2) ||
        "Terjadi kesalahan. Coba lagi.";

      alert(msg);
    }
  };

  return (
    <div className="flex flex-col items-center w-full min-h-screen py-10 bg-green-50">
      <h1 className="mb-6 text-2xl font-bold text-green-800">Penyewaan</h1>

      <div className="grid w-11/12 max-w-6xl grid-cols-1 gap-8 p-6 bg-white rounded-lg shadow-lg md:grid-cols-2">
        <div>
          <h2 className="mb-4 text-xl font-semibold text-green-700">
            Detail Penyewaan
          </h2>

          <input
            type="text"
            placeholder="Nama Lengkap"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            className="w-full p-3 mb-4 bg-green-100 rounded-lg"
          />

          <input
            type="text"
            placeholder="No. Handphone"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="w-full p-3 mb-4 bg-green-100 rounded-lg"
          />

          <h2 className="mt-6 mb-4 text-xl font-semibold text-green-700">
            Durasi Penyewaan
          </h2>

          <div className="flex gap-3 mb-4">
            <input
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="p-3 bg-green-100 rounded-lg"
            />
            <input
              type="date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
              className="p-3 bg-green-100 rounded-lg"
            />
          </div>

          <p className="mb-4 font-semibold text-green-800">
            Lama sewa: {rentalDays} hari
          </p>

          <button
            onClick={handleSubmit}
            className="px-6 py-2 text-white bg-green-600 rounded-lg hover:bg-green-700"
          >
            Book Now
          </button>
        </div>

        <div className="p-6 bg-green-100 rounded-lg shadow-inner">
          <h2 className="mb-3 text-lg font-semibold text-green-800">
            Ringkasan
          </h2>

          {cart.map((item) => (
            <div
              key={item.item_id}
              className="flex items-center gap-4 pb-3 mb-4 border-b"
            >
              <img
                src={
                  item.image_url?.startsWith("http")
                    ? item.image_url
                    : `${bookImageStorage}/${item.image_url}`
                }
                alt={item.item_name}
                className="object-cover w-16 h-16 rounded"
              />
              <div>
                <p className="font-semibold text-gray-800">{item.item_name}</p>
                <p className="font-semibold text-green-700">
                  Rp {Number(item.rental_price).toLocaleString()} /hari
                </p>
              </div>
            </div>
          ))}

          <div className="flex justify-between font-semibold text-green-900">
            <span>Subtotal ({rentalDays} hari)</span>
            <span>Rp {subtotal.toLocaleString()}</span>
          </div>

          <div className="flex justify-between mt-4 text-lg font-bold text-green-800">
            <span>Total</span>
            <span>Rp {subtotal.toLocaleString()}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

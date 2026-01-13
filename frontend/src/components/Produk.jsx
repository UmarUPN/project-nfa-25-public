import React from "react";

const products = [
  { id: 1, name: "Tenda Dome", img: "/image/tenda.png", category: "Camping", status: "Tersedia" },
  { id: 2, name: "Kompor Portable", img: "/image/kompor.png", category: "Cooking", status: "Tersedia" },
  { id: 3, name: "Carrier Bag 60L", img: "/image/carrier.png", category: "Tas", status: "Tersedia" },
  { id: 4, name: "Jaket Gunung", img: "image/jaket.png", category: "Clothing", status: "Tersedia" },
];

export default function ProductSection() {
  return (
    <section id="produk" className="bg-white py-16 px-10 text-center">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Produk</h2>
      <p className="text-gray-600 mb-10">Dapatkan perlengkapan Outdoor sesuai kategori yang kamu butuhkan</p>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
        {products.map((item) => (
          <div key={item.id} className="bg-green-50 p-4 rounded-xl shadow hover:shadow-lg transition">
            <img src={item.img} alt={item.name} className="h-40 mx-auto object-contain mb-3" />
            <h3 className="font-semibold text-gray-800">{item.name}</h3>
            <p className="text-sm text-green-600">{item.category}</p>
            <button className="mt-3 px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700">
              Detail
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}

import React from "react";

export default function Footer() {
  return (
    <footer className="bg-green-900 text-white px-10 py-8">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
        <div>
          <h4 className="font-semibold mb-3">Produk</h4>
          <ul className="space-y-2 text-sm text-gray-200">
            <li>Tenda</li>
            <li>Peralatan Masak</li>
            <li>Pakaian</li>
            <li>Tas & Carrier</li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-3">Layanan Kami</h4>
          <ul className="space-y-2 text-sm text-gray-200">
            <li>Penyewaan Alat</li>
            <li>Paket Camping</li>
            <li>Event Outdoor</li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-3">Kontak</h4>
          <p className="text-sm text-gray-200">Email: outrent@gmail.com</p>
          <p className="text-sm text-gray-200">Telp: +62 812-3456-7890</p>
        </div>
      </div>

      <p className="text-center text-gray-400 text-sm mt-8">
        © 2025 OutRent. All Rights Reserved.
      </p>
    </footer>
  );
}

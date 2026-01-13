import React from "react";

const steps = [
  {
    id: 1,
    title: "Pilih Barang",
    desc: "Cari dan pilih perlengkapan outdoor yang ingin kamu sewa melalui katalog.",
  },
  {
    id: 2,
    title: "Hubungi Admin",
    desc: "Klik tombol WhatsApp untuk menghubungi admin dan memastikan ketersediaan barang.",
  },
  {
    id: 3,
    title: "Lakukan Pembayaran",
    desc: "Selesaikan pembayaran sesuai instruksi admin untuk mengamankan pesananmu.",
  },
];

export default function OrderSteps() {
  return (
    <section
      id="cara-pesan"
      className="bg-gray-50 py-20 px-6 md:px-16 lg:px-24"
    >
      <h2 className="mt-5 mb-6 text-2xl font-bold text-center text-green-600 md:text-3xl">
        Tata Cara Memesan
      </h2>

      <p className="text-gray-600 text-center max-w-2xl mx-auto mb-14">
        Ikuti tiga langkah mudah untuk menyewa perlengkapan outdoor di OutRent.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
        {steps.map((step) => (
          <div
            key={step.id}
            className="bg-white p-8 rounded-2xl shadow-md hover:shadow-xl transition duration-300"
          >
            <div className="w-14 h-14 flex items-center justify-center bg-green-600 text-white rounded-full mx-auto mb-6 text-xl font-bold shadow">
              {step.id}
            </div>

            <h3 className="text-green-700 font-semibold text-xl mb-4 text-center">
              {step.title}
            </h3>

            <p className="text-gray-600 text-sm leading-relaxed text-center">
              {step.desc}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

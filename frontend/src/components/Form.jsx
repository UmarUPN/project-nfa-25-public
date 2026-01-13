import { useState } from "react";
import {
  FaEnvelope,
  FaUser,
  FaCommentDots,
  FaPhoneAlt,
  FaMapMarkerAlt,
} from "react-icons/fa";

function Contact() {
  const [isSubmitted, setIsSubmitted] = useState(false);

  return (
    <section className="container px-4 py-16 mx-auto" id="contact">
      <h2 className="mt-5 mb-6 text-2xl font-bold text-center text-green-600 md:text-3xl">
        Pusat Bantuan & Pengaduan
      </h2>

      <div className="grid items-start gap-8 mb-10 mt-15 md:grid-cols-2">
        {/* Kiri: Info Kontak */}
        <div>
          <div className="flex items-center gap-3 p-4 mb-6 transition-all duration-300 bg-green-100 border border-transparent cursor-pointer w-fit rounded-2xl group hover:border-green-500 hover:bg-green-200">
            <FaEnvelope className="text-xl text-green-600" />
            <q className="text-green-700">
              Sampaikan saran, keluhan, atau pertanyaan Anda melalui formulir
              ini.
            </q>
          </div>

          <h2 className="mb-4 text-4xl font-bold text-green-700">
            Kontak Kami
          </h2>
          <p className="max-w-xl mb-6 text-base text-gray-600">
            Jika Anda mengalami kendala saat menyewa alat outdoor, memiliki
            saran, atau ingin menanyakan sesuatu, silakan hubungi kami melalui
            informasi di bawah atau kirim pesan melalui formulir.
          </p>

          <div className="flex flex-col gap-3 mt-8">
            <div className="flex items-center gap-3 text-gray-700">
              <FaEnvelope className="text-green-600" />
              <span>outrent@gmail.com</span>
            </div>

            <div className="flex items-center gap-3 text-gray-700">
              <FaPhoneAlt className="text-green-600" />
              <span>+62 812-3456-7890</span>
            </div>

            <div className="flex items-center gap-3 text-gray-700">
              <FaMapMarkerAlt className="text-green-600" />
              <span>Jakarta, Indonesia</span>
            </div>
          </div>
        </div>
        <div>
          {isSubmitted && (
            <div className="px-4 py-3 mb-6 text-sm text-white transition-all bg-green-500 rounded-md">
              ✅ Pesan berhasil dikirim. Terima kasih!
            </div>
          )}

          <form
            className="grid gap-4"
            action="https://formspree.io/f/manvoybn"
            method="POST"
            onSubmit={() => setIsSubmitted(true)}
          >
            <div className="flex flex-col">
              <label className="flex items-center gap-2 mb-1 text-sm text-green-700">
                <FaUser /> Nama Lengkap
              </label>
              <input
                type="text"
                name="name"
                placeholder="Masukkan nama Anda"
                className="px-4 py-2 text-sm border border-green-300 rounded-md"
                required
              />
            </div>

            <div className="flex flex-col">
              <label className="flex items-center gap-2 mb-1 text-sm text-green-700">
                <FaEnvelope /> Email
              </label>
              <input
                type="email"
                name="email"
                placeholder="email@example.com"
                className="px-4 py-2 text-sm border border-green-300 rounded-md"
                required
              />
            </div>

            <div className="flex flex-col">
              <label className="flex items-center gap-2 mb-1 text-sm text-green-700">
                <FaCommentDots /> Pesan / Keluhan
              </label>
              <textarea
                name="message"
                placeholder="Tulis pesan, keluhan, atau pertanyaan Anda..."
                rows="5"
                className="px-4 py-2 text-sm border border-green-300 rounded-md"
                required
              ></textarea>
            </div>

            <button
              type="submit"
              className="px-6 py-2 text-sm font-medium text-white transition bg-green-600 w-fit hover:bg-green-500 rounded-xl"
            >
              Kirim Pesan
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

export default Contact;

import { FaWhatsapp } from "react-icons/fa";

export default function WhatsAppButton() {
  const adminNumber = "6285880683418"; 
  const message = encodeURIComponent(
    "Halo Admin, saya ingin menyewa alat outdoor"
  );

  const waLink = `https://wa.me/${adminNumber}?text=${message}`;

  return (
    <a
      href={waLink}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed z-50 flex items-center gap-2 bottom-6 right-6 group"
    >
      <span
        className="px-3 py-1 text-sm font-medium text-white transition-all duration-300 translate-x-2 bg-green-700 rounded-lg shadow-lg opacity-0 group-hover:opacity-100 group-hover:translate-x-0"
      >
        Chat Admin
      </span>
      <div
        className="flex items-center justify-center text-white transition-transform duration-300 bg-green-600 rounded-full shadow-xl cursor-pointer hover:bg-green-700 w-14 h-14 group-hover:scale-110"
      >
        <FaWhatsapp size={28} />
      </div>
    </a>
  );
}

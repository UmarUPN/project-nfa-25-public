export default function AboutUs() {
  return (
    <div className="bg-[#f1fbf2] min-h-screen">
      <section className="flex flex-col items-center max-w-6xl gap-10 px-6 py-20 mx-auto md:flex-row">
        <div className="flex-1">
          <h1 className="mb-2 text-sm font-bold tracking-widest text-green-700">
            TENTANG KAMI
          </h1>

          <h2 className="mb-4 text-4xl font-bold leading-tight text-gray-800">
            Kenali <span className="text-green-700">OutRent</span> Lebih Dekat
          </h2>

          <p className="text-lg leading-relaxed text-gray-600">
            OutRent adalah platform penyewaan peralatan outdoor yang hadir untuk 
            mendukung setiap petualanganmu. Kami percaya bahwa eksplorasi alam 
            harus mudah, terjangkau, dan nyaman—tanpa perlu membeli perlengkapan 
            baru yang mahal.
          </p>
        </div>

        <div className="flex-1">
          <img
            src="/image/hero-camping.jpg"
            alt="About OutRent"
            className="shadow-lg rounded-2xl"
          />
        </div>
      </section>
      <section className="py-20 bg-white">
        <div className="grid max-w-6xl gap-10 px-6 mx-auto md:grid-cols-2">
          
          <div className="p-8 bg-[#eafbee] rounded-2xl shadow-sm">
            <h3 className="mb-3 text-2xl font-bold text-green-700">Misi Kami</h3>
            <p className="leading-relaxed text-gray-600">
              Memberikan pengalaman sewa perlengkapan outdoor terbaik dengan harga 
              terjangkau, kualitas terjaga, dan pelayanan yang ramah. Kami ingin 
              memastikan setiap orang dapat menikmati alam tanpa hambatan.
            </p>
          </div>

          <div className="p-8 bg-[#eafbee] rounded-2xl shadow-sm">
            <h3 className="mb-3 text-2xl font-bold text-green-700">Visi Kami</h3>
            <p className="leading-relaxed text-gray-600">
              Menjadi platform penyewaan perlengkapan outdoor nomor satu di 
              Indonesia, serta mendukung gaya hidup aktif dan petualangan bagi 
              semua kalangan.
            </p>
          </div>

        </div>
      </section>
      <section className="max-w-6xl px-6 py-20 mx-auto">
        <h2 className="mb-12 text-3xl font-bold text-center text-gray-800">
          Kenapa Memilih <span className="text-green-700">OutRent?</span>
        </h2>

        <div className="grid gap-10 md:grid-cols-3">

          <div className="p-8 text-center bg-white shadow rounded-2xl">
            <img
              src="https://cdn-icons-png.flaticon.com/512/3209/3209265.png"
              alt=""
              className="mx-auto mb-4 w-14"
            />
            <h3 className="mb-2 text-xl font-bold">Peralatan Berkualitas</h3>
            <p className="text-gray-600">
              Semua perlengkapan kami dirawat dengan baik agar selalu siap digunakan kapan pun.
            </p>
          </div>

          <div className="p-8 text-center bg-white shadow rounded-2xl">
            <img
              src="https://cdn-icons-png.flaticon.com/512/891/891462.png"
              alt=""
              className="mx-auto mb-4 w-14"
            />
            <h3 className="mb-2 text-xl font-bold">Harga Terjangkau</h3>
            <p className="text-gray-600">
              Kamu bisa berpetualang tanpa harus membeli gear mahal. Sewa lebih hemat!
            </p>
          </div>

          <div className="p-8 text-center bg-white shadow rounded-2xl">
            <img
              src="https://cdn-icons-png.flaticon.com/512/942/942748.png"
              alt=""
              className="mx-auto mb-4 w-14"
            />
            <h3 className="mb-2 text-xl font-bold">Pelayanan Ramah</h3>
            <p className="text-gray-600">
              Tim kami siap membantu memilih perlengkapan yang tepat untuk petualanganmu.
            </p>
          </div>

        </div>
      </section>
    </div>
  );
}

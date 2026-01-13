import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getItem } from "../../../_service/items";
// import { bookImageStorage } from "../../../_api";

export default function Product() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [items, setItems] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await getItem();
        console.log("DATA ITEM DARI API:", data);
        setItems(data);
      } catch (error) {
        console.error("Gagal ambil data items:", error);
      }
    };
    fetchData();
  }, []);

  const categories = ["All", "Tenda", "Cooking Set", "Kompor", "Bag", "Kursi Lipat", "Jaket"];

  const filteredProducts = items.filter((product) => {
  const name = product?.item_name?.toLowerCase() || "";
  const matchSearch = name.includes(search.toLowerCase());

  const productCategoryName = product?.category?.name || "";

  const matchCategory =
    category === "All" ||
    productCategoryName.toLowerCase() === category.toLowerCase();

  return matchCategory && matchSearch;
});


  return (
    <div className="min-h-screen bg-green-50">
      <section className="flex flex-col gap-4 px-6 py-8 bg-green-100 md:px-10 md:flex-row md:items-center md:justify-between">
        <input
          type="text"
          placeholder="Cari produk..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full px-4 py-2 border border-green-300 rounded-md outline-none md:w-1/3 focus:ring-2 focus:ring-green-500"
        />
        
        <div className="flex flex-wrap justify-center gap-2 md:justify-end">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`px-3 py-2 rounded-md text-sm font-medium border transition ${
                category === cat
                  ? "bg-green-600 text-white border-green-600"
                  : "bg-white text-green-700 border-green-300 hover:bg-green-50"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>
      <main className="px-6 py-10 md:px-10">
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {filteredProducts.map((item) => (
              <div
                key={item.item_id}
                onClick={() => navigate(`/product/show/${item.item_id}`)}
                className="overflow-hidden transition bg-white shadow rounded-2xl hover:shadow-lg"
              >
                <img
                 src={ item.image_full_url || "/image/default.jpg" }

                  alt={item.item_name}
                  className="object-cover w-full h-48 sm:h-56"
                />
                <div className="p-4 text-center">
                  <h3 className="text-sm font-semibold text-gray-800 md:text-base">
                    {item.item_name}
                  </h3>
                  <p className="mt-1 text-sm text-gray-500">
                    {item.category?.name || "Tanpa Kategori"}
                  </p>
                  <p className="mt-2 text-sm font-bold text-green-700 md:text-base">
                    Rp{Number(item.rental_price).toLocaleString("id-ID")}
                  </p>
                  <button className="px-4 py-2 mt-4 text-sm text-white bg-green-600 rounded-md hover:bg-green-700 md:text-base">
                    Sewa Sekarang
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-center text-gray-600">Produk tidak ditemukan</p>
        )}
      </main>
    </div>
  );
}

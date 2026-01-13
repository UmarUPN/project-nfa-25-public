import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { showItem, getItem } from "../../../_service/items";
import { bookImageStorage } from "../../../_api";
import { useCart } from "../../../context/CartContext";

export default function DetailProduk() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const [product, setProduct] = useState(null);
  const [recommendations, setRecommendations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;

    const fetchProduct = async () => {
      try {
        const detailData = await showItem(id);
        setProduct(detailData);

        const allItems = await getItem();
        const filtered = allItems.filter(
          (item) => item.item_id !== parseInt(id)
        );
        setRecommendations(filtered);
      } catch (error) {
        console.error("Gagal ambil data produk:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  if (loading) return <p className="p-10 text-center">Memuat data produk...</p>;
  if (!product)
    return <p className="p-10 text-center">Produk tidak ditemukan.</p>;

  const ImageUrl = product.image_full_url || "/image/default.jpg";



  const handleAddToCart = () => {
  const success = addToCart({
    item_id: product.item_id,
    item_name: product.item_name,
    rental_price: product.rental_price,
    image_url: product.image_url,
    stock: product.stock,
    qty: 1
  });

  if (!success) {
    alert("Silakan login terlebih dahulu untuk menyewa barang");
    navigate("/login"); 
    return;
  }

  alert("Produk berhasil dimasukkan ke keranjang!");
};



  return (
    <div className="min-h-screen p-10 bg-green-50">
      <div className="grid grid-cols-1 gap-8 p-8 bg-white shadow md:grid-cols-2 rounded-xl">
        <img
          src={ImageUrl}
          alt={product.item_name}
          className="object-contain w-full rounded-xl h-80"
        />

        <div>
          <h1 className="mb-3 text-2xl font-bold">{product.item_name}</h1>

          <p className="mb-2 text-gray-600">
            Kategori:{" "}
            <span className="font-semibold text-green-700">
              {product.category?.name || "-"}
            </span>
          </p>

          <p className="mb-4 text-xl font-semibold text-green-700">
            Rp{Number(product.rental_price).toLocaleString("id-ID")}
          </p>

          <p className="mb-2 text-gray-600">
            Kondisi: {product.condition_status}
          </p>

          <p className="mb-2 text-gray-600">Stok: {product.stock} unit</p>

          <p className="mb-6 text-gray-700">
            {product.description || "Tidak ada deskripsi."}
          </p>

          <button
            onClick={handleAddToCart}
            className="px-6 py-2 text-white bg-green-600 rounded-md hover:bg-green-700"
          >
            Add To Cart
          </button>
        </div>
      </div>

      <h2 className="mt-10 mb-4 text-lg font-semibold">
        Rekomendasi Barang buat Kamu
      </h2>
      <div className="relative z-20 grid grid-cols-2 gap-6 sm:grid-cols-3 md:grid-cols-4">
        {recommendations.map((item) => {
          const img = item.image_url
          ? `${bookImageStorage}/${item.image_url.replace("storage/", "")}`
          : "/image/default.jpg";


          return (
            <div
              key={item.item_id}
              onClick={() => navigate(`/product/show/${item.item_id}`)}
              className="p-4 transition bg-white shadow cursor-pointer rounded-xl hover:scale-105"
            >
              <img
                src={img}
                alt={item.item_name}
                className="object-contain w-full h-40 rounded-lg"
              />
              <h2 className="mt-3 text-lg font-medium">{item.item_name}</h2>
              <p className="font-semibold text-green-600">
                Rp{Number(item.rental_price).toLocaleString()}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

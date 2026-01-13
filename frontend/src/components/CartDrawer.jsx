import { useCart } from "../context/CartContext";
import { X } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function CartDrawer() {
  const { cart, removeFromCart, isCartOpen, toggleCart, setCart } = useCart();
  const navigate = useNavigate();

  if (!isCartOpen) return null;

  const total = cart.reduce(
    (sum, item) => sum + item.rental_price * item.qty,
    0
  );

  const handleQtyChange = (item_id, qty) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.item_id === item_id
            ? { ...item, qty: parseInt(qty) || 1 }
            : item
        )
        .filter((item) => item.qty > 0)
    );
  };

  const handleCheckout = () => {
    toggleCart();
    navigate("/checkout");
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/30">
      <div className="flex flex-col h-full p-6 bg-white shadow-xl w-80">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-semibold text-green-700">Your Cart</h2>
          <button onClick={toggleCart}>
            <X className="text-gray-500 hover:text-gray-700" />
          </button>
        </div>

        <div className="flex-1 space-y-4 overflow-y-auto">
          {cart.length === 0 ? (
            <p className="mt-20 text-center text-gray-500">
              Keranjang masih kosong
            </p>
          ) : (
            cart.map((item) => (
              <div
                key={item.item_id}
                className="flex items-center justify-between pb-2 border-b"
              >
                <div>
                  <p className="font-medium text-gray-800">
                    {item.item_name}
                  </p>
                  <p className="text-sm font-semibold text-green-700">
                    Rp {item.rental_price.toLocaleString()}
                  </p>

                  <div className="flex items-center gap-2 mt-1">
                    <input
                      type="number"
                      min="1"
                      value={item.qty}
                      onChange={(e) =>
                        handleQtyChange(item.item_id, e.target.value)
                      }
                      className="w-16 py-1 text-center border border-gray-300 rounded-lg"
                    />
                    <button
                      onClick={() => removeFromCart(item.item_id)}
                      className="text-xs text-red-500 hover:text-red-600"
                    >
                      Hapus
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {cart.length > 0 && (
          <div className="pt-4 border-t">
            <p className="font-semibold text-gray-700">
              Total:{" "}
              <span className="text-green-700">
                Rp {total.toLocaleString()}
              </span>
            </p>
            <button
              onClick={handleCheckout}
              className="w-full py-2 mt-3 font-semibold text-white bg-green-600 hover:bg-green-700 rounded-xl"
            >
              Checkout
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

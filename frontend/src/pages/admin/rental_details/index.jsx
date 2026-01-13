import { useEffect, useState } from "react";
import { getRental_detail, deleteRental_detail } from "../../../_service/rental_details";
import { Trash2 } from "lucide-react";
import { getItem } from "../../../_service/items";

export default function AdminRentalDetails() {
  const [details, setDetails] = useState([]);
  const [items, setItems] = useState([]);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    const data = await getRental_detail();
    setDetails(data);

    const dataItem = await getItem();
    setItems(dataItem);
  };

  const handleDelete = async (id) => {
    const confirmDelete = confirm("Are you sure want to delete this detail?");
    if (confirmDelete) {
      await deleteRental_detail(id);
      setDetails(details.filter((d) => d.detail_id !== id));
    }
  };

  const getItemName = (id) => {
    const item = items.find((i) => i.item_id === id);
    return item ? item.item_name : "Unknown Item";
  };

  return (
    <section className="p-6">
      <div className="overflow-hidden bg-white border border-gray-200 rounded-lg shadow-md">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left text-gray-600">
            <thead className="text-xs text-gray-700 uppercase bg-gray-100">
              <tr>
                <th className="px-6 py-3 border">Detail ID</th>
                <th className="px-6 py-3 border">Rental ID</th>
                <th className="px-6 py-3 border">Item ID</th>
                <th className="px-6 py-3 border">Item Name</th>
                <th className="px-6 py-3 border">Quantity</th>
                <th className="px-6 py-3 border">Subtotal</th>
                <th className="px-6 py-3 text-center border">Delete</th>
              </tr>
            </thead>

            <tbody>
              {details.map((detail) => (
                <tr key={detail.detail_id} className="border-b hover:bg-gray-50">
                  <td className="px-6 py-4 border">{detail.detail_id}</td>
                  <td className="px-6 py-4 border">{detail.rental_id}</td>
                  <td className="px-6 py-4 border">{detail.item_id}</td>
                  <td className="px-6 py-4 border">{getItemName(detail.item_id)}</td>
                  <td className="px-6 py-4 border">{detail.quantity}</td>
                  <td className="px-6 py-4 border">
                    Rp {parseInt(detail.subtotal).toLocaleString()}
                  </td>

                  <td className="px-6 py-4 text-center border">
                    <button
                      onClick={() => handleDelete(detail.detail_id)}
                      className="text-red-600 hover:text-red-800"
                    >
                      <Trash2 size={18} />
                    </button>
                  </td>
                </tr>
              ))}

              {details.length === 0 && (
                <tr>
                  <td
                    colSpan="6"
                    className="px-6 py-4 text-center text-gray-500 border"
                  >
                    No rental details found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

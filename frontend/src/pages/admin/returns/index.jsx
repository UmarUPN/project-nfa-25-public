import { useEffect, useState } from "react";
import { getReturns, deleteReturn } from "../../../_service/returns";
import { Trash2 } from "lucide-react";

export default function AdminReturns() {
  const [returns, setReturns] = useState([]);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    const data = await getReturns();
    setReturns(data);
  };

  const handleDelete = async (id) => {
    const confirmDelete = confirm("Are you sure want to delete this return?");
    if (confirmDelete) {
      await deleteReturn(id);
      setReturns(returns.filter((r) => r.return_id !== id));
    }
  };

  return (
    <section className="p-6">
      <div className="overflow-hidden bg-white border border-gray-200 rounded-lg shadow-md">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left text-gray-600">
            <thead className="text-xs text-gray-700 uppercase bg-gray-100">
              <tr>
                <th className="px-6 py-3 border">ID</th>
                <th className="px-6 py-3 border">Rental ID</th>
                <th className="px-6 py-3 border">Return Date</th>
                <th className="px-6 py-3 border">Condition Note</th>
                <th className="px-6 py-3 border">Fine Amount</th>
                <th className="px-6 py-3 text-center border">Delete</th>
              </tr>
            </thead>

            <tbody>
              {returns.map((ret) => (
                <tr
                  key={ret.return_id}
                  className="border-b hover:bg-gray-50"
                >
                  <td className="px-6 py-4 border">{ret.return_id}</td>
                  <td className="px-6 py-4 border">{ret.rental_id}</td>
                  <td className="px-6 py-4 border">{ret.return_date}</td>
                  <td className="px-6 py-4 border">
                    {ret.condition_note || "-"}
                  </td>
                  <td className="px-6 py-4 border">
                    Rp {parseInt(ret.fine_amount).toLocaleString()}
                  </td>

                  <td className="px-6 py-4 text-center border">
                    <button
                      onClick={() => handleDelete(ret.return_id)}
                      className="text-red-600 hover:text-red-800"
                    >
                      <Trash2 size={18} />
                    </button>
                  </td>
                </tr>
              ))}

              {returns.length === 0 && (
                <tr>
                  <td
                    colSpan="6"
                    className="px-6 py-4 text-center text-gray-500 border"
                  >
                    No return items found.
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

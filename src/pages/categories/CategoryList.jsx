import { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../../components/Navbar";
import { useApp } from "../../context/AppContext";

function CategoryList() {
  const { categories, deleteCategory } = useApp();
  const [confirmId, setConfirmId] = useState(null);

  function handleDelete() {
    deleteCategory(confirmId);
    setConfirmId(null);
  }

  return (
    <div className="min-h-screen bg-gray-100 font-sans">
      <Navbar />

      {/* Confirm Dialog */}
      {confirmId && (
        <div className="fixed inset-0 bg-black/35 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg px-7 py-6 max-w-sm w-11/12">
            <p className="text-sm text-gray-700 mb-4">
              Delete this category? Existing expenses will keep their category name.
            </p>
            <div className="flex gap-2 justify-end">
              <button
                onClick={() => setConfirmId(null)}
                className="px-4 py-1.5 border border-gray-300 rounded text-sm bg-white cursor-pointer hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                onClick={handleDelete}
                className="px-4 py-1.5 border-none rounded text-sm font-semibold bg-red-600 text-white cursor-pointer hover:bg-red-700"
              >
                Yes, Delete
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="px-7 py-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold text-gray-900">Categories</h2>
          <Link to="/categories/add">
            <button className="bg-blue-600 text-white border-none px-4 py-2 rounded text-sm cursor-pointer hover:bg-blue-700">
              + Add Category
            </button>
          </Link>
        </div>

        <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-gray-50 border-b-2 border-gray-200">
                <th className="px-3 py-2.5 text-left text-xs font-semibold text-gray-500">#</th>
                <th className="px-3 py-2.5 text-left text-xs font-semibold text-gray-500">Category Name</th>
                <th className="px-3 py-2.5 text-left text-xs font-semibold text-gray-500">Actions</th>
              </tr>
            </thead>
            <tbody>
              {categories.length === 0 ? (
                <tr>
                  <td colSpan="3" className="text-center py-7 text-sm text-gray-400">
                    No categories found.
                  </td>
                </tr>
              ) : (
                categories.map((cat, idx) => (
                  <tr key={cat.id} className="border-b border-gray-100">
                    <td className="px-3 py-3 text-sm text-gray-600">{idx + 1}</td>
                    <td className="px-3 py-3 text-sm text-gray-700">{cat.name}</td>
                    <td className="px-3 py-3 text-sm">
                      <Link to={`/categories/edit/${cat.id}`}>
                        <button className="bg-blue-50 text-blue-600 border border-blue-200 rounded px-2.5 py-1 text-xs cursor-pointer mr-2 hover:bg-blue-100">
                          Edit
                        </button>
                      </Link>
                      <button
                        onClick={() => setConfirmId(cat.id)}
                        className="bg-red-50 text-red-600 border border-red-200 rounded px-2.5 py-1 text-xs cursor-pointer hover:bg-red-100"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default CategoryList;
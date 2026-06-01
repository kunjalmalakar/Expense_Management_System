import { useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import Navbar from "../../components/Navbar";
import { useApp } from "../../context/AppContext";

function EditCategory() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { categories, updateCategory } = useApp();

  const category = categories.find(c => String(c.id) === id);
  const [name, setName] = useState(category?.name || "");
  const [error, setError] = useState("");

  if (!category) {
    return (
      <div className="min-h-screen bg-gray-100 font-sans">
        <Navbar />
        <div className="px-7 py-6">
          <p className="text-sm text-gray-700">
            Category not found. <Link to="/categories" className="text-blue-600 hover:underline">Go back</Link>
          </p>
        </div>
      </div>
    );
  }

  function handleSubmit(e) {
    e.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) { setError("Category name is required"); return; }
    const duplicate = categories.find(c => c.name.toLowerCase() === trimmed.toLowerCase() && String(c.id) !== id);
    if (duplicate) { setError("This category already exists"); return; }
    updateCategory(Number(id), trimmed);
    navigate("/categories");
  }

  return (
    <div className="min-h-screen bg-gray-100 font-sans">
      <Navbar />
      <div className="px-7 py-6">

        <div className="flex justify-between items-center mb-5">
          <h2 className="text-xl font-bold text-gray-900">Edit Category</h2>
          <Link to="/categories" className="text-sm text-blue-600 no-underline hover:underline">← Back</Link>
        </div>

        <div className="bg-white border border-gray-200 rounded-lg p-6 max-w-md">
          <form onSubmit={handleSubmit}>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">Category Name</label>
              <input
                type="text"
                value={name}
                onChange={e => { setName(e.target.value); setError(""); }}
                className={`w-full px-3 py-2 border rounded text-sm outline-none box-border ${
                  error ? "border-red-500" : "border-gray-300"
                }`}
              />
              {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
            </div>

            <div className="flex gap-2 justify-end">
              <button
                type="button"
                onClick={() => navigate("/categories")}
                className="px-4 py-2 border border-gray-300 rounded text-sm bg-white cursor-pointer hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 border-none rounded text-sm font-semibold bg-blue-600 text-white cursor-pointer hover:bg-blue-700"
              >
                Update Category
              </button>
            </div>
          </form>
        </div>

      </div>
    </div>
  );
}

export default EditCategory;
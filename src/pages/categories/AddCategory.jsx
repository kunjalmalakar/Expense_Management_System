import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import Navbar from "../../components/Navbar";
import { useApp } from "../../context/AppContext";

function AddCategory() {
  const { categories, addCategory } = useApp();
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    const trimmed = name.trim();
    if (!trimmed) { setError("Category name is required"); return; }
    if (categories.some(c => c.name.toLowerCase() === trimmed.toLowerCase())) {
      setError("This category already exists");
      return;
    }
    addCategory(trimmed);
    navigate("/categories");
  }

  return (
    <div className="min-h-screen bg-gray-100 font-sans">
      <Navbar />
      <div className="px-7 py-6">

        <div className="flex justify-between items-center mb-5">
          <h2 className="text-xl font-bold text-gray-900">Add Category</h2>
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
                placeholder="e.g. Healthcare, Gym"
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
                Save Category
              </button>
            </div>
          </form>
        </div>

      </div>
    </div>
  );
}

export default AddCategory;
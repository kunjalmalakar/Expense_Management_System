import { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../../components/Navbar";
import { useApp } from "../../context/AppContext";

const PAGE_SIZE = 7;

function ExpenseList() {
  const { expenses, deleteExpense, categories } = useApp();
  const [search, setSearch] = useState("");
  const [catFilter, setCatFilter] = useState("All");
  const [page, setPage] = useState(1);
  const [confirmId, setConfirmId] = useState(null);

  const filtered = expenses.filter(e => {
    const matchSearch = e.title.toLowerCase().includes(search.toLowerCase()) ||
      e.category.toLowerCase().includes(search.toLowerCase());
    const matchCat = catFilter === "All" || e.category === catFilter;
    return matchSearch && matchCat;
  });

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  function handleDelete() {
    deleteExpense(confirmId);
    setConfirmId(null);
  }

  return (
    <div className="min-h-screen bg-gray-100 font-sans">
      <Navbar />

      {/* Confirm Delete */}
      {confirmId && (
        <div className="fixed inset-0 bg-black/35 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg px-7 py-6 max-w-sm w-11/12">
            <p className="text-sm text-gray-700 mb-4">Are you sure you want to delete this expense?</p>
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

        {/* Top Row */}
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold text-gray-900">Expenses</h2>
          <Link to="/expenses/add">
            <button className="bg-blue-600 text-white border-none px-4 py-2 rounded text-sm cursor-pointer hover:bg-blue-700">
              + Add Expense
            </button>
          </Link>
        </div>

        {/* Filters */}
        <div className="flex gap-3 mb-4 flex-wrap">
          <input
            type="text"
            placeholder="Search by title or category..."
            value={search}
            onChange={e => { setSearch(e.target.value); setPage(1); }}
            className="flex-1 min-w-48 px-3 py-2 border border-gray-300 rounded text-sm outline-none"
          />
          <select
            value={catFilter}
            onChange={e => { setCatFilter(e.target.value); setPage(1); }}
            className="px-3 py-2 border border-gray-300 rounded text-sm outline-none min-w-40"
          >
            <option value="All">All Categories</option>
            {categories.map(c => <option key={c.id} value={c.name}>{c.name}</option>)}
          </select>
        </div>

        {/* Table */}
        <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-gray-50 border-b-2 border-gray-200">
                <th className="px-3 py-2.5 text-left text-xs font-semibold text-gray-500">#</th>
                <th className="px-3 py-2.5 text-left text-xs font-semibold text-gray-500">Title</th>
                <th className="px-3 py-2.5 text-left text-xs font-semibold text-gray-500">Category</th>
                <th className="px-3 py-2.5 text-left text-xs font-semibold text-gray-500">Amount</th>
                <th className="px-3 py-2.5 text-left text-xs font-semibold text-gray-500">Date</th>
                <th className="px-3 py-2.5 text-left text-xs font-semibold text-gray-500">Actions</th>
              </tr>
            </thead>
            <tbody>
              {paginated.length === 0 ? (
                <tr>
                  <td colSpan="6" className="text-center py-7 text-sm text-gray-400">
                    No expenses found.
                  </td>
                </tr>
              ) : (
                paginated.map((exp, idx) => (
                  <tr key={exp.id} className="border-b border-gray-100">
                    <td className="px-3 py-2.5 text-sm text-gray-600">{(page - 1) * PAGE_SIZE + idx + 1}</td>
                    <td className="px-3 py-2.5 text-sm text-gray-700">{exp.title}</td>
                    <td className="px-3 py-2.5 text-sm text-gray-700">{exp.category}</td>
                    <td className="px-3 py-2.5 text-sm text-gray-700 font-semibold">₹{Number(exp.amount).toLocaleString()}</td>
                    <td className="px-3 py-2.5 text-sm text-gray-700">{exp.date}</td>
                    <td className="px-3 py-2.5 text-sm">
                      <Link to={`/expenses/edit/${exp.id}`}>
                        <button className="bg-blue-50 text-blue-600 border border-blue-200 rounded px-2.5 py-1 text-xs cursor-pointer mr-2 hover:bg-blue-100">
                          Edit
                        </button>
                      </Link>
                      <button
                        onClick={() => setConfirmId(exp.id)}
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

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex gap-1.5 mt-4 flex-wrap">
            <button
              onClick={() => setPage(p => p - 1)}
              disabled={page === 1}
              className="px-3 py-1.5 border border-gray-300 bg-white rounded text-sm cursor-pointer disabled:opacity-40 hover:bg-gray-50"
            >
              Prev
            </button>
            {Array.from({ length: totalPages }, (_, i) => (
              <button
                key={i}
                onClick={() => setPage(i + 1)}
                className={`px-3 py-1.5 border rounded text-sm cursor-pointer ${
                  page === i + 1
                    ? "bg-blue-600 text-white border-blue-600"
                    : "bg-white border-gray-300 hover:bg-gray-50"
                }`}
              >
                {i + 1}
              </button>
            ))}
            <button
              onClick={() => setPage(p => p + 1)}
              disabled={page === totalPages}
              className="px-3 py-1.5 border border-gray-300 bg-white rounded text-sm cursor-pointer disabled:opacity-40 hover:bg-gray-50"
            >
              Next
            </button>
          </div>
        )}

        <p className="text-xs text-gray-400 mt-2">
          Showing {paginated.length} of {filtered.length} records
        </p>

      </div>
    </div>
  );
}

export default ExpenseList;
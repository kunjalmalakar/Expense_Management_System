import { useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import Navbar from "../../components/Navbar";
import { useApp } from "../../context/AppContext";

function EditExpense() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { expenses, updateExpense, categories } = useApp();

  const expense = expenses.find(e => String(e.id) === id);

  const [form, setForm] = useState({
    title: expense?.title || "",
    amount: expense?.amount || "",
    category: expense?.category || "",
    date: expense?.date || "",
  });
  const [errors, setErrors] = useState({});

  if (!expense) {
    return (
      <div className="min-h-screen bg-gray-100 font-sans">
        <Navbar />
        <div className="px-7 py-6">
          <p className="text-sm text-gray-700">
            Expense not found. <Link to="/expenses" className="text-blue-600 hover:underline">Go back</Link>
          </p>
        </div>
      </div>
    );
  }

  function set(field, value) {
    setForm(prev => ({ ...prev, [field]: value }));
    setErrors(prev => ({ ...prev, [field]: "" }));
  }

  function validate() {
    let errs = {};
    if (!form.title.trim()) errs.title = "Title is required";
    if (!form.amount || Number(form.amount) <= 0) errs.amount = "Enter a valid amount";
    if (!form.category) errs.category = "Please select a category";
    if (!form.date) errs.date = "Date is required";
    return errs;
  }

  function handleSubmit(e) {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    updateExpense(Number(id), { ...form, amount: Number(form.amount) });
    navigate("/expenses");
  }

  const inputClass = (field) =>
    `w-full px-3 py-2 border rounded text-sm outline-none box-border ${
      errors[field] ? "border-red-500" : "border-gray-300"
    }`;

  return (
    <div className="min-h-screen bg-gray-100 font-sans">
      <Navbar />
      <div className="px-7 py-6">

        <div className="flex justify-between items-center mb-5">
          <h2 className="text-xl font-bold text-gray-900">Edit Expense</h2>
          <Link to="/expenses" className="text-sm text-blue-600 no-underline hover:underline">
            ← Back to Expenses
          </Link>
        </div>

        <div className="bg-white border border-gray-200 rounded-lg p-6 max-w-lg">
          <form onSubmit={handleSubmit}>

            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">Title</label>
              <input
                type="text"
                value={form.title}
                onChange={e => set("title", e.target.value)}
                className={inputClass("title")}
              />
              {errors.title && <p className="text-red-500 text-xs mt-1">{errors.title}</p>}
            </div>

            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">Amount (₹)</label>
              <input
                type="number"
                value={form.amount}
                onChange={e => set("amount", e.target.value)}
                className={inputClass("amount")}
              />
              {errors.amount && <p className="text-red-500 text-xs mt-1">{errors.amount}</p>}
            </div>

            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
              <select
                value={form.category}
                onChange={e => set("category", e.target.value)}
                className={inputClass("category")}
              >
                <option value="">-- Select Category --</option>
                {categories.map(c => <option key={c.id} value={c.name}>{c.name}</option>)}
              </select>
              {errors.category && <p className="text-red-500 text-xs mt-1">{errors.category}</p>}
            </div>

            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">Date</label>
              <input
                type="date"
                value={form.date}
                onChange={e => set("date", e.target.value)}
                className={inputClass("date")}
              />
              {errors.date && <p className="text-red-500 text-xs mt-1">{errors.date}</p>}
            </div>

            <div className="flex gap-2 justify-end mt-2">
              <button
                type="button"
                onClick={() => navigate("/expenses")}
                className="px-4 py-2 border border-gray-300 rounded text-sm bg-white cursor-pointer hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 border-none rounded text-sm font-semibold bg-blue-600 text-white cursor-pointer hover:bg-blue-700"
              >
                Update Expense
              </button>
            </div>

          </form>
        </div>

      </div>
    </div>
  );
}

export default EditExpense;
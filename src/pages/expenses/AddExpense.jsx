import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import Navbar from "../../components/Navbar";
import { useApp } from "../../context/AppContext";

function AddExpense() {
  const { addExpense, categories } = useApp();
  const navigate = useNavigate();

  const [form, setForm] = useState({ title: "", amount: "", category: "", date: "" });
  const [errors, setErrors] = useState({});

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
    addExpense({ ...form, amount: Number(form.amount) });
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
          <h2 className="text-xl font-bold text-gray-900">Add Expense</h2>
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
                placeholder="e.g. Lunch, Cab fare"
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
                placeholder="0"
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
                Save Expense
              </button>
            </div>

          </form>
        </div>

      </div>
    </div>
  );
}

export default AddExpense;
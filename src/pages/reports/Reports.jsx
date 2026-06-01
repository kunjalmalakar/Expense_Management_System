import { useState } from "react";
import Navbar from "../../components/Navbar";
import { useApp } from "../../context/AppContext";

function Reports() {
  const { expenses, categories } = useApp();
  const [catFilter, setCatFilter] = useState("All");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");

  const filtered = expenses.filter(e => {
    const matchCat = catFilter === "All" || e.category === catFilter;
    const matchFrom = !fromDate || e.date >= fromDate;
    const matchTo = !toDate || e.date <= toDate;
    return matchCat && matchFrom && matchTo;
  });

  const total = filtered.reduce((s, e) => s + Number(e.amount), 0);

  const catTotals = {};
  filtered.forEach(e => {
    catTotals[e.category] = (catTotals[e.category] || 0) + Number(e.amount);
  });
  const catEntries = Object.entries(catTotals).sort((a, b) => b[1] - a[1]);
  const maxCat = catEntries[0]?.[1] || 1;

  const monthTotals = {};
  filtered.forEach(e => {
    const month = e.date?.slice(0, 7);
    if (month) monthTotals[month] = (monthTotals[month] || 0) + Number(e.amount);
  });
  const monthEntries = Object.entries(monthTotals).sort(([a], [b]) => a.localeCompare(b));
  const maxMonth = monthEntries[0] ? Math.max(...monthEntries.map(([, v]) => v)) : 1;

  return (
    <div className="min-h-screen bg-gray-100 font-sans">
      <Navbar />
      <div className="px-7 py-6">

        <h2 className="text-xl font-bold text-gray-900 mb-5">Reports</h2>

        {/* Filters */}
        <div className="bg-white border border-gray-200 rounded-lg px-5 py-4 flex gap-5 items-end flex-wrap mb-5">
          <div className="flex flex-col gap-1">
            <label className="text-xs font-medium text-gray-700">Category</label>
            <select
              value={catFilter}
              onChange={e => setCatFilter(e.target.value)}
              className="px-3 py-1.5 border border-gray-300 rounded text-sm outline-none min-w-36"
            >
              <option value="All">All Categories</option>
              {categories.map(c => <option key={c.id} value={c.name}>{c.name}</option>)}
            </select>
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-xs font-medium text-gray-700">From Date</label>
            <input
              type="date"
              value={fromDate}
              onChange={e => setFromDate(e.target.value)}
              className="px-3 py-1.5 border border-gray-300 rounded text-sm outline-none"
            />
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-xs font-medium text-gray-700">To Date</label>
            <input
              type="date"
              value={toDate}
              onChange={e => setToDate(e.target.value)}
              className="px-3 py-1.5 border border-gray-300 rounded text-sm outline-none"
            />
          </div>

          <div className="ml-auto flex flex-col items-end">
            <span className="text-xs text-gray-500">Total Amount</span>
            <span className="text-2xl font-bold text-blue-600">₹{total.toLocaleString()}</span>
          </div>
        </div>

        {/* Two charts side by side */}
        <div className="flex gap-4 mb-5 flex-wrap">

          {/* Monthly Breakdown */}
          <div className="bg-white border border-gray-200 rounded-lg p-5 flex-1 min-w-72">
            <h3 className="text-sm font-semibold mb-4">Monthly Breakdown</h3>
            {monthEntries.length === 0 ? (
              <p className="text-sm text-gray-400">No data available.</p>
            ) : (
              monthEntries.map(([month, amt]) => (
                <div key={month} className="flex items-center gap-2.5 mb-2.5">
                  <span className="text-xs text-gray-700 w-24 shrink-0">{month}</span>
                  <div className="flex-1 bg-gray-100 rounded h-3">
                    <div
                      className="h-3 bg-blue-600 rounded transition-all duration-300"
                      style={{ width: Math.round((amt / maxMonth) * 100) + "%" }}
                    />
                  </div>
                  <span className="text-xs text-gray-600 w-24 text-right">₹{amt.toLocaleString()}</span>
                </div>
              ))
            )}
          </div>

          {/* By Category */}
          <div className="bg-white border border-gray-200 rounded-lg p-5 flex-1 min-w-72">
            <h3 className="text-sm font-semibold mb-4">By Category</h3>
            {catEntries.length === 0 ? (
              <p className="text-sm text-gray-400">No data available.</p>
            ) : (
              catEntries.map(([cat, amt]) => (
                <div key={cat} className="flex items-center gap-2.5 mb-2.5">
                  <span className="text-xs text-gray-700 w-24 shrink-0">{cat}</span>
                  <div className="flex-1 bg-gray-100 rounded h-3">
                    <div
                      className="h-3 bg-green-600 rounded transition-all duration-300"
                      style={{ width: Math.round((amt / maxCat) * 100) + "%" }}
                    />
                  </div>
                  <span className="text-xs text-gray-600 w-24 text-right">₹{amt.toLocaleString()}</span>
                </div>
              ))
            )}
          </div>

        </div>

        {/* Expense Details Table */}
        <div className="bg-white border border-gray-200 rounded-lg p-5">
          <h3 className="text-sm font-semibold mb-4">Expense Details</h3>
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-gray-50 border-b-2 border-gray-200">
                <th className="px-3 py-2.5 text-left text-xs font-semibold text-gray-500">Title</th>
                <th className="px-3 py-2.5 text-left text-xs font-semibold text-gray-500">Category</th>
                <th className="px-3 py-2.5 text-left text-xs font-semibold text-gray-500">Amount</th>
                <th className="px-3 py-2.5 text-left text-xs font-semibold text-gray-500">Date</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan="4" className="text-center py-6 text-sm text-gray-400">
                    No records match the selected filters.
                  </td>
                </tr>
              ) : (
                filtered.map(e => (
                  <tr key={e.id} className="border-b border-gray-100">
                    <td className="px-3 py-2.5 text-sm text-gray-700">{e.title}</td>
                    <td className="px-3 py-2.5 text-sm text-gray-700">{e.category}</td>
                    <td className="px-3 py-2.5 text-sm text-gray-700 font-semibold">₹{Number(e.amount).toLocaleString()}</td>
                    <td className="px-3 py-2.5 text-sm text-gray-700">{e.date}</td>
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

export default Reports;
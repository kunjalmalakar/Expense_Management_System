import { Link } from "react-router-dom";
import Navbar from "../../components/Navbar";
import { useApp } from "../../context/AppContext";

function Dashboard() {
  const { expenses } = useApp();

  const total = expenses.reduce((sum, e) => sum + Number(e.amount), 0);

  const now = new Date();
  const thisMonth = expenses
    .filter(e => {
      const d = new Date(e.date);
      return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
    })
    .reduce((sum, e) => sum + Number(e.amount), 0);

  const categoryTotals = {};
  expenses.forEach(e => {
    categoryTotals[e.category] = (categoryTotals[e.category] || 0) + Number(e.amount);
  });

  const recentExpenses = [...expenses]
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 5);

  return (
    <div className="min-h-screen bg-gray-100 font-sans">
      <Navbar />
      <div className="px-7 py-6">

        {/* Top Row */}
        <div className="flex justify-between items-center mb-5">
          <h2 className="text-xl font-bold text-gray-900">Dashboard</h2>
          <Link to="/expenses/add">
            <button className="bg-blue-600 text-white border-none px-4 py-2 rounded text-sm cursor-pointer hover:bg-blue-700">
              + Add Expense
            </button>
          </Link>
        </div>

        {/* Summary Cards */}
        <div className="flex gap-4 mb-6 flex-wrap">
          <div className="bg-white border border-gray-200 rounded-lg px-5 py-4 flex-1 min-w-40">
            <p className="text-xs text-gray-500 mb-1">Total Expenses</p>
            <p className="text-2xl font-bold text-gray-900">₹{total.toLocaleString()}</p>
          </div>
          <div className="bg-white border border-gray-200 rounded-lg px-5 py-4 flex-1 min-w-40">
            <p className="text-xs text-gray-500 mb-1">This Month</p>
            <p className="text-2xl font-bold text-blue-600">₹{thisMonth.toLocaleString()}</p>
          </div>
          <div className="bg-white border border-gray-200 rounded-lg px-5 py-4 flex-1 min-w-40">
            <p className="text-xs text-gray-500 mb-1">Total Entries</p>
            <p className="text-2xl font-bold text-green-600">{expenses.length}</p>
          </div>
        </div>

        {/* Category Breakdown */}
        <div className="bg-white border border-gray-200 rounded-lg p-5 mb-5">
          <h3 className="text-base font-semibold mb-4">Spending by Category</h3>
          {Object.keys(categoryTotals).length === 0 ? (
            <p className="text-sm text-gray-400">No data yet.</p>
          ) : (
            <div className="flex flex-col gap-2.5">
              {Object.entries(categoryTotals)
                .sort((a, b) => b[1] - a[1])
                .map(([cat, amt]) => {
                  const pct = Math.round((amt / total) * 100);
                  return (
                    <div key={cat} className="flex items-center gap-3">
                      <span className="text-sm text-gray-700 w-28 shrink-0">{cat}</span>
                      <div className="flex-1 bg-gray-100 rounded h-3">
                        <div
                          className="h-3 bg-blue-600 rounded transition-all duration-300"
                          style={{ width: pct + "%" }}
                        />
                      </div>
                      <span className="text-xs text-gray-600 w-36 text-right">
                        ₹{amt.toLocaleString()} ({pct}%)
                      </span>
                    </div>
                  );
                })}
            </div>
          )}
        </div>

        {/* Recent Expenses */}
        <div className="bg-white border border-gray-200 rounded-lg p-5 mb-5">
          <div className="flex justify-between items-center mb-3">
            <h3 className="text-base font-semibold">Recent Expenses</h3>
            <Link to="/expenses" className="text-sm text-blue-600 no-underline hover:underline">View all</Link>
          </div>

          {recentExpenses.length === 0 ? (
            <p className="text-sm text-gray-400">No expenses added yet.</p>
          ) : (
            <table className="w-full border-collapse">
              <thead>
                <tr className="border-b-2 border-gray-200">
                  <th className="px-2.5 py-2 text-left text-xs font-semibold text-gray-500">Title</th>
                  <th className="px-2.5 py-2 text-left text-xs font-semibold text-gray-500">Category</th>
                  <th className="px-2.5 py-2 text-left text-xs font-semibold text-gray-500">Amount</th>
                  <th className="px-2.5 py-2 text-left text-xs font-semibold text-gray-500">Date</th>
                </tr>
              </thead>
              <tbody>
                {recentExpenses.map(exp => (
                  <tr key={exp.id} className="border-b border-gray-100">
                    <td className="px-2.5 py-2.5 text-sm text-gray-700">{exp.title}</td>
                    <td className="px-2.5 py-2.5 text-sm text-gray-700">{exp.category}</td>
                    <td className="px-2.5 py-2.5 text-sm text-gray-700">₹{Number(exp.amount).toLocaleString()}</td>
                    <td className="px-2.5 py-2.5 text-sm text-gray-700">{exp.date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>

      </div>
    </div>
  );
}

export default Dashboard;
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useApp } from "../context/AppContext";

const links = [
  { to: "/dashboard", label: "Dashboard" },
  { to: "/expenses", label: "Expenses" },
  { to: "/categories", label: "Categories" },
  { to: "/reports", label: "Reports" },
];

function Navbar() {
  const { currentUser, logout } = useApp();
  const navigate = useNavigate();
  const location = useLocation();

  function handleLogout() {
    logout();
    navigate("/");
  }

  return (
    <nav className="flex justify-between items-center px-6 py-3 bg-blue-600 text-white">
      
      <div className="flex items-center gap-8">
        <span className="font-bold text-lg">💰 ExpenseManager</span>

        <div className="flex gap-1">
          {links.map(link => (
            <Link
              key={link.to}
              to={link.to}
              className={`px-3 py-1.5 rounded text-sm no-underline transition-colors ${
                location.pathname === link.to
                  ? "bg-white/20 text-white"
                  : "text-white/80 hover:text-white hover:bg-white/10"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>

      <div className="flex items-center gap-3">
        <span className="text-sm text-white/85">{currentUser}</span>
        <button
          onClick={handleLogout}
          className="border border-white/50 text-white px-3 py-1 rounded text-sm cursor-pointer bg-transparent hover:bg-white/10"
        >
          Logout
        </button>
      </div>

    </nav>
  );
}

export default Navbar;
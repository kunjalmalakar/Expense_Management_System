import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function ResetPassword() {
  const navigate = useNavigate();
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [errors, setErrors] = useState({});

  function handleSubmit(e) {
    e.preventDefault();
    let errs = {};
    if (!password) errs.password = "Password is required";
    else if (password.length < 6) errs.password = "Minimum 6 characters";
    if (!confirm) errs.confirm = "Please confirm your password";
    else if (confirm !== password) errs.confirm = "Passwords do not match";
    if (Object.keys(errs).length > 0) { setErrors(errs); return; }
    alert("Password reset successfully!");
    navigate("/");
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 font-sans">
      <div className="bg-white px-8 py-9 rounded-lg border border-gray-200 w-full max-w-md">

        <h2 className="text-xl font-bold text-gray-900 mb-1">Reset Password</h2>
        <p className="text-sm text-gray-500 mb-6">Enter your new password below.</p>

        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">New Password</label>
            <input
              type="password"
              value={password}
              onChange={e => { setPassword(e.target.value); setErrors(p => ({...p, password: ""})); }}
              placeholder="Min 6 characters"
              className={`w-full px-3 py-2 border rounded text-sm outline-none box-border ${
                errors.password ? "border-red-500" : "border-gray-300"
              }`}
            />
            {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password}</p>}
          </div>

          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">Confirm Password</label>
            <input
              type="password"
              value={confirm}
              onChange={e => { setConfirm(e.target.value); setErrors(p => ({...p, confirm: ""})); }}
              placeholder="Re-enter password"
              className={`w-full px-3 py-2 border rounded text-sm outline-none box-border ${
                errors.confirm ? "border-red-500" : "border-gray-300"
              }`}
            />
            {errors.confirm && <p className="text-red-500 text-xs mt-1">{errors.confirm}</p>}
          </div>

          <button
            type="submit"
            className="w-full py-2.5 bg-blue-600 text-white border-none rounded text-sm font-semibold cursor-pointer hover:bg-blue-700"
          >
            Reset Password
          </button>
        </form>

        <p className="mt-4 text-sm">
          <Link to="/" className="text-blue-600 no-underline hover:underline">
            ← Back to Login
          </Link>
        </p>

      </div>
    </div>
  );
}

export default ResetPassword;
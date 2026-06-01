import { useState } from "react";
import { Link } from "react-router-dom";

function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    if (!email) { setError("Email is required"); return; }
    if (!/\S+@\S+\.\S+/.test(email)) { setError("Enter a valid email"); return; }
    setSubmitted(true);
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 font-sans">
      <div className="bg-white p-9 rounded-lg border border-gray-200 w-full max-w-md">
        
        <h2 className="text-xl font-bold text-gray-900 mb-1">Forgot Password</h2>
        <p className="text-sm text-gray-500 mb-6">Enter your email and we'll send you a reset link.</p>

        {submitted ? (
          <div>
            <div className="bg-green-50 border border-green-300 rounded p-3 text-sm text-green-800">
              ✅ Reset link sent to <strong>{email}</strong>. Check your inbox.
            </div>
            <p className="mt-3 text-sm">
              <Link to="/reset-password" className="text-blue-600 no-underline hover:underline">
                Click here to reset your password →
              </Link>
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
              <input
                type="email"
                value={email}
                onChange={e => { setEmail(e.target.value); setError(""); }}
                placeholder="you@example.com"
                className={`w-full px-3 py-2 border rounded text-sm outline-none box-border ${
                  error ? "border-red-500" : "border-gray-300"
                }`}
              />
              {error && <p className="text-red-500 text-xs mt-1">{error}</p>}
            </div>
            <button
              type="submit"
              className="w-full py-2.5 bg-blue-600 text-white border-none rounded text-sm font-semibold cursor-pointer hover:bg-blue-700"
            >
              Send Reset Link
            </button>
          </form>
        )}

        <p className="mt-4 text-sm">
          <Link to="/" className="text-blue-600 no-underline hover:underline">← Back to Login</Link>
        </p>

      </div>
    </div>
  );
}

export default ForgotPassword;
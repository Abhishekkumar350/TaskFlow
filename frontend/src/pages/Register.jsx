import { useState } from "react";
import { Eye, EyeOff, Lock, Moon, Sun } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import authApi from "../api/authApi.js";
import AuthDoodleBackground from "../components/AuthDoodleBackground";
import { useTheme } from "../context/ThemeContext";

function GoogleIcon() {
  return (
    <svg aria-hidden="true" width="18" height="18" viewBox="0 0 48 48">
      <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" />
      <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" />
      <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" />
      <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" />
    </svg>
  );
}

const Register = () => {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const { dark, toggleDark } = useTheme();
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      await authApi.post("/register", {
        name,
        email,
        password,
      });

      navigate("/login");
    } catch (error) {
      setError(
        error.response?.data?.message ||
          "Registration failed. Please try again.",
      );
    }
  };

  return (
    <div
      className={`relative min-h-screen overflow-hidden transition-colors duration-300 ${dark ? "paper-bg-dark" : "paper-bg"}`}
    >
      <AuthDoodleBackground dark={dark} />
      <button
        type="button"
        onClick={toggleDark}
        aria-label="Toggle dark mode"
        className={`absolute right-5 top-5 z-20 flex h-9 w-9 items-center justify-center rounded-full border shadow-sm transition-transform hover:scale-110 ${dark ? "border-slate-700 bg-slate-800 text-amber-300" : "border-slate-200 bg-slate-100 text-slate-600"}`}
      >
        {dark ? <Sun size={18} /> : <Moon size={18} />}
      </button>
      <main className="relative z-10 flex min-h-screen items-center justify-center px-4 py-10">
        <div
          className={`w-full max-w-sm rounded-3xl border px-8 py-10 shadow-2xl ${dark ? "border-slate-800 bg-slate-950" : "border-slate-200/80 bg-white"}`}
        >
          <div className="flex flex-col items-center mb-8">
            <div className="w-14 h-14 bg-[#1e2433] rounded-2xl flex items-center justify-center mb-6">
              <svg width="18" height="18" viewBox="0 0 12 12" fill="none">
                <path
                  d="M2 3h8M2 6h5M2 9h7"
                  stroke="white"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </svg>
            </div>

            <h1
              className={`text-2xl font-bold tracking-tight ${dark ? "text-slate-100" : "text-[#1e2433]"}`}
            >
              Join <span className="text-[#2d6a4f]">Lyst</span> today
            </h1>

            <p className="text-sm text-slate-500 mt-1">Start your journey</p>
          </div>

        {/*
          Google sign-in is scaffolded (styled button + icon) but intentionally NOT wired to
          an OAuth flow — that needs a package we can't install here plus a Google Cloud client
          ID. To enable it:
            1. Frontend: `npm i @react-oauth/google`.  Backend: `npm i google-auth-library`.
            2. Create an OAuth 2.0 Client ID in Google Cloud Console; add the dev origin
               (http://localhost:5173) as an authorized JavaScript origin. Store the ID in the
               frontend `.env` as VITE_GOOGLE_CLIENT_ID.
            3. Wrap <App/> (in main.jsx) with
               <GoogleOAuthProvider clientId={import.meta.env.VITE_GOOGLE_CLIENT_ID}>.
            4. Replace this button with <GoogleLogin onSuccess={...} /> and POST the returned
               credential to a new backend route POST /api/users/google that verifies it via
               google-auth-library's OAuth2Client.verifyIdToken(), upserts the user, and returns
               { _id, name, email, token } — minting the same JWT as loginUser.
        */}
        <button
          type="button"
          onClick={() =>
            setError("Google sign-in isn't set up yet — please fill in the form below.")
          }
          className={`flex w-full items-center justify-center gap-3 rounded-xl border py-3 text-sm font-semibold transition hover:brightness-95 ${dark ? "border-slate-700 bg-slate-800 text-slate-100" : "border-slate-200 bg-white text-slate-700"}`}
        >
          <GoogleIcon />
          Continue with Google
        </button>

        <div className="my-5 flex items-center gap-3">
          <div className={`h-px flex-1 ${dark ? "bg-slate-800" : "bg-slate-200"}`} />
          <span className="text-xs font-medium tracking-wider text-slate-400">OR</span>
          <div className={`h-px flex-1 ${dark ? "bg-slate-800" : "bg-slate-200"}`} />
        </div>

        <div className="mt-7">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label
                  htmlFor="name"
                  className="block text-xs font-semibold uppercase tracking-widest text-slate-500 mb-1.5"
                >
                  Full name
                </label>

                <div>
                  <input
                    id="name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter you name"
                    required
                    className={`w-full rounded-xl border px-3.5 py-3 text-sm outline-none transition focus:border-[#2d6a4f] focus:ring-4 focus:ring-[#2d6a4f]/15 ${dark ? "border-slate-700 bg-slate-800 text-slate-100" : "border-slate-300 bg-slate-50 text-slate-700"}`}
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block text-xs font-semibold uppercase tracking-widest text-slate-500 mb-1.5"
                >
                  Email
                </label>

                <div>
                  <input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    required
                    className={`w-full rounded-xl border px-3.5 py-3 text-sm outline-none transition focus:border-[#2d6a4f] focus:ring-4 focus:ring-[#2d6a4f]/15 ${dark ? "border-slate-700 bg-slate-800 text-slate-100" : "border-slate-300 bg-slate-50 text-slate-700"}`}
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="password"
                  className="block text-xs font-semibold uppercase tracking-widest text-slate-500 mb-1.5"
                >
                  Password
                </label>

                <div
                  className={`flex items-center rounded-xl border transition focus-within:border-[#2d6a4f] focus-within:ring-4 focus-within:ring-[#2d6a4f]/15 ${dark ? "border-slate-700 bg-slate-800" : "border-slate-300 bg-slate-50"}`}
                >
                  <Lock className="ml-3.5 w-4 h-4 text-slate-400 shrink-0" />

                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    required
                    minLength={6}
                    className={`min-w-0 flex-1 px-3 py-3 bg-transparent outline-none text-sm ${dark ? "text-slate-100" : "text-slate-700"}`}
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword((value) => !value)}
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                    className="mr-3.5 text-slate-400 hover:text-[#2d6a4f] transition-colors"
                  >
                    {showPassword ? (
                      <EyeOff className="w-4 h-4" />
                    ) : (
                      <Eye className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>

              {error && (
                <p
                  role="alert"
                  className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700"
                >
                  {error}
                </p>
              )}
              <button
                type="submit"
                className="w-full py-3.5 rounded-xl bg-[#2d6a4f] text-white text-sm font-bold tracking-wide shadow-lg shadow-[#2d6a4f]/30 hover:brightness-110 active:scale-[0.98] transition-all mt-1"
              >
                Create Account
              </button>
            </form>
          </div>

          <p className="text-center text-sm text-slate-500 mt-6">
            Already have an account?{" "}
            <Link
              to="/login"
              className={`font-semibold hover:underline underline-offset-2 ${dark ? "text-slate-200" : "text-[#1e2433]"}`}
            >
              Sign in
            </Link>
          </p>
        </div>
      </main>
    </div>
  );
};

export default Register;

import { Eye, EyeOff } from "lucide-react";
import { useState } from "react";
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom";
import Button from "../../components/common/Button.jsx";
import { messageFromError } from "../../api/http.js";
import { useAuth } from "../../hooks/useAuth.js";

export default function Login() {
  const { login, isAuthenticated } = useAuth();
  const [email, setEmail] = useState("admin@caretrack.com");
  const [password, setPassword] = useState("Admin123!");
  const [show, setShow] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  if (isAuthenticated) return <Navigate to="/dashboard" replace />;

  const submit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setError("");
    try {
      await login(email, password);
      navigate(location.state?.from || "/dashboard", { replace: true });
    } catch (err) {
      setError(messageFromError(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <main
      className="min-h-screen bg-cover bg-center text-white"
      style={{
        backgroundImage:
          "linear-gradient(110deg, rgba(15,34,42,.92) 0%, rgba(22,68,72,.74) 52%, rgba(15,34,42,.32) 100%), url(https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1800&q=80)",
      }}
    >
      <div className="min-h-screen w-full max-w-2xl bg-white/10 px-5 py-5 backdrop-blur-xl md:px-8 lg:w-1/2">
        <form
          onSubmit={submit}
          className="mx-auto flex min-h-[calc(100vh-2.5rem)] max-w-sm flex-col justify-center"
        >
          <h1 className="mb-10 text-4xl font-bold tracking-normal">Login</h1>
          <label className="mb-6 block">
            <span className="mb-2 block text-xs font-bold uppercase tracking-[0.25em] text-white/70">
              Email
            </span>
            <input
              className="auth-plain-input outline-none auth-compact-input w-full text-sm"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </label>
          <label className="mb-10 block">
            <span className="mb-2 block text-xs font-bold uppercase tracking-[0.25em] text-white/70">
              Password
            </span>
            <div className="relative">
              <input
                className="auth-plain-input outline-none auth-compact-input w-full pr-8 text-sm"
                type={show ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <button
                type="button"
                onClick={() => setShow((value) => !value)}
                className="absolute right-1 top-1/2 -translate-y-1/2 cursor-pointer text-white/75 hover:text-white"
              >
                {show ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </label>
          {error ? <p className="mb-3 text-sm font-bold text-rose-200">{error}</p> : null}
          <Button type="submit" disabled={loading} className="h-10 w-full text-sm">
            {loading ? "Checking..." : "Login"}
          </Button>
          <div className="mt-4 space-y-1.5 text-center text-sm text-white/70">
            <p>
              You are first time?{" "}
              <Link
                className="cursor-pointer font-bold text-white hover:text-cyan-100"
                to="/signup"
              >
                Sign up
              </Link>
            </p>
            <p>
              Forgot your password?{" "}
              <Link
                className="cursor-pointer font-bold text-white hover:text-cyan-100"
                to="/forgot-password"
              >
                Click here
              </Link>
            </p>
          </div>
        </form>
      </div>
    </main>
  );
}

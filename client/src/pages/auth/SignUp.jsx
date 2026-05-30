import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { authApi } from "../../api/authApi.js";
import { messageFromError } from "../../api/http.js";
import Button from "../../components/common/Button.jsx";
import { ROLES, roleLabels } from "../../utils/roles.js";

export default function SignUp() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const submit = async (event) => {
    event.preventDefault();
    setError("");
    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }
    setLoading(true);
    try {
      await authApi.register({ fullName, email, password, role });
      navigate("/login", { replace: true });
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
          <h1 className="mb-10 text-4xl font-bold tracking-normal">Sign up</h1>
          <label className="mb-6 block">
            <span className="mb-2 block text-xs font-bold uppercase tracking-[0.25em] text-white/70">
              Full name
            </span>
            <input
              className="auth-plain-input outline-none auth-compact-input w-full text-sm"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              required
            />
          </label>
          <label className="mb-6 block">
            <span className="mb-2 block text-xs font-bold uppercase tracking-[0.25em] text-white/70">
              Email
            </span>
            <input
              className="auth-plain-input outline-none auth-compact-input w-full text-sm"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </label>
          <label className="mb-6 block">
            <span className="mb-2 block text-xs font-bold uppercase tracking-[0.25em] text-white/70">
              Role
            </span>
            <select
              className="auth-plain-select auth-compact-select w-full text-sm outline-none"
              value={role}
              onChange={(e) => setRole(e.target.value)}
              required
            >
              <option value=""> </option>
              {Object.values(ROLES).map((value) => (
                <option key={value} value={value}>
                  {roleLabels[value]}
                </option>
              ))}
            </select>
          </label>
          <label className="mb-6 block">
            <span className="mb-2 block text-xs font-bold uppercase tracking-[0.25em] text-white/70">
              Password
            </span>
            <input
              className="auth-plain-input outline-none auth-compact-input w-full text-sm"
              type="password"
              minLength={8}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </label>
          <label className="mb-10 block">
            <span className="mb-2 block text-xs font-bold uppercase tracking-[0.25em] text-white/70">
              Confirm password
            </span>
            <input
              className="auth-plain-input outline-none auth-compact-input w-full text-sm"
              type="password"
              minLength={8}
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              required
            />
          </label>
          {error ? <p className="mb-3 text-sm font-bold text-rose-200">{error}</p> : null}
          <Button type="submit" disabled={loading} className="h-10 w-full text-sm">
            {loading ? "Creating..." : "Create account"}
          </Button>
          <p className="mt-4 text-center text-sm text-white/70">
            Already registered?{" "}
            <Link className="font-bold text-white hover:text-cyan-100" to="/login">
              Login
            </Link>
          </p>
        </form>
      </div>
    </main>
  );
}

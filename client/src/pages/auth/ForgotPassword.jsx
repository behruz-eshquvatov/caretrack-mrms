import { useState } from "react";
import { Link } from "react-router-dom";
import careTrackLogo from "../../../assets/logo.png";
import { authApi } from "../../api/authApi.js";
import { messageFromError } from "../../api/http.js";
import Button from "../../components/common/Button.jsx";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async (event) => {
    event.preventDefault();
    setError("");
    setResult(null);
    setLoading(true);
    try {
      setResult(await authApi.forgotPassword({ email }));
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
          <div className="mb-8 flex items-center gap-2.5">
            <img alt="CareTrack" className="size-10 rounded-xl object-cover" src={careTrackLogo} />
            <span className="text-2xl font-bold">CareTrack</span>
          </div>
          <h1 className="mb-6 text-4xl font-bold tracking-normal">Reset password</h1>
          <label className="mb-3 block">
            <span className="mb-2 block text-xs font-bold uppercase tracking-[0.25em] text-white/70">
              Email
            </span>
            <input
              className="auth-plain-input auth-compact-input w-full text-sm"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </label>
          {error ? <p className="mb-3 text-sm font-bold text-rose-200">{error}</p> : null}
          {result ? (
            <div className="mb-3 rounded-lg border border-white/15 bg-white/10 p-3 text-sm text-cyan-50">
              <p>{result.message}</p>
              {result.temporaryPassword ? (
                <p className="mt-2 font-bold">Temporary password: {result.temporaryPassword}</p>
              ) : null}
            </div>
          ) : null}
          <Button type="submit" disabled={loading} className="h-10 w-full text-sm">
            {loading ? "Sending..." : "Send temporary password"}
          </Button>
          <p className="mt-4 text-center text-sm text-white/70">
            Return to{" "}
            <Link className="font-bold text-white hover:text-cyan-100" to="/login">
              Login
            </Link>
          </p>
        </form>
      </div>
    </main>
  );
}

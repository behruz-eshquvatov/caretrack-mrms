import { Link } from "react-router-dom";
import Button from "../components/common/Button.jsx";

export default function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center bg-slate-950 text-white">
      <div className="text-center">
        <h1 className="text-5xl font-bold">404</h1>
        <p className="mt-2 text-white/60">Page not found.</p>
        <Link className="mt-6 inline-block" to="/dashboard">
          <Button>Go dashboard</Button>
        </Link>
      </div>
    </main>
  );
}

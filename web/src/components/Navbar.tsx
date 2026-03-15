import { Link, useLocation } from "react-router-dom";

export default function Navbar() {
  const location = useLocation();

  return (
    <div className="border-b bg-white">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-6">
        <div className="text-lg font-bold">ClaimFlow</div>
        <div className="flex gap-3">
          <Link
            to="/claims"
            className={`rounded px-3 py-1 ${
              location.pathname.startsWith("/claims") && location.pathname !== "/claims/new"
                ? "bg-blue-100 text-blue-700"
                : ""
            }`}
          >
            Claims
          </Link>
          <Link
            to="/notifications"
            className={`rounded px-3 py-1 ${
              location.pathname.startsWith("/notifications")
                ? "bg-blue-100 text-blue-700"
                : ""
            }`}
          >
            Notifications
          </Link>
          <Link
            to="/claims/new"
            className="rounded bg-blue-600 px-3 py-1 text-white"
          >
            New Claim
          </Link>
        </div>
      </div>
    </div>
  );
}

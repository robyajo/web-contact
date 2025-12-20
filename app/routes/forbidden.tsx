import { Link } from "react-router";
import type { Route } from "./+types/forbidden";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "403 - Forbidden" },
    { name: "description", content: "Access Denied" },
  ];
}

export default function Forbidden() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50 px-4 text-center">
      <div className="space-y-4">
        <h1 className="text-8xl font-bold text-red-500">403</h1>
        <h2 className="text-3xl font-semibold text-gray-800">Access Denied</h2>
        <p className="text-gray-600 max-w-md mx-auto">
          You do not have permission to access this page. Please contact your
          administrator if you believe this is a mistake.
        </p>
        <div className="pt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors"
          >
            Go back home
          </Link>
        </div>
      </div>
    </div>
  );
}

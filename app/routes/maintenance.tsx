import type { Route } from "./+types/maintenance";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "System Maintenance" },
    { name: "description", content: "We'll be back soon!" },
  ];
}

export default function Maintenance() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-amber-50 px-4 text-center">
      <div className="space-y-6">
        <div className="flex justify-center">
          <svg
            className="w-24 h-24 text-amber-500"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19.428 15.428a2 2 0 00-1.022-.547l-2.384-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"
            />
          </svg>
        </div>
        <h1 className="text-4xl font-bold text-gray-900">
          We'll be back soon!
        </h1>
        <p className="text-lg text-gray-600 max-w-lg mx-auto">
          Sorry for the inconvenience but we're performing some maintenance at the
          moment. We'll be back online shortly!
        </p>
        <div className="text-sm text-gray-500">
          &mdash; The Team
        </div>
      </div>
    </div>
  );
}

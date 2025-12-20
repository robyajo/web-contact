import type { Route } from "../+types/root";
import { Link } from "react-router";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Files Catchall" },
    { name: "description", content: "Demonstration of splat route" },
  ];
}

export async function loader({ params }: Route.LoaderArgs) {
  const { "*": splat } = params as unknown as { "*": string };
  return { splat };
}

export default function Files({ loaderData }: Route.ComponentProps) {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4">
      <h1 className="text-3xl font-bold mb-4">Files Route</h1>
      <p className="text-lg mb-6">
        You are viewing the path:{" "}
        <code className="bg-gray-200 px-2 py-1 rounded font-mono text-pink-600">
          {(loaderData as unknown as { splat: string })?.splat}
        </code>
      </p>
      <div className="bg-white shadow rounded-lg p-6 max-w-md w-full border">
        <h2 className="text-xl font-semibold mb-2">How this works</h2>
        <p className="text-gray-600 mb-4">
          This route captures everything after <code>/files/</code> using the{" "}
          <code>files/*</code> pattern.
        </p>
        <p className="text-sm text-gray-500">
          Try changing the URL to <code>/files/documents/report.pdf</code> or{" "}
          <code>/files/images/logo.png</code>
        </p>
      </div>
      <Link to="/" className="mt-8 text-blue-600 hover:text-blue-800 underline">
        Back to Home
      </Link>
    </div>
  );
}

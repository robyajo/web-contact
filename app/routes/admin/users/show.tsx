import { Link, useParams } from "react-router";
import type { Route } from "./+types/show";

export function meta() {
  const appName = import.meta.env.VITE_APP_NAME;
  return [
    { title: `${appName} | User Show` },
    { name: "description", content: "Detail pengguna" },
  ];
}
export async function loader({ params }: Route.LoaderArgs) {
  const { "*": splat } = params as unknown as { "*": string };
  return { splat };
}

export default function User({ loaderData }: Route.ComponentProps) {
  const user = (loaderData as unknown as { splat: string })?.splat.split(
    "/"
  )[3];
  return (
    <div className="p-4">
      <Link to="/" viewTransition>
        Go Back
      </Link>
      <h1 className="text-2xl font-bold">URL Splat: {user}</h1>
    </div>
  );
}

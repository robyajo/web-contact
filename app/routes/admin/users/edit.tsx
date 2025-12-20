import { Link, redirect, useParams } from "react-router";
import type { Route } from "./+types/show";

export function meta() {
  const appName = import.meta.env.VITE_APP_NAME;
  return [
    { title: `${appName} | User Edit` },
    { name: "description", content: "Edit pengguna" },
  ];
}
export async function loader({ params }: Route.LoaderArgs) {
  // Simulasi cek status API (ganti dengan fetch API yang sebenarnya nanti)
  // const response = await fetch("https://api.example.com/status");
  // const { isMaintenance } = await response.json();
  const isMaintenance = true; // Ubah ke true untuk tes maintenance

  if (isMaintenance) {
    throw redirect("/503");
  }

  const { "*": splat } = params as unknown as { "*": string };
  return { splat };
}

export default function User({ loaderData }: Route.ComponentProps) {
  const user = (loaderData as unknown as { splat: string })?.splat.split(
    "/"
  )[0];
  return (
    <div className="p-4">
      <Link to="/" viewTransition>
        Go Back
      </Link>
      <h1 className="text-2xl font-bold">URL Splat: {user}</h1>
    </div>
  );
}

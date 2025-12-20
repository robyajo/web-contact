import React from "react";

export function meta() {
  const appName = import.meta.env.VITE_APP_NAME;
  return [
    { title: `${appName} | Users` },
    { name: "description", content: "Daftar pengguna" },
  ];
}
export default function pageUser() {
  return <div>pageUser</div>;
}

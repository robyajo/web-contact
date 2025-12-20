import React from "react";
import { Outlet } from "react-router";

export default function authLayout() {
  return (
    <div>
      <Outlet />
    </div>
  );
}

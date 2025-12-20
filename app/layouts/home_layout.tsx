import React from "react";
import { NavbarHome } from "./home_navbar";
import { FooterHome } from "./home_footer";
import { Outlet } from "react-router";

export default function HomeLayout() {
  return (
    <div>
      <NavbarHome />
      <div>
        <main>
          <Outlet />
        </main>
      </div>
      <FooterHome />
    </div>
  );
}

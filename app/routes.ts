import {
  type RouteConfig,
  index,
  layout,
  route,
  prefix,
} from "@react-router/dev/routes";

export default [
  layout("./layouts/home_layout.tsx", [
    index("routes/home.tsx"),
    // Auth routes
    layout("./layouts/auth-layout.tsx", [
      route("login", "./routes/login.tsx"),
      route("signup", "./routes/signup.tsx"),
    ]),
  ]),
  layout("./layouts/admin-layout.tsx", [
    route("dashboard", "./routes/admin/dashboard.tsx"),
    ...prefix("users", [
      index("./routes/admin/users/index.tsx"),
      route("show/*", "./routes/admin/users/show.tsx"),
      route("edit/*", "./routes/admin/users/edit.tsx"),
    ]),
  ]),
  route("403", "./routes/forbidden.tsx"),
  route("503", "./routes/maintenance.tsx"),
  route("*", "./routes/catchall.tsx"),
] satisfies RouteConfig;

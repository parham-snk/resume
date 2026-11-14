import { index, route, type RouteConfig } from "@react-router/dev/routes";

export default [
  index("routes/home.tsx"),
  route("ps", "routes/ps.tsx"),
  route("call", "routes/call.tsx"),
] satisfies RouteConfig;

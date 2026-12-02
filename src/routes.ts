
import {
  type RouteConfig,
  index,
  route,
} from "@react-router/dev/routes";

export default [
  index("./routes/home.tsx"),
  route("about", "./routes/about.tsx"),
  route("work", "./routes/work.tsx"),
  route("contact", "./routes/contact.tsx"),
  route("blog", "./routes/blog.tsx"),
  route("blog/:slug", "./routes/blog-detail.tsx"),
  route("terms", "./routes/terms.tsx"),
  route("*", "./catchall.tsx"),
] satisfies RouteConfig;

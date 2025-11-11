import type { RouteConfig } from "@react-router/dev/routes";
import { 
    index,
    layout,
    route,
} from "@react-router/dev/routes";

export default [
    layout("layouts/sidebar.tsx", [
        index("routes/home.tsx"),
        route("contacts/:contactID", "routes/contact.tsx"),
        route(
            "contacts/:contactID/edit",
            "routes/edit-contact.tsx",
        ),
        route("contacts/:contactID/destroy",
            "routes/destroy-contact.tsx"),
    ]),
    route("about", "routes/about.tsx"),
] satisfies RouteConfig;

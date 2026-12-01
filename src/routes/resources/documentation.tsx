import { createFileRoute } from "@tanstack/react-router";
import { contentRouteOptions } from "@/lib/make-content-route";

export const Route = createFileRoute("/resources/documentation")({
  ...contentRouteOptions("resources-documentation"),
});

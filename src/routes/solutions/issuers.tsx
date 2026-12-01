import { createFileRoute } from "@tanstack/react-router";
import { contentRouteOptions } from "@/lib/make-content-route";

export const Route = createFileRoute("/solutions/issuers")({
  ...contentRouteOptions("solutions-issuers"),
});

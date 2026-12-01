import { createFileRoute } from "@tanstack/react-router";
import { contentRouteOptions } from "@/lib/make-content-route";

export const Route = createFileRoute("/technology/blockchain-infrastructure")({
  ...contentRouteOptions("tech-blockchain"),
});

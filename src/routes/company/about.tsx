import { createFileRoute } from "@tanstack/react-router";
import { AboutPage, aboutHead } from "../about";

export const Route = createFileRoute("/company/about")({
  component: AboutPage,
  head: aboutHead,
});
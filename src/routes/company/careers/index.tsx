import { createFileRoute } from "@tanstack/react-router";
import { CareersPage, careersHead } from "../../hiring";

export const Route = createFileRoute("/company/careers/")({
  component: CareersPage,
  head: careersHead,
});

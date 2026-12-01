import { createFileRoute } from "@tanstack/react-router";
import { ContactPage, contactHead } from "../contact";

export const Route = createFileRoute("/company/contact")({
  component: ContactPage,
  head: contactHead,
});
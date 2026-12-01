import { createFileRoute } from "@tanstack/react-router";
import LegalDraftPage from "@/components/legal/LegalDraftPage";

export const Route = createFileRoute("/legal/terms")({
  component: () => <LegalDraftPage draftId="terms" />,
  head: () => ({
    meta: [
      { title: "Terms of Service — RWA Hub" },
      { name: "description", content: "Terms of Service for the RWA Hub website." },
    ],
  }),
});
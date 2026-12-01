import { createFileRoute } from "@tanstack/react-router";
import LegalDraftPage from "@/components/legal/LegalDraftPage";

export const Route = createFileRoute("/legal/regulatory")({
  component: () => <LegalDraftPage draftId="regulatory" />,
  head: () => ({
    meta: [
      { title: "Regulatory Information — RWA Hub" },
      { name: "description", content: "Regulatory information for RWA Hub." },
    ],
  }),
});
import { createFileRoute } from "@tanstack/react-router";
import LegalDraftPage from "@/components/legal/LegalDraftPage";

export const Route = createFileRoute("/legal/risk-disclosure")({
  component: () => <LegalDraftPage draftId="risk-disclosure" />,
  head: () => ({
    meta: [
      { title: "Risk Disclosure — RWA Hub" },
      { name: "description", content: "Risk disclosure for RWA Hub." },
    ],
  }),
});
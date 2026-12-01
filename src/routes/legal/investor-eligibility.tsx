import { createFileRoute } from "@tanstack/react-router";
import LegalDraftPage from "@/components/legal/LegalDraftPage";

export const Route = createFileRoute("/legal/investor-eligibility")({
  component: () => <LegalDraftPage draftId="investor-eligibility" />,
  head: () => ({
    meta: [
      { title: "Investor Eligibility — RWA Hub" },
      { name: "description", content: "Investor eligibility information for RWA Hub." },
    ],
  }),
});
import { createFileRoute } from "@tanstack/react-router";
import LegalDraftPage from "@/components/legal/LegalDraftPage";

export const Route = createFileRoute("/legal/privacy")({
  component: () => <LegalDraftPage draftId="privacy" />,
  head: () => ({
    meta: [
      { title: "Privacy Policy — RWA Hub" },
      { name: "description", content: "Privacy Policy for the RWA Hub website." },
    ],
  }),
});
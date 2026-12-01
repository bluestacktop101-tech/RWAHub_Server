import { createFileRoute } from "@tanstack/react-router";
import LegalDraftPage from "@/components/legal/LegalDraftPage";

export const Route = createFileRoute("/legal/cookie-policy")({
  component: () => <LegalDraftPage draftId="cookie-policy" />,
  head: () => ({
    meta: [
      { title: "Cookie Policy — RWA Hub" },
      { name: "description", content: "Cookie Policy for the RWA Hub website." },
    ],
  }),
});
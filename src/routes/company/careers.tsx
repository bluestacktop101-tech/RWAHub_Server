import { createFileRoute, Outlet } from "@tanstack/react-router";

export const Route = createFileRoute("/company/careers")({
  component: CareersLayout,
});

function CareersLayout() {
  return <Outlet />;
}

import { createFileRoute, Outlet, redirect } from "@tanstack/react-router";

export const Route = createFileRoute("/technology")({
  beforeLoad: ({ location }) => {
    const path = location.pathname.replace(/\/$/, "") || "/";
    if (path === "/technology") {
      throw redirect({ to: "/technology/blockchain-infrastructure" });
    }
  },
  component: TechnologyLayout,
});

function TechnologyLayout() {
  return <Outlet />;
}
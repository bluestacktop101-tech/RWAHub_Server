import { createFileRoute } from "@tanstack/react-router";
import { LeadershipPage, leadershipHead } from "../team";

export const Route = createFileRoute("/company/leadership")({
  component: LeadershipPage,
  head: leadershipHead,
});
import { createServerFn } from "@tanstack/react-start";

import type { ApplyClientMeta } from "./apply-client-context";

type FilePayload = {
  name: string;
  type: string;
  base64: string;
};

export type SubmitJobApplicationInput = {
  documentReviewed: boolean;
  documentFeedback: string;
  position: string;
  fullName: string;
  email: string;
  phone: string;
  linkedin: string;
  portfolio: string;
  experienceAnswer: string;
  workLocation: string;
  resume: FilePayload;
  coverLetter: FilePayload | null;
  clientMeta: ApplyClientMeta;
};

export const submitJobApplication = createServerFn({ method: "POST" })
  .validator((data: SubmitJobApplicationInput) => data)
  .handler(async ({ data }) => {
    const { runSubmitJobApplication } = await import("./submit-job-application-handler.server");
    return runSubmitJobApplication(data);
  });
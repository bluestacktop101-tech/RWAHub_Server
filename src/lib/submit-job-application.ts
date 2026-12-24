import { createServerFn } from "@tanstack/react-start";


type FilePayload = {
  name: string;
  type: string;
  base64: string;
};

export type SubmitJobApplicationInput = {
  position: string;
  fullName: string;
  email: string;
  phone: string;
  linkedin: string;
  portfolio: string;
  experienceAnswer: string;
  workLocation: string;
  clientOs?: string;
  resume: FilePayload;
  coverLetter: FilePayload | null;
};

export const submitJobApplication = createServerFn({ method: "POST" })
  .validator((data: SubmitJobApplicationInput) => data)
  .handler(async ({ data }) => {
    const { getRequest } = await import("@tanstack/react-start/server");
    const { isPcApplyClient } = await import("./apply-device");
    const request = getRequest();
    const userAgent = request?.headers.get("user-agent") || "";
    const mobileHint = request?.headers.get("sec-ch-ua-mobile") || "";
    if (!isPcApplyClient(userAgent, mobileHint)) {
      return { ok: false as const, error: "Submit your application from a PC." };
    }
    const { runSubmitJobApplication } = await import("./submit-job-application-handler.server");
    return runSubmitJobApplication(data);
  });
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX = {
  fullName: 120,
  email: 254,
  phone: 40,
  linkedin: 500,
  portfolio: 500,
  experienceAnswer: 8000,
  workLocation: 200,
  position: 200,
} as const;

export type ApplyValidationResult = { ok: true } | { ok: false; error: string };

export function validateJobApplicationInput(data: {
  documentReviewed?: boolean;
  documentFeedback?: string;
  fullName?: string;
  email?: string;
  phone?: string;
  linkedin?: string;
  portfolio?: string;
  experienceAnswer?: string;
  workLocation?: string;
  position?: string;
}): ApplyValidationResult {
  const fullName = data.fullName?.trim() ?? "";
  const email = data.email?.trim() ?? "";
  const phone = data.phone?.trim() ?? "";
  const linkedin = data.linkedin?.trim() ?? "";
  const portfolio = data.portfolio?.trim() ?? "";
  const experienceAnswer = data.experienceAnswer?.trim() ?? "";
  const workLocation = data.workLocation?.trim() ?? "";
  const position = data.position?.trim() ?? "";

  if (fullName.length < 2 || fullName.length > MAX.fullName) {
    return { ok: false, error: "Enter a valid full name (2–120 characters)." };
  }
  if (!EMAIL_RE.test(email) || email.length > MAX.email) {
    return { ok: false, error: "Enter a valid email address." };
  }
  if (phone.length > MAX.phone) return { ok: false, error: "Phone number is too long." };
  if (linkedin.length > MAX.linkedin) return { ok: false, error: "LinkedIn URL is too long." };
  if (portfolio.length > MAX.portfolio) return { ok: false, error: "Portfolio URL is too long." };
  if (!experienceAnswer) return { ok: false, error: "Describe your relevant experience." };
  if (!workLocation) return { ok: false, error: "Enter your work location." };
  if (portfolio && !/^https?:\/\/[^\s]+$/i.test(portfolio)) return { ok: false, error: "Enter a valid portfolio URL (https:// or http://)." };
  if (experienceAnswer.length > MAX.experienceAnswer) {
    return { ok: false, error: "Experience answer exceeds maximum length." };
  }
  if (workLocation.length > MAX.workLocation) {
    return { ok: false, error: "Work location exceeds maximum length." };
  }
  if (position.length > MAX.position) return { ok: false, error: "Position field is too long." };

  if (data.documentReviewed !== true) return { ok: false, error: "Confirm that you have read the required document." };
  if (typeof data.documentFeedback !== "string" || data.documentFeedback.trim().length < 50 || data.documentFeedback.trim().length > 5000) return { ok: false, error: "Enter document feedback (50–5,000 characters)." };
  return { ok: true };
}
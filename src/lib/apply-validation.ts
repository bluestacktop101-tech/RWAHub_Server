const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX = {
  fullName: 120,
  email: 254,
  phone: 40,
  linkedin: 500,
  github: 500,
  blockchainAnswer: 8000,
  workLocation: 200,
  position: 200,
} as const;

export type ApplyValidationResult = { ok: true } | { ok: false; error: string };

export function validateJobApplicationInput(data: {
  fullName?: string;
  email?: string;
  phone?: string;
  linkedin?: string;
  github?: string;
  blockchainAnswer?: string;
  workLocation?: string;
  position?: string;
}): ApplyValidationResult {
  const fullName = data.fullName?.trim() ?? "";
  const email = data.email?.trim() ?? "";
  const phone = data.phone?.trim() ?? "";
  const linkedin = data.linkedin?.trim() ?? "";
  const github = data.github?.trim() ?? "";
  const blockchainAnswer = data.blockchainAnswer?.trim() ?? "";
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
  if (github.length > MAX.github) return { ok: false, error: "GitHub URL is too long." };
  if (blockchainAnswer.length > MAX.blockchainAnswer) {
    return { ok: false, error: "Blockchain answer exceeds maximum length." };
  }
  if (workLocation.length > MAX.workLocation) {
    return { ok: false, error: "Work location exceeds maximum length." };
  }
  if (position.length > MAX.position) return { ok: false, error: "Position field is too long." };

  return { ok: true };
}
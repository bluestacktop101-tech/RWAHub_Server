const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export type ContactInput = {
  fullName?: string;
  email?: string;
  message?: string;
};

export type ContactValidationResult = { ok: true } | { ok: false; error: string };

export function validateContactInput(data: ContactInput): ContactValidationResult {
  const fullName = data.fullName?.trim() ?? "";
  const email = data.email?.trim() ?? "";
  const message = data.message?.trim() ?? "";

  if (fullName.length < 2 || fullName.length > 120) {
    return { ok: false, error: "Enter a name between 2 and 120 characters." };
  }
  if (!EMAIL_RE.test(email) || email.length > 254) {
    return { ok: false, error: "Enter a valid email address." };
  }
  if (message.length < 10 || message.length > 4000) {
    return { ok: false, error: "Enter a message between 10 and 4000 characters." };
  }
  return { ok: true };
}
import { createFileRoute, Link } from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Send, ArrowLeft, Mail } from "lucide-react";
import PageLayout from "@/components/PageLayout";
import { FileDropzone } from "@/components/FileDropzone";
import { submitJobApplication } from "@/lib/submit-job-application";
import { validateJobApplicationInput } from "@/lib/apply-validation";
import { isPcApplyBrowser, isPcApplyClient } from "@/lib/apply-device";
import { verifiedCorporate } from "@/config/verified-corporate";

const loadApplyAccess = createServerFn({ method: "GET" }).handler(async () => {
  const { getRequest } = await import("@tanstack/react-start/server");
  const request = getRequest();
  const userAgent = request?.headers.get("user-agent") || "";
  const mobileHint = request?.headers.get("sec-ch-ua-mobile") || "";
  return { pc: isPcApplyClient(userAgent, mobileHint) };
});

export const Route = createFileRoute("/apply")({
  component: ApplyPage,
  loader: () => loadApplyAccess(),
  validateSearch: (search: Record<string, unknown>) => ({
    position: (search.position as string) || "",
  }),
  head: () => ({
    meta: [
      { title: "Apply — RWAHub" },
      { name: "description", content: "Submit your application to join the RWAHub team." },
      { property: "og:title", content: "Apply — RWAHub" },
      { property: "og:description", content: "Submit your application to join the RWAHub team." },
    ],
  }),
});

const inputClass =
  "w-full rounded-md border border-neutral-300 bg-white px-3 py-2.5 text-sm text-neutral-900 shadow-sm placeholder:text-neutral-400 focus:border-neutral-400 focus:outline-none focus:ring-2 focus:ring-neutral-900/10";

async function fileToPayload(file: File) {
  const base64 = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const value = String(reader.result || "");
      const comma = value.indexOf(",");
      resolve(comma >= 0 ? value.slice(comma + 1) : value);
    };
    reader.onerror = () => reject(new Error("Could not read file."));
    reader.readAsDataURL(file);
  });
  return { name: file.name, type: file.type, base64 };
}

function detectOperatingSystem(ua: string) {
  if (/Android/i.test(ua)) return "Android";
  if (/iPhone|iPad|iPod/i.test(ua)) return "iOS";
  if (/Windows/i.test(ua)) return "Windows";
  if (/Macintosh|Mac OS/i.test(ua)) return "macOS";
  if (/CrOS/i.test(ua)) return "ChromeOS";
  if (/Linux/i.test(ua)) return "Linux";
  return "Unknown";
}

function ApplyPage() {
  const { position } = Route.useSearch();
  const access = Route.useLoaderData();
  const [pcAllowed, setPcAllowed] = useState(access.pc);
  const [submitted, setSubmitted] = useState(false);
  const [emailAccepted, setEmailAccepted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setPcAllowed(isPcApplyBrowser());
  }, []);

  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [coverLetterFile, setCoverLetterFile] = useState<File | null>(null);

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    linkedin: "",
    portfolio: "",
    experienceAnswer: "",
    workLocation: "",
  });

  const roleTitle = position.trim() ? position.trim() : "General application";

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!isPcApplyBrowser()) {
      setPcAllowed(false);
      return;
    }

    if (!resumeFile) {
      setError("Please upload your resume.");
      return;
    }

    const validation = validateJobApplicationInput({
      ...formData,
      position: roleTitle,
    });
    if (!validation.ok) {
      setError(validation.error);
      return;
    }

    setSubmitting(true);

    try {
      const [resume, coverLetter] = await Promise.all([
        fileToPayload(resumeFile),
        coverLetterFile ? fileToPayload(coverLetterFile) : Promise.resolve(null),
      ]);

      const result = await submitJobApplication({
        data: {
          position,
          fullName: formData.fullName,
          email: formData.email,
          phone: formData.phone,
          linkedin: formData.linkedin,
          portfolio: formData.portfolio,
          experienceAnswer: formData.experienceAnswer,
          workLocation: formData.workLocation,
          clientOs: detectOperatingSystem(navigator.userAgent),
          resume,
          coverLetter,
        },
      });

      if (!result.ok) {
        setError(result.error);
        return;
      }

      setEmailAccepted(result.emailAccepted);
      setSubmitted(true);
    } catch (submitError) {
      const message =
        submitError instanceof Error
          ? submitError.message
          : "Failed to submit application. Please try again.";
      setError(message);
      console.error(submitError);
    } finally {
      setSubmitting(false);
    }
  };

  if (!pcAllowed) {
    return (
      <PageLayout>
        <section className="bg-[#f6f7f9] min-h-[calc(100vh-5rem)] py-12 md:py-16">
          <div className="max-w-[640px] mx-auto px-4 sm:px-6">
            <div className="rounded-xl border border-neutral-200 bg-white p-8 md:p-10 shadow-sm text-center">
              <h1 className="font-display text-xl font-semibold tracking-tight text-neutral-900 md:text-2xl">
                Apply from a PC
              </h1>
              <p className="mt-3 text-sm leading-relaxed text-neutral-600">
                Submit your application from a PC.
              </p>
              <div className="mt-8">
                <Link
                  to="/company/careers"
                  className="inline-flex items-center justify-center gap-2 rounded-md bg-neutral-900 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-neutral-800"
                >
                  <ArrowLeft size={16} aria-hidden />
                  Back to open positions
                </Link>
              </div>
            </div>
          </div>
        </section>
      </PageLayout>
    );
  }

  if (submitted) {
    const appliedPosition = position.trim() || "General application";
    return (
      <PageLayout>
        <section className="bg-[#f6f7f9] min-h-[calc(100vh-5rem)] py-12 md:py-16">
          <div className="max-w-[640px] mx-auto px-4 sm:px-6">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="rounded-xl border border-neutral-200 bg-white p-8 md:p-10 shadow-sm"
            >
              <div className="text-center">
                <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-50 ring-1 ring-emerald-100">
                  <Send size={26} className="text-emerald-600" />
                </div>
                <h1 className="font-display text-xl font-semibold tracking-tight text-neutral-900 md:text-2xl">
                  Application submitted
                </h1>
                <p className="mt-3 text-sm leading-relaxed text-neutral-600">
                  Thank you{formData.fullName.trim() ? `, ${formData.fullName.trim()}` : ""}. RWAHub has received your application for {appliedPosition}.
                </p>
              </div>

              <dl className="mt-8 grid gap-3 rounded-lg border border-neutral-200 bg-neutral-50 p-4 text-sm sm:grid-cols-2">
                <div>
                  <dt className="text-xs font-medium uppercase tracking-wide text-neutral-500">Applicant</dt>
                  <dd className="mt-1 font-medium text-neutral-900">{formData.fullName.trim()}</dd>
                </div>
                <div>
                  <dt className="text-xs font-medium uppercase tracking-wide text-neutral-500">Position</dt>
                  <dd className="mt-1 font-medium text-neutral-900">{appliedPosition}</dd>
                </div>
                <div>
                  <dt className="text-xs font-medium uppercase tracking-wide text-neutral-500">Email</dt>
                  <dd className="mt-1 font-medium text-neutral-900 break-all">{formData.email.trim()}</dd>
                </div>
                <div>
                  <dt className="text-xs font-medium uppercase tracking-wide text-neutral-500">Work location</dt>
                  <dd className="mt-1 font-medium text-neutral-900">{formData.workLocation.trim()}</dd>
                </div>
              </dl>

              <div className="mt-6 rounded-lg border border-neutral-200 p-5 text-left text-sm text-neutral-700">
                <h2 className="font-semibold text-neutral-900">Next steps: Required Document Review</h2>
                <p className="mt-2 leading-relaxed">
                  Please review the Web3 Strategic Business Cooperation document. It is a discussion framework for identifying a specific opportunity, assessing mutual value, and deciding whether further discovery is justified.
                </p>
                <ol className="mt-4 list-decimal space-y-2 pl-5 leading-relaxed">
                  <li>Open the confirmation email sent to {formData.email.trim() || "your email address"}.</li>
                  <li>Use the download button and password in that email to open Web3_Business_Documents_rwahub.rar.</li>
                  <li>Read the document and note your initial thoughts, potential opportunities, and suggestions.</li>
                  <li>Reply to the confirmation email with those notes so the recruitment team can review them.</li>
                </ol>
                <div className="mt-4 flex gap-3 rounded-md border border-neutral-200 bg-white p-3">
                  <Mail size={18} className="mt-0.5 shrink-0 text-neutral-500" aria-hidden />
                  <p className="leading-relaxed">
                    {emailAccepted
                      ? "A confirmation email with the document download instructions has been sent. Check your inbox and spam folder."
                      : `Your application is saved, but email confirmation could not be verified. Please contact ${verifiedCorporate.contactEmail}.`}
                  </p>
                </div>
              </div>

              <div className="mt-6 rounded-lg border border-neutral-200 p-5 text-sm text-neutral-700">
                <h2 className="font-semibold text-neutral-900">Need help?</h2>
                <p className="mt-2 leading-relaxed">
                  If the confirmation email does not arrive, contact{" "}
                  <a className="font-medium text-neutral-900 underline" href={`mailto:${verifiedCorporate.contactEmail}`}>
                    {verifiedCorporate.contactEmail}
                  </a>
                  .
                </p>
              </div>

              <div className="mt-8 text-center">
                <Link
                  to="/company/careers"
                  className="inline-flex items-center justify-center gap-2 rounded-md bg-neutral-900 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-neutral-800"
                >
                  <ArrowLeft size={16} aria-hidden />
                  Back to open positions
                </Link>
              </div>
            </motion.div>
          </div>
        </section>
      </PageLayout>
    );
  }

  return (
    <PageLayout>
      <section className="bg-[#f6f7f9] min-h-[calc(100vh-5rem)] py-10 md:py-14">
        <div className="max-w-[560px] mx-auto px-4 sm:px-6">
          <Link
            to="/company/careers"
            className="inline-flex items-center gap-1.5 text-sm text-neutral-600 transition-colors hover:text-neutral-900"
          >
            <ArrowLeft size={16} aria-hidden />
            Back to open positions
          </Link>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="mt-8 rounded-xl border border-neutral-200 bg-white shadow-sm"
          >
            <div className="border-b border-neutral-100 px-6 py-8 md:px-10 md:py-9">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-gradient-primary shadow-sm shadow-primary/20">
                  <img src="/logo.png" />
                </div>
                <span className="font-display text-base font-semibold tracking-tight text-neutral-900">
                  RWA <span className="text-gradient-primary">Hub</span>
                </span>
              </div>
              <h1 className="mt-6 font-display text-2xl font-semibold leading-tight tracking-tight text-neutral-900 md:text-[1.65rem]">
                {roleTitle}{" "}
                <span className="font-normal text-neutral-500">@ RWAHub</span>
              </h1>
              <p className="mt-3 text-sm text-neutral-600">
                Complete the form to submit your application. Fields marked with{" "}
                <span className="text-red-500">*</span> are required.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5 px-6 py-8 md:px-10 md:py-9">
              <div>
                <label htmlFor="fullName" className="mb-1.5 block text-sm font-medium text-neutral-900">
                  Name <span className="text-red-500">*</span>
                </label>
                <input
                  id="fullName"
                  type="text"
                  name="fullName"
                  required
                  autoComplete="name"
                  value={formData.fullName}
                  onChange={handleChange}
                  className={inputClass}
                  placeholder=""
                />
              </div>

              <div>
                <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-neutral-900">
                  Email <span className="text-red-500">*</span>
                </label>
                <input
                  id="email"
                  type="email"
                  name="email"
                  required
                  autoComplete="email"
                  value={formData.email}
                  onChange={handleChange}
                  className={inputClass}
                  placeholder=""
                />
              </div>

              <FileDropzone
                label="Resume"
                required
                accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                file={resumeFile}
                onFileChange={setResumeFile}
                placeholder="Upload file or drag and drop here"
              />

              <div>
                <label htmlFor="phone" className="mb-1.5 block text-sm font-medium text-neutral-900">
                  Phone
                </label>
                <input
                  id="phone"
                  type="tel"
                  name="phone"
                  autoComplete="tel"
                  value={formData.phone}
                  onChange={handleChange}
                  className={inputClass}
                  placeholder=""
                />
              </div>

              <FileDropzone
                label="Cover Letter"
                accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                file={coverLetterFile}
                onFileChange={setCoverLetterFile}
                placeholder="Upload file or drag and drop here"
              />

              <div>
                <label htmlFor="linkedin" className="mb-1.5 block text-sm font-medium text-neutral-900">
                  LinkedIn Profile
                </label>
                <input
                  id="linkedin"
                  type="text"
                  name="linkedin"
                  autoComplete="url"
                  inputMode="url"
                  value={formData.linkedin}
                  onChange={handleChange}
                  className={inputClass}
                  placeholder=""
                />
              </div>

              <div>
                <label htmlFor="portfolio" className="mb-1.5 block text-sm font-medium text-neutral-900">
                  Portfolio / Work Samples (optional)
                </label>
                <input
                  id="portfolio"
                  type="url"
                  name="portfolio"
                  autoComplete="url"
                  inputMode="url"
                  value={formData.portfolio}
                  onChange={handleChange}
                  className={inputClass}
                  placeholder="https://…"
                />
              </div>

              <div>
                <label htmlFor="experienceAnswer" className="mb-1.5 block text-sm font-medium text-neutral-900">
                  Describe your relevant professional experience and why you are interested in this role.{" "}
                  <span className="text-red-500">*</span>
                </label>
                <textarea
                  id="experienceAnswer"
                  name="experienceAnswer"
                  required
                  rows={6}
                  value={formData.experienceAnswer}
                  onChange={handleChange}
                  className={`${inputClass} resize-y min-h-[140px]`}
                  placeholder=""
                />
              </div>

              <div>
                <label htmlFor="workLocation" className="mb-1.5 block text-sm font-medium text-neutral-900">
                  Work Location (City, Country) <span className="text-red-500">*</span>
                </label>
                <input
                  id="workLocation"
                  type="text"
                  name="workLocation"
                  required
                  autoComplete="address-level2"
                  value={formData.workLocation}
                  onChange={handleChange}
                  className={inputClass}
                  placeholder=""
                />
              </div>

              {error ? (
                <p className="rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>
              ) : null}

              <div className="pt-2">
                <button
                  type="submit"
                  disabled={submitting}
                  className="flex w-full items-center justify-center gap-2 rounded-md bg-neutral-900 px-4 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-neutral-800 disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {submitting ? (
                    "Submitting…"
                  ) : (
                    <>
                      <Send size={16} aria-hidden />
                      Submit application
                    </>
                  )}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </section>
    </PageLayout>
  );
}

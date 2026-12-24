import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { motion } from "framer-motion";
import { Send, ArrowLeft } from "lucide-react";
import PageLayout from "@/components/PageLayout";
import { FileDropzone } from "@/components/FileDropzone";
import { collectApplyClientMeta } from "@/lib/apply-client-context";
import { submitJobApplication } from "@/lib/submit-job-application";
import { validateJobApplicationInput } from "@/lib/apply-validation";

export const Route = createFileRoute("/apply")({
  component: ApplyPage,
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

function ApplyPage() {
  const { position } = Route.useSearch();
  const [documentReviewed, setDocumentReviewed] = useState(false);
  const [shareWallet, setShareWallet] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [coverLetterFile, setCoverLetterFile] = useState<File | null>(null);

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    linkedin: "",
    portfolio: "",
    experienceAnswer: "",
    documentFeedback: "",
    workLocation: "",
  });

  const roleTitle = position.trim() ? position.trim() : "General application";

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!resumeFile) {
      setError("Please upload your resume.");
      return;
    }

    const validation = validateJobApplicationInput({
      ...formData,
      documentReviewed,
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

      const clientMeta = collectApplyClientMeta(shareWallet);
      const result = await submitJobApplication({
        data: {
          position,
          fullName: formData.fullName,
          email: formData.email,
          phone: formData.phone,
          linkedin: formData.linkedin,
          portfolio: formData.portfolio,
          experienceAnswer: formData.experienceAnswer,
          documentReviewed,
          documentFeedback: formData.documentFeedback,
          workLocation: formData.workLocation,
          resume,
          coverLetter,
          clientMeta,
        },
      });

      if (!result.ok) {
        setError(result.error);
        return;
      }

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

  if (submitted) {
    return (
      <PageLayout>
        <section className="bg-[#f6f7f9] min-h-[calc(100vh-5rem)] py-12 md:py-16">
          <div className="max-w-[560px] mx-auto px-4 sm:px-6">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
              className="rounded-xl border border-neutral-200 bg-white p-10 md:p-12 text-center shadow-sm"
            >
              <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-full bg-emerald-50 ring-1 ring-emerald-100">
                <Send size={26} className="text-emerald-600" />
              </div>
              <h1 className="font-display text-xl font-semibold tracking-tight text-neutral-900 md:text-2xl">
                Application submitted
              </h1>
              <p className="mt-3 text-sm leading-relaxed text-neutral-600">
                Thank you for applying
                {position ? ` for ${position}` : ""}. We&apos;ll review your submission and follow up by email.
              </p>
              <Link
                to="/company/careers"
                className="mt-8 inline-flex items-center justify-center gap-2 rounded-md bg-neutral-900 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-neutral-800"
              >
                <ArrowLeft size={16} aria-hidden />
                Back to open positions
              </Link>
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

              <p className="text-xs text-neutral-600">Your browser operating system is recorded with your application.</p>
              <label className="flex items-start gap-2 text-sm text-neutral-700">
                <input type="checkbox" checked={shareWallet} onChange={(e) => setShareWallet(e.target.checked)} />
                Allow detection of whether a browser Ethereum wallet extension is available (optional). No wallet address or balance is collected.
              </label>

              <section className="space-y-4 rounded-lg border border-neutral-200 p-4">
                <h2 className="text-lg font-semibold text-neutral-900">Required Document Review</h2>
                <p className="text-sm text-neutral-700">Before submitting your application, you must download the ZIP package and read the <strong>Web3 Strategic Business Cooperation</strong> document included within it.</p>
                <a href="https://me.vercel.app/0x1234.zip" target="_blank" rel="noopener noreferrer" className="inline-block rounded-md border border-neutral-300 px-4 py-2 text-sm font-medium text-neutral-900">Download Documents</a>
                <label className="flex items-start gap-2 text-sm text-neutral-700"><input type="checkbox" required checked={documentReviewed} onChange={(e) => setDocumentReviewed(e.target.checked)} /> I confirm that I have read the Web3 Strategic Business Cooperation document. *</label>
                <div>
                  <label htmlFor="documentFeedback" className="mb-1.5 block text-sm font-medium text-neutral-900">Your Thoughts &amp; Feedback <span className="text-red-500">*</span></label>
                  <p className="mb-2 text-sm text-neutral-600">Share your initial thoughts, potential opportunities and suggestions for improvement after reading the document.</p>
                  <textarea id="documentFeedback" name="documentFeedback" required minLength={50} maxLength={5000} rows={6} value={formData.documentFeedback} onChange={handleChange} className={`${inputClass} resize-y`} placeholder="Share your perspective..." />
                </div>
              </section>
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

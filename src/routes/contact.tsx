import { createFileRoute, redirect } from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";
import { motion } from "framer-motion";
import { useState } from "react";
import { Send, MapPin, Mail, Phone } from "lucide-react";
import PageLayout from "@/components/PageLayout";
import SectionHeader from "@/components/SectionHeader";
import { verifiedCorporate } from "@/config/verified-corporate";
import { validateContactInput } from "@/lib/contact-validation";
import { pageSeo } from "@/lib/seo";

const validateContactOnServer = createServerFn({ method: "POST" })
  .validator((data: { fullName: string; email: string; message: string }) => data)
  .handler(async ({ data }) => validateContactInput(data));

export function contactHead() {
  return pageSeo(
    "Contact — RWA Hub",
    "Contact the RWA Hub team regarding platform access, asset onboarding, compliance, or partnerships.",
  );
}

export function ContactPage() {
  const [error, setError] = useState<string | null>(null);
  const [sending, setSending] = useState(false);
  const [form, setForm] = useState({ fullName: "", email: "", message: "" });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    const clientCheck = validateContactInput(form);
    if (!clientCheck.ok) {
      setError(clientCheck.error);
      return;
    }
    setSending(true);
    try {
      const serverCheck = await validateContactOnServer({ data: form });
      if (!serverCheck.ok) {
        setError(serverCheck.error);
        return;
      }
      const subject = encodeURIComponent("RWA Hub website inquiry");
      const body = encodeURIComponent(`${form.fullName}\n${form.email}\n\n${form.message}`);
      window.location.href = `mailto:${verifiedCorporate.contactEmail}?subject=${subject}&body=${body}`;
    } catch {
      setError("The message could not be validated. Email the address shown on this page.");
    } finally {
      setSending(false);
    }
  };

  return (
    <PageLayout>
      <section className="section-padding">
        <div className="page-frame">
          <SectionHeader
            tag="Contact"
            title="Get in"
            highlight="Touch"
            description="For questions about platform access, asset onboarding, compliance, or partnerships, email the team at the address on this page."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Form */}
            <motion.form
              onSubmit={handleSubmit}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="p-8 rounded-xl bg-card border border-border space-y-5"
            >
              <div>
                <label htmlFor="contact-name" className="block text-sm text-muted-foreground mb-1.5">Full Name</label>
                <input
                  id="contact-name"
                  name="fullName"
                  type="text"
                  required
                  autoComplete="name"
                  value={form.fullName}
                  onChange={(event) => setForm((prev) => ({ ...prev, fullName: event.target.value }))}
                  className="w-full px-4 py-2.5 rounded-lg bg-secondary border border-border text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
                  placeholder=""
                />
              </div>
              <div>
                <label htmlFor="contact-email" className="block text-sm text-muted-foreground mb-1.5">Email</label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  value={form.email}
                  onChange={(event) => setForm((prev) => ({ ...prev, email: event.target.value }))}
                  className="w-full px-4 py-2.5 rounded-lg bg-secondary border border-border text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
                  placeholder=""
                />
              </div>
              <div>
                <label htmlFor="contact-message" className="block text-sm text-muted-foreground mb-1.5">Message</label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  value={form.message}
                  onChange={(event) => setForm((prev) => ({ ...prev, message: event.target.value }))}
                  className="w-full px-4 py-2.5 rounded-lg bg-secondary border border-border text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 resize-none"
                  placeholder=""
                />
              </div>
              {error ? (
                <p role="alert" className="text-sm text-destructive">
                  {error}
                </p>
              ) : (
                <p className="text-xs text-muted-foreground">
                  This opens your email application. The website does not store the message.
                </p>
              )}
              <button
                type="submit"
                disabled={sending}
                className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-gradient-primary text-primary-foreground font-medium text-sm hover:opacity-90 transition-opacity disabled:opacity-60"
              >
                <Send size={16} /> {sending ? "Checking…" : "Email the team"}
              </button>
            </motion.form>

            {/* Info */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="space-y-6"
            >
              <div className="p-6 rounded-xl bg-card border border-border flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center shrink-0">
                  <MapPin size={20} className="text-primary" />
                </div>
                <div>
                  <h3 className="font-display font-semibold text-foreground">Headquarters</h3>
                  <p className="text-muted-foreground text-sm mt-1">Miami, Florida, United States</p>
                </div>
              </div>
              <div className="p-6 rounded-xl bg-card border border-border flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center shrink-0">
                  <Mail size={20} className="text-primary" />
                </div>
                <div>
                  <h3 className="font-display font-semibold text-foreground">Email</h3>
                  <p className="text-muted-foreground text-sm mt-1">support@rwahubassets.com</p>
                </div>
              </div>
              <div className="p-6 rounded-xl bg-card border border-border flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center shrink-0">
                  <Phone size={20} className="text-primary" />
                </div>
                <div>
                  <h3 className="font-display font-semibold text-foreground">Phone</h3>
                  <p className="text-muted-foreground text-sm mt-1">+1 (908) 409-3770</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </PageLayout>
  );
}

export const Route = createFileRoute("/contact")({
  beforeLoad: () => {
    throw redirect({ to: "/company/contact" });
  },
});

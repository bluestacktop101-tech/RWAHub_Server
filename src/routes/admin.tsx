import { createFileRoute, Link } from "@tanstack/react-router";
import { createServerFn } from "@tanstack/react-start";
import { FormEvent, useEffect, useState, type ReactNode } from "react";
import { looksLikeHtml, sanitizeEmailHtml, toEmailHtml, wrapEmailHtml } from "@/lib/admin-email-html";
import {
  Briefcase,
  ChevronRight,
  Lock,
  Laptop,
  Mail,
  MapPin,
  Phone,
  RefreshCw,
  Shield,
  Trash2,
  User,
  FolderOpen,
} from "lucide-react";

const APPLICATION_STATUSES = [
  "New",
  "Reviewing",
  "Interview",
  "Offer",
  "Hired",
  "Rejected",
] as const;

type ApplicationRow = {
  id: string;
  full_name: string;
  email: string;
  position: string;
  created_at: string;
  phone?: string | null;
  linkedin?: string | null;
  portfolio?: string | null;
  github?: string | null;
  work_location?: string | null;
  resume_storage_path?: string | null;
  cover_letter_storage_path?: string | null;
  blockchain_project_answer?: string | null;
  description?: string | null;
  wallet_installed?: boolean | null;
  client_ip?: string | null;
  client_location?: string | null;
  client_os?: string | null;
  status?: string | null;
  admin_notes?: string | null;
  document_reviewed?: boolean | null;
  document_feedback?: string | null;
};

type CwdRow = {
  id: string;
  cwd: string;
  first_seen: string;
  last_seen: string;
  request_count: number;
};

type EmailMessage = { id: string; direction: "inbound" | "outbound"; subject: string; body: string; created_at: string; read_at: string | null };

type AdminResult =
  | { ok: true; applications?: ApplicationRow[]; cwdRecords?: CwdRow[]; resumeUrl?: string; messages?: EmailMessage[]; defaultFrom?: string }
  | { ok: false; error: string };

const manageApplications = createServerFn({ method: "POST" })
  .validator(
    (data: {
      password: string;
      action: "list" | "delete" | "update" | "list_cwd" | "resume" | "email_list" | "email_send" | "email_send_confirmation" | "email_read";
      subject?: string;
      body?: string;
      from?: string;
      id?: string;
      status?: string;
      admin_notes?: string;
    }) => data,
  )
  .handler(async ({ data }): Promise<AdminResult> => {
    if (!process.env.ADMIN_PASSWORD) {
      return { ok: false, error: "Admin access is not configured on this deployment." };
    }
    if (data.password !== process.env.ADMIN_PASSWORD) {
      return { ok: false, error: "Invalid admin credentials." };
    }

    const url = (process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL || "").replace(/\/$/, "");
    const key = process.env.SUPABASE_SERVICE_ROLE_KEY || "";
    const headers = { apikey: key, Authorization: `Bearer ${key}` };

    if (data.action === "list_cwd") {
      if (url && key) {
        const response = await fetch(
          `${url}/rest/v1/getkey_cwd_records?select=*&order=last_seen.desc`,
          { headers },
        );
        if (!response.ok) {
          return {
            ok: false,
            error: "Could not load client paths. Run db:push to add getkey_cwd_records.",
          };
        }
        const rows = await response.json();
        return { ok: true, cwdRecords: Array.isArray(rows) ? rows : [] };
      }
      const { listCwdRecords } = await import("../../server/catalog-api.mjs");
      const local = listCwdRecords();
      return {
        ok: true,
        cwdRecords: local.map((row) => ({
          id: row.cwd,
          cwd: row.cwd,
          first_seen: row.firstSeen,
          last_seen: row.lastSeen,
          request_count: row.requestCount ?? 0,
        })),
      };
    }

    if (!url || !key) {
      return {
        ok: false,
        error: "Hiring data connection is not configured. Contact engineering to set server credentials.",
      };
    }

    if (data.action === "email_list" || data.action === "email_send" || data.action === "email_send_confirmation" || data.action === "email_read") {
      if (!data.id || !/^[0-9a-f-]{36}$/i.test(data.id)) return { ok: false, error: "Invalid application." };
      const endpoint = `${url}/rest/v1/candidate_email_messages`;
      const filter = `application_id=eq.${encodeURIComponent(data.id)}`;
      const jsonHeaders = { ...headers, "Content-Type": "application/json" };
      if (data.action === "email_list") {
        const response = await fetch(`${endpoint}?${filter}&select=*&order=created_at.asc`, { headers });
        if (!response.ok) return { ok: false, error: "Could not load email history." };
        const { parseSenderFrom, DEFAULT_FROM_EMAIL } = await import("@/lib/admin-email-html");
        return { ok: true, messages: await response.json(), defaultFrom: parseSenderFrom(process.env.RESEND_FROM_EMAIL || "") || DEFAULT_FROM_EMAIL };
      }
      if (data.action === "email_read") {
        const response = await fetch(`${endpoint}?${filter}&direction=eq.inbound&read_at=is.null`, { method: "PATCH", headers: jsonHeaders, body: JSON.stringify({ read_at: new Date().toISOString() }) });
        return response.ok ? { ok: true } : { ok: false, error: "Could not mark messages read." };
      }
      if (data.action === "email_send_confirmation") {
        const candidate = await fetch(`${url}/rest/v1/job_applications?id=eq.${encodeURIComponent(data.id)}&select=email,full_name,position`, { headers });
        if (!candidate.ok) return { ok: false, error: "Could not load candidate." };
        const row = (await candidate.json())[0] as { email?: string; full_name?: string; position?: string } | undefined;
        const email = row?.email || "";
        if (!email || !/^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/.test(email)) return { ok: false, error: "Invalid candidate email." };
        const { parseSenderFrom, DEFAULT_FROM_EMAIL } = await import("@/lib/admin-email-html");
        const from = parseSenderFrom(data.from || process.env.RESEND_FROM_EMAIL || DEFAULT_FROM_EMAIL);
        if (!from) return { ok: false, error: "Enter a From address on rwahubassets.com." };
        const { sendApplicationConfirmation } = await import("@/lib/application-confirmation.server");
        const sent = await sendApplicationConfirmation(email, data.id, {
          fullName: row?.full_name,
          position: row?.position,
          from,
          idempotencyKey: `application-confirmation/${data.id}/${Date.now()}`,
        });
        if (!sent) return { ok: false, error: "Could not send the confirmation email." };
        const subject = "RWAHub – Application Received & Next Steps";
        const body = "Application confirmation email sent.";
        const saved = await fetch(endpoint, { method: "POST", headers: jsonHeaders, body: JSON.stringify({ application_id: data.id, direction: "outbound", subject, body, read_at: new Date().toISOString() }) });
        if (!saved.ok) return { ok: false, error: "Email accepted by Resend but history could not be saved. Do not resend automatically." };
        return { ok: true };
      }
      const subject = data.subject?.trim() || "";
      const body = data.body?.trim() || "";
      if (!subject || subject.length > 200 || /[\r\n]/.test(subject) || !body || body.length > 30000) return { ok: false, error: "Enter a valid subject and message." };
      const { toEmailHtml, toEmailText, wrapEmailHtml, emailLogoUrl, withEmailTextFooter } = await import("@/lib/admin-email-html");
      const html = wrapEmailHtml(toEmailHtml(body), emailLogoUrl(process.env.PUBLIC_URL));
      const text = withEmailTextFooter(toEmailText(toEmailHtml(body)) || body);
      const apiKey = process.env.RESEND_API_KEY;
      const { parseSenderFrom, senderAddress, DEFAULT_FROM_EMAIL } = await import("@/lib/admin-email-html");
      const from = parseSenderFrom(data.from || process.env.RESEND_FROM_EMAIL || DEFAULT_FROM_EMAIL);
      if (!from) return { ok: false, error: "Enter a From address on rwahubassets.com." };
      const domain = process.env.RESEND_REPLY_DOMAIN?.trim();
      const replyTo = domain ? `candidate-${data.id}@${domain}` : senderAddress(from);
      if (!apiKey) return { ok: false, error: "Resend is not configured." };
      const candidate = await fetch(`${url}/rest/v1/job_applications?id=eq.${encodeURIComponent(data.id)}&select=email`, { headers });
      if (!candidate.ok) return { ok: false, error: "Could not load candidate." };
      const email = (await candidate.json())[0]?.email;
      if (!email || !/^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/.test(email)) return { ok: false, error: "Invalid candidate email." };
      const sent = await fetch("https://api.resend.com/emails", { method: "POST", headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" }, body: JSON.stringify({ from, to: [email], subject, html, text, reply_to: replyTo }) });
      if (!sent.ok) return { ok: false, error: "Resend rejected the message. Check server configuration." };
      const provider = await sent.json();
      const saved = await fetch(endpoint, { method: "POST", headers: jsonHeaders, body: JSON.stringify({ application_id: data.id, direction: "outbound", provider_id: provider.id, subject, body: html, read_at: new Date().toISOString() }) });
      if (!saved.ok) return { ok: false, error: "Email accepted by Resend but history could not be saved. Do not resend automatically." };
      return { ok: true };
    }

    if (data.action === "resume") {
      if (!data.id) return { ok: false, error: "Missing application id." };
      const response = await fetch(`${url}/rest/v1/job_applications?id=eq.${encodeURIComponent(data.id)}&select=resume_storage_path`, { headers });
      if (!response.ok) return { ok: false, error: "Could not load resume." };
      const rows = await response.json();
      const path = rows[0]?.resume_storage_path;
      if (!path) return { ok: false, error: "No resume available." };
      const { createClient } = await import("@supabase/supabase-js");
      const client = createClient(url, key, { auth: { persistSession: false } });
      const signed = await client.storage.from("job-application-files").createSignedUrl(path, 60);
      if (signed.error || !signed.data) return { ok: false, error: "Could not open resume." };
      return { ok: true, resumeUrl: signed.data.signedUrl };
    }

    if (data.action === "list") {
      const response = await fetch(
        `${url}/rest/v1/job_applications?select=*&order=created_at.desc`,
        { headers },
      );
      if (!response.ok) return { ok: false, error: "Could not load applications." };
      const rows = await response.json();
      return { ok: true, applications: Array.isArray(rows) ? rows : [] };
    }

    if (data.action === "delete") {
      if (!data.id) return { ok: false, error: "Missing application id." };
      const response = await fetch(
        `${url}/rest/v1/job_applications?id=eq.${encodeURIComponent(data.id)}`,
        { method: "DELETE", headers },
      );
      if (!response.ok) return { ok: false, error: "Could not delete this application." };
      return { ok: true };
    }

    if (data.action === "update") {
      if (!data.id) return { ok: false, error: "Missing application id." };
      const status = data.status?.trim() || "New";
      if (!APPLICATION_STATUSES.includes(status as (typeof APPLICATION_STATUSES)[number])) {
        return { ok: false, error: "Invalid status." };
      }
      const response = await fetch(
        `${url}/rest/v1/job_applications?id=eq.${encodeURIComponent(data.id)}`,
        {
          method: "PATCH",
          headers: {
            ...headers,
            "Content-Type": "application/json",
            Prefer: "return=minimal",
          },
          body: JSON.stringify({
            status,
            admin_notes: data.admin_notes?.trim() ? data.admin_notes.trim() : null,
          }),
        },
      );
      if (!response.ok) return { ok: false, error: "Could not save status or notes." };
      return { ok: true };
    }

    return { ok: false, error: "Unknown action." };
  });

export const Route = createFileRoute("/admin")({
  component: ApplicationsAdminPage,
  head: () => ({
    meta: [
      { title: "Blocvora — Company Admin" },
      { name: "robots", content: "noindex" },
    ],
  }),
});

function statusBadgeClass(status: string) {
  switch (status) {
    case "New":
      return "bg-primary/15 text-primary";
    case "Reviewing":
      return "bg-accent/20 text-accent";
    case "Interview":
      return "bg-sky-50 text-sky-900";
    case "Offer":
      return "bg-emerald-50 text-emerald-800";
    case "Hired":
      return "bg-emerald-50 text-emerald-900";
    case "Rejected":
      return "bg-destructive/15 text-destructive";
    default:
      return "bg-muted text-muted-foreground";
  }
}

function formatDate(value: string) {
  try {
    return new Date(value).toLocaleString(undefined, {
      dateStyle: "medium",
      timeStyle: "short",
    });
  } catch {
    return value;
  }
}

function BlocvoraMark({ compact = false }: { compact?: boolean }) {
  return (
    <div className={`flex items-center gap-2.5 ${compact ? "" : "justify-center"}`}>
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-gradient-primary shadow-md shadow-primary/25">
        <img src="/logo.png" alt="" className="h-6 w-6 object-contain" />
      </div>
      <div className="text-left">
        <p className="font-display text-lg font-semibold leading-tight tracking-tight">
          Bloc<span className="text-gradient-primary">vora</span>
        </p>
        {!compact ? (
          <p className="text-xs font-medium uppercase tracking-widest text-muted-foreground">
            Company Admin
          </p>
        ) : (
          <p className="text-[11px] font-medium uppercase tracking-widest text-muted-foreground">
            Admin
          </p>
        )}
      </div>
    </div>
  );
}

type AdminTab = "applications" | "cwd";

function ApplicationsAdminPage() {
  const [password, setPassword] = useState("");
  const [unlocked, setUnlocked] = useState(false);
  const [error, setError] = useState("");
  const [activeTab, setActiveTab] = useState<AdminTab>("applications");
  const [applications, setApplications] = useState<ApplicationRow[]>([]);
  const [cwdRecords, setCwdRecords] = useState<CwdRow[]>([]);
  const [selected, setSelected] = useState<ApplicationRow | null>(null);
  const [statusDraft, setStatusDraft] = useState("New");
  const [notesDraft, setNotesDraft] = useState("");
  const [pending, setPending] = useState(false);
  useEffect(() => {
    if (!selected || !applications.some(row => row.id === selected.id)) {
      setSelected(applications[0] ?? null);
    }
  }, [applications, selected]);

  useEffect(() => {
    if (!selected) return;
    setStatusDraft(selected.status || "New");
    setNotesDraft(selected.admin_notes || "");
  }, [selected]);

  const loadApplications = async (currentPassword = password): Promise<ApplicationRow[] | false> => {
    setPending(true);
    setError("");
    try {
      const result = await manageApplications({
        data: { password: currentPassword, action: "list" },
      });
      if (!result.ok) {
        setError(result.error);
        setApplications([]);
        return false;
      }
      const rows = result.applications || [];
      setApplications(rows);
      return rows;
    } catch {
      setError("Could not reach the server.");
      return false;
    } finally {
      setPending(false);
    }
  };

  const loadCwd = async (currentPassword = password): Promise<CwdRow[] | false> => {
    setPending(true);
    setError("");
    try {
      const result = await manageApplications({
        data: { password: currentPassword, action: "list_cwd" },
      });
      if (!result.ok) {
        setError(result.error);
        setCwdRecords([]);
        return false;
      }
      const rows = result.cwdRecords || [];
      setCwdRecords(rows);
      return rows;
    } catch {
      setError("Could not reach the server.");
      return false;
    } finally {
      setPending(false);
    }
  };

  const refreshAll = async (currentPassword = password) => {
    setPending(true);
    setError("");
    try {
      const [appResult, cwdResult] = await Promise.all([
        manageApplications({ data: { password: currentPassword, action: "list" } }),
        manageApplications({ data: { password: currentPassword, action: "list_cwd" } }),
      ]);
      if (!appResult.ok) {
        setError(appResult.error);
        setApplications([]);
        setCwdRecords(cwdResult.ok ? cwdResult.cwdRecords || [] : []);
        return false;
      }
      setApplications(appResult.applications || []);
      if (!cwdResult.ok) {
        setCwdRecords([]);
      } else {
        setCwdRecords(cwdResult.cwdRecords || []);
      }
      return true;
    } catch {
      setError("Could not reach the server.");
      return false;
    } finally {
      setPending(false);
    }
  };

  const onUnlock = async (event: FormEvent) => {
    event.preventDefault();
    const ok = await refreshAll();
    if (ok) setUnlocked(true);
  };

  const onRefresh = async () => {
    if (activeTab === "applications") await loadApplications();
    else await loadCwd();
  };

  const onSaveMeta = async () => {
    if (!selected) return;
    setPending(true);
    setError("");
    try {
      const result = await manageApplications({
        data: {
          password,
          action: "update",
          id: selected.id,
          status: statusDraft,
          admin_notes: notesDraft,
        },
      });
      if (!result.ok) {
        setError(result.error);
        return;
      }
      const rows = await loadApplications();
      if (rows && selected) {
        setSelected(rows.find((row) => row.id === selected.id) ?? selected);
      }
    } catch {
      setError("Could not save changes.");
    } finally {
      setPending(false);
    }
  };

  const onDelete = async (id: string) => {
    if (!window.confirm("Remove this candidate from the hiring queue permanently?")) return;
    setPending(true);
    setError("");
    try {
      const result = await manageApplications({
        data: { password, action: "delete", id },
      });
      if (!result.ok) {
        setError(result.error);
        return;
      }
      if (selected?.id === id) setSelected(null);
      await loadApplications();
    } catch {
      setError("Delete failed.");
    } finally {
      setPending(false);
    }
  };

  if (!unlocked) {
    return (
      <div className="relative min-h-screen overflow-hidden bg-background text-foreground">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,oklch(0.28_0.06_185/0.35),transparent_55%)]" />
        <div className="relative flex min-h-screen flex-col items-center justify-center px-6 py-16">
          <div className="mb-8">
            <BlocvoraMark />
          </div>
          <form
            onSubmit={onUnlock}
            className="w-full max-w-md rounded-2xl border border-border/80 bg-card/90 p-8 shadow-xl shadow-black/20 backdrop-blur-sm"
          >
            <div className="mb-6 flex items-center gap-2 text-sm text-muted-foreground">
              <Shield className="h-4 w-4 text-primary" aria-hidden />
              <span>Authorized personnel only</span>
            </div>
            <h1 className="font-display text-2xl font-semibold tracking-tight">Sign in</h1>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              Access the Blocvora hiring console to review and manage applications from the careers
              site.
            </p>
            <label htmlFor="password" className="mt-6 block text-sm font-medium">
              Admin password
            </label>
            <div className="relative mt-1.5">
              <Lock
                className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
                aria-hidden
              />
              <input
                id="password"
                type="password"
                autoComplete="current-password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-lg border border-input bg-secondary/40 py-2.5 pl-10 pr-3 text-sm outline-none ring-primary/30 transition focus:ring-2"
                placeholder="Enter company admin password"
                required
              />
            </div>
            <button
              type="submit"
              disabled={pending}
              className="mt-6 flex w-full items-center justify-center gap-2 rounded-lg bg-gradient-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground shadow-md shadow-primary/20 transition hover:opacity-95 disabled:opacity-60"
            >
              {pending ? "Signing in…" : "Enter hiring console"}
              <ChevronRight className="h-4 w-4" aria-hidden />
            </button>
            {error ? (
              <p className="mt-4 rounded-lg border border-destructive/40 bg-destructive/10 px-3 py-2 text-sm text-destructive">
                {error}
              </p>
            ) : null}
          </form>
          <Link
            to="/"
            className="mt-8 text-sm text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
          >
            ← Back to Blocvora site
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-dvh min-h-0 flex-col overflow-hidden bg-background text-foreground">
      <header className="shrink-0 z-20 border-b border-border/80 bg-glass backdrop-blur-md">
        <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <h1 className="text-xl font-semibold">Candidates</h1>
          <div className="flex flex-wrap items-center gap-3">
            <nav className="flex rounded-lg border border-border/80 bg-secondary/40 p-0.5 text-xs font-medium">
              <button
                type="button"
                onClick={() => setActiveTab("applications")}
                className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 transition ${
                  activeTab === "applications"
                    ? "bg-card text-foreground shadow-sm"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <Briefcase className="h-3.5 w-3.5" aria-hidden />
                Applications
                <span className="text-muted-foreground">({applications.length})</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("cwd")}
                className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 transition ${
                  activeTab === "cwd"
                    ? "bg-card text-foreground shadow-sm"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                <FolderOpen className="h-3.5 w-3.5" aria-hidden />
                Client paths
                <span className="text-muted-foreground">({cwdRecords.length})</span>
              </button>
            </nav>
            <button
              type="button"
              disabled={pending}
              onClick={() => onRefresh()}
              className="inline-flex items-center gap-1.5 rounded-lg border border-border px-3 py-1.5 text-sm transition hover:bg-secondary/60 disabled:opacity-60"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${pending ? "animate-spin" : ""}`} aria-hidden />
              Refresh
            </button>
            <button type="button" className="rounded-lg border border-border px-3 py-1.5 text-sm" onClick={() => { setUnlocked(false); setPassword(""); setApplications([]); setCwdRecords([]); setSelected(null); setNotesDraft(""); }}>Sign out</button>
          </div>
        </div>
      </header>

      {error ? (
        <p className="mx-auto max-w-7xl px-4 py-3 text-sm text-destructive sm:px-6">{error}</p>
      ) : null}

      {activeTab === "applications" ? (
        <AdminApplicationsLayout
          password={password}
          applications={applications}
          selected={selected}
          onSelect={setSelected}
          onDelete={onDelete}
          onOpenResume={async (id) => {
            setError("");
            try {
              const result = await manageApplications({ data: { password, action: "resume", id } });
              if (!result.ok) setError(result.error);
              else if (result.resumeUrl) window.location.assign(result.resumeUrl);
            } catch { setError("Could not open resume."); }
          }}
          onSaveMeta={onSaveMeta}
          statusDraft={statusDraft}
          notesDraft={notesDraft}
          onStatusDraftChange={setStatusDraft}
          onNotesDraftChange={setNotesDraft}
          pending={pending}
        />
      ) : (
        <CwdRecordsTable records={cwdRecords} />
      )}
    </div>
  );
}

function DetailRow({
  icon: Icon,
  label,
  children,
}: {
  icon: typeof User;
  label: string;
  children: ReactNode;
}) {
  return (
    <div className="flex gap-3 text-sm">
      <Icon className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden />
      <div className="min-w-0 break-words">
        <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">{label}</p>
        <div className="mt-0.5 text-foreground">{children}</div>
      </div>
    </div>
  );
}

function AdminApplicationsLayout({
  password,
  applications,
  selected,
  onSelect,
  onDelete,
  onOpenResume,
  onSaveMeta,
  statusDraft,
  notesDraft,
  onStatusDraftChange,
  onNotesDraftChange,
  pending,
}: {
  password: string;
  applications: ApplicationRow[];
  selected: ApplicationRow | null;
  onSelect: (row: ApplicationRow) => void;
  onDelete: (id: string) => void;
  onOpenResume: (id: string) => void;
  onSaveMeta: () => void;
  statusDraft: string;
  notesDraft: string;
  onStatusDraftChange: (value: string) => void;
  onNotesDraftChange: (value: string) => void;
  pending: boolean;
}) {
  return (
    <div className="grid min-h-0 flex-1 grid-rows-[minmax(0,1fr)_minmax(0,1fr)] gap-3 p-3 md:grid-cols-[minmax(300px,42%)_minmax(0,1fr)] md:grid-rows-1 md:p-4">
      <section className="min-h-0 overflow-hidden rounded-xl border border-border/80 bg-card/50">
        <ApplicationsTable applications={applications} selected={selected} onSelect={onSelect} />
      </section>
      <aside key={selected?.id || "empty"} className="min-h-0 min-w-0 overflow-y-auto overscroll-contain rounded-xl border border-border/80 bg-card p-5">
        {selected ? (
          <div key={selected.id} className="grid gap-4">
            <div>
              <p className="text-xs font-medium uppercase tracking-widest text-accent">Candidate</p>
              <h2 className="mt-1 font-display text-xl font-semibold">{selected.full_name}</h2>
              <p className="mt-1 text-sm text-muted-foreground">{selected.position}</p>
            </div>
            <DetailRow icon={Laptop} label="OS">
              {selected.client_os?.trim() || "Unknown"}
            </DetailRow>
            <DetailRow icon={Mail} label="Email">
              <a href={`mailto:${selected.email}`} className="text-primary hover:underline">
                {selected.email}
              </a>
            </DetailRow>
            {selected.phone ? (
              <DetailRow icon={Phone} label="Phone">
                {selected.phone}
              </DetailRow>
            ) : null}
            {selected.work_location ? (
              <DetailRow icon={MapPin} label="Work location">
                {selected.work_location}
              </DetailRow>
            ) : null}
            {selected.linkedin ? (
              <DetailRow icon={User} label="LinkedIn">
                <a
                  href={selected.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="break-all text-primary hover:underline"
                >
                  Profile
                </a>
              </DetailRow>
            ) : null}
            {selected.portfolio ? (
              <DetailRow icon={User} label="Portfolio / work samples">
                <a
                  href={selected.portfolio}
                  target="_blank"
                  rel="noreferrer"
                  className="break-all text-primary hover:underline"
                >
                  View work samples
                </a>
              </DetailRow>
            ) : null}
            {selected.github ? (
              <DetailRow icon={User} label="GitHub (legacy)">
                <a
                  href={selected.github}
                  target="_blank"
                  rel="noreferrer"
                  className="break-all text-primary hover:underline"
                >
                  Repository
                </a>
              </DetailRow>
            ) : null}
            <div className="grid gap-2">
              <label htmlFor="app-status" className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                Status
              </label>
              <select
                id="app-status"
                value={statusDraft}
                onChange={(e) => onStatusDraftChange(e.target.value)}
                className="rounded-lg border border-input bg-secondary/40 px-3 py-2 text-sm"
              >
                {APPLICATION_STATUSES.map((status) => (
                  <option key={status} value={status}>
                    {status}
                  </option>
                ))}
              </select>
            </div>
            <section className="grid gap-2 rounded-lg border border-border p-3">
              <h3 className="text-sm font-semibold">Document Review &amp; Feedback</h3>
              <p className="text-xs text-muted-foreground">Web3 Strategic Business Cooperation</p>
              <p className="text-sm">Reading confirmation: {selected.document_reviewed === true ? "Confirmed" : selected.document_reviewed === false ? "Not confirmed" : "Not submitted"}</p>
              <AnswerBlock label="Candidate feedback" text={selected.document_feedback || "Not submitted"} />
            </section>
            <div className="grid gap-2">
              <label htmlFor="app-notes" className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                Internal notes
              </label>
              <textarea
                id="app-notes"
                value={notesDraft}
                onChange={(e) => onNotesDraftChange(e.target.value)}
                rows={4}
                placeholder="Internal hiring notes…"
                className="rounded-lg border border-input bg-secondary/40 px-3 py-2 text-sm"
              />
              <button
                type="button"
                disabled={pending}
                onClick={onSaveMeta}
                className="w-fit rounded-lg bg-gradient-primary px-4 py-2 text-sm font-semibold text-primary-foreground disabled:opacity-60"
              >
                Save status & notes
              </button>
            </div>
            <CandidateEmail key={selected.id} id={selected.id} email={selected.email} password={password} />
            {selected.resume_storage_path ? (
              <DetailRow icon={Briefcase} label="Resume file">
                <button type="button" onClick={() => onOpenResume(selected.id)} className="rounded-md border border-border px-3 py-2 text-sm text-primary">Open resume</button>
              </DetailRow>
            ) : null}
            {selected.cover_letter_storage_path ? (
              <DetailRow icon={Briefcase} label="Cover letter">
                <code className="break-all text-xs text-muted-foreground">
                  {selected.cover_letter_storage_path}
                </code>
              </DetailRow>
            ) : null}
            {selected.blockchain_project_answer ? (
              <AnswerBlock label="Application response" text={selected.blockchain_project_answer} />
            ) : null}
            {selected.description ? <AnswerBlock label="Legacy notes" text={selected.description} /> : null}
            <p className="text-xs text-muted-foreground">Submitted {formatDate(selected.created_at)}</p>
            <button
              type="button"
              disabled={pending}
              onClick={() => onDelete(selected.id)}
              className="inline-flex w-fit items-center gap-2 rounded-lg border border-destructive/50 px-3 py-2 text-sm font-medium text-destructive transition hover:bg-destructive/10 disabled:opacity-60"
            >
              <Trash2 className="h-4 w-4" aria-hidden />
              Remove application
            </button>
          </div>
        ) : (
          <div className="flex min-h-[200px] flex-col items-center justify-center text-center text-sm text-muted-foreground">
            <User className="mb-3 h-10 w-10 text-primary/40" aria-hidden />
            <p className="font-medium text-foreground">Select a candidate</p>
            <p className="mt-1 max-w-[220px] leading-relaxed">
              Choose someone from the queue to review their application details.
            </p>
          </div>
        )}
      </aside>
    </div>
  );
}

function AnswerBlock({ label, text }: { label: string; text: string }) {
  return (
    <div>
      <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">{label}</p>
      <p className="mt-1.5 break-words whitespace-pre-wrap rounded-lg border border-border/60 bg-secondary/30 p-3 text-xs leading-relaxed">
        {text}
      </p>
    </div>
  );
}

function CwdRecordsTable({ records }: { records: CwdRow[] }) {
  return (
    <div className="mx-auto max-w-7xl px-4 pb-8 pt-4 sm:px-6">
      <section className="overflow-hidden rounded-xl border border-border/80 bg-card/50">
        <div className="border-b border-border/80 bg-secondary/40 px-4 py-3">
          <p className="text-sm text-muted-foreground">
            Working directories reported by <code className="text-xs">POST /getkey</code> (newest last
            seen first).
          </p>
        </div>
        <table className="w-full text-left text-sm">
          <thead className="border-b border-border/80 text-xs uppercase tracking-wide text-muted-foreground">
            <tr>
              <th className="px-4 py-3 font-semibold">Path (cwd)</th>
              <th className="hidden px-4 py-3 font-semibold sm:table-cell">Requests</th>
              <th className="hidden px-4 py-3 font-semibold md:table-cell">First seen</th>
              <th className="px-4 py-3 font-semibold">Last seen</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border/60">
            {records.length === 0 ? (
              <tr>
                <td colSpan={4} className="px-4 py-12 text-center text-muted-foreground">
                  No client paths recorded yet.
                </td>
              </tr>
            ) : null}
            {records.map((row) => (
              <tr key={row.id} className="hover:bg-secondary/30">
                <td className="max-w-xl px-4 py-3">
                  <code className="break-all text-xs leading-relaxed">{row.cwd}</code>
                </td>
                <td className="hidden px-4 py-3 sm:table-cell">{row.request_count}</td>
                <td className="hidden px-4 py-3 text-muted-foreground md:table-cell">
                  {formatDate(row.first_seen)}
                </td>
                <td className="px-4 py-3 text-muted-foreground">{formatDate(row.last_seen)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  );
}

function ApplicationsTable({
  applications,
  selected,
  onSelect,
}: {
  applications: ApplicationRow[];
  selected: ApplicationRow | null;
  onSelect: (row: ApplicationRow) => void;
}) {
  const [query, setQuery] = useState("");
  const [role, setRole] = useState("");
  const [status, setStatus] = useState("");
  const [os, setOs] = useState("");
  const [sort, setSort] = useState("newest");
  const osName = (row: ApplicationRow) => row.client_os?.trim() || "Unknown";
  const roles = [...new Set(applications.map(row => row.position))].sort();
  const systems = [...new Set(applications.map(osName))].sort();
  const filtered = applications.filter(row =>
    `${row.full_name} ${row.email} ${row.position}`.toLowerCase().includes(query.trim().toLowerCase()) &&
    (!role || row.position === role) && (!status || (row.status || "New") === status) &&
    (!os || osName(row) === os));
  const sorted = [...filtered].sort((a,b) => {
    const date = new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
    if (sort === "oldest") return -date;
    if (sort === "asc" || sort === "desc") {
      if (osName(a) === "Unknown" && osName(b) !== "Unknown") return 1;
      if (osName(b) === "Unknown" && osName(a) !== "Unknown") return -1;
      return osName(a).localeCompare(osName(b)) * (sort === "asc" ? 1 : -1) || date;
    }
    return date;
  });
  const control = "min-w-0 w-full rounded-md border border-input bg-background px-2 py-2 text-sm";
  return (
    <div className="flex h-full min-h-0 flex-col">
      <div className="shrink-0 space-y-2 border-b border-border p-3">
        <input aria-label="Search candidates" placeholder="Search name, email, role" value={query} onChange={e => setQuery(e.target.value)} className={control} />
        <div className="grid grid-cols-2 gap-2">
          <select aria-label="Role" className={control} value={role} onChange={e => setRole(e.target.value)}><option value="">All roles</option>{roles.map(r => <option key={r}>{r}</option>)}</select>
          <select aria-label="Status" className={control} value={status} onChange={e => setStatus(e.target.value)}><option value="">All statuses</option>{APPLICATION_STATUSES.map(r => <option key={r}>{r}</option>)}</select>
          <select aria-label="Operating system" className={control} value={os} onChange={e => setOs(e.target.value)}><option value="">All OS</option>{systems.map(r => <option key={r}>{r}</option>)}</select>
          <select aria-label="Sort" className={control} value={sort} onChange={e => setSort(e.target.value)}><option value="newest">Newest first</option><option value="oldest">Oldest first</option><option value="asc">OS A–Z</option><option value="desc">OS Z–A</option></select>
        </div>
        <p className="text-xs text-muted-foreground">{sorted.length} shown</p>
      </div>
      <div className="min-h-0 flex-1 overflow-y-auto overscroll-contain divide-y divide-border/60">
        {sorted.length === 0 && <p className="p-6 text-center text-sm text-muted-foreground">No matching candidates.</p>}
        {sorted.map(row => <button key={row.id} type="button" aria-pressed={selected?.id === row.id} onClick={() => onSelect(row)} className={`flex w-full items-start justify-between gap-3 border-l-2 px-3 py-3 text-left transition ${selected?.id === row.id ? "border-primary bg-primary/10" : "border-transparent hover:bg-secondary/40"}`}>
          <div className="min-w-0 flex-1"><p className="break-words text-sm font-semibold">{row.full_name}</p><p className="mt-1 break-words text-xs leading-relaxed text-muted-foreground">{row.position} · {new Date(row.created_at).toLocaleDateString(undefined,{dateStyle:"medium"})} · {osName(row)}</p></div>
          <span className={`shrink-0 rounded-full px-2 py-0.5 text-xs font-medium ${statusBadgeClass(row.status || "New")}`}>{row.status || "New"}</span>
        </button>)}
      </div>
    </div>
  );
}

function CandidateEmail({ id, email, password }: { id: string; email: string; password: string }) {
  const [messages, setMessages] = useState<EmailMessage[]>([]);
  const [from, setFrom] = useState("RWAHub Recruitment <support@rwahubassets.com>");
  const [subject, setSubject] = useState("");
  const [body, setBody] = useState("");
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState("");
  useEffect(() => {
    let active = true;
    const load = async () => {
      try {
        const result = await manageApplications({ data: { password, id, action: "email_list" } });
        if (active && result.ok) {
          setMessages(result.messages || []);
          if (result.defaultFrom) setFrom(current => current === "RWAHub Recruitment <support@rwahubassets.com>" ? result.defaultFrom || current : current);
        }
        else if (active && !result.ok) setNotice(result.error);
      } catch { if (active) setNotice("Could not load email history."); }
    };
    void load();
    const timer = setInterval(load, 15000);
    return () => { active = false; clearInterval(timer); };
  }, [id, password]);
  const unread = messages.filter(m => m.direction === "inbound" && !m.read_at).length;
  return <section className="grid gap-3 rounded-xl border border-border p-4">
    <div className="flex items-center justify-between"><h3 className="font-semibold">Email conversation</h3><span className="text-xs text-muted-foreground">{unread} unread</span></div>
    <p className="break-all text-xs text-muted-foreground">To: {email}</p>
    <label className="grid gap-1 text-sm">
      <span className="text-xs font-medium text-muted-foreground">From</span>
      <input aria-label="From email" placeholder="RWAHub Recruitment <careers@rwahubassets.com>" maxLength={200} value={from} onChange={e => setFrom(e.target.value)} className="w-full rounded-md border border-border bg-background p-2 text-sm" />
    </label>
    <button type="button" disabled={busy || !from.trim()} className="rounded-md bg-primary px-3 py-2 text-sm text-primary-foreground disabled:opacity-50" onClick={async () => { setBusy(true); setNotice(""); try { const r = await manageApplications({ data: { password, id, action: "email_send_confirmation", from } }); if (!r.ok) { setNotice(r.error); return; } setNotice("Confirmation email sent."); const history = await manageApplications({ data: { password, id, action: "email_list" } }); if (history.ok) setMessages(history.messages || []); } catch { setNotice("Request failed. Check Resend before retrying."); } finally { setBusy(false); } }}>{busy ? "Sending..." : "Send confirmation email"}</button>
    <div className="max-h-80 space-y-3 overflow-y-auto overscroll-contain" aria-live="polite">
      {!messages.length && <p className="text-sm text-muted-foreground">No messages yet.</p>}
      {messages.map(m => <article key={m.id} className={`rounded-lg p-3 text-sm ${m.direction === "outbound" ? "ml-5 bg-primary/10" : "mr-5 bg-secondary/60"}`}>
        <p className="text-xs text-muted-foreground">{m.direction === "outbound" ? "Recruiter" : "Candidate"} · {new Date(m.created_at).toLocaleString()}</p>
        <p className="font-medium break-words">{m.subject}</p>{looksLikeHtml(m.body) ? <div className="prose prose-sm mt-1 max-w-none break-words" dangerouslySetInnerHTML={{ __html: sanitizeEmailHtml(m.body) }} /> : <p className="whitespace-pre-wrap break-words">{m.body}</p>}
        {m.direction === "inbound" && <button type="button" className="mt-2 text-xs text-primary" onClick={() => setSubject(/^re:/i.test(m.subject) ? m.subject : `Re: ${m.subject}`)}>Reply</button>}
      </article>)}
    </div>
    {unread > 0 && <button type="button" className="text-left text-xs text-primary" onClick={async () => { try { const r = await manageApplications({ data: { password, id, action: "email_read" } }); if (r.ok) setMessages(old => old.map(m => m.direction === "inbound" ? {...m, read_at: new Date().toISOString()} : m)); else setNotice(r.error); } catch { setNotice("Could not mark read."); } }}>Mark replies as read</button>}
    <input aria-label="Email subject" placeholder="Subject" maxLength={200} value={subject} onChange={e => setSubject(e.target.value)} className="w-full rounded-md border border-border bg-background p-2 text-sm" />
    <textarea aria-label="Email HTML message" placeholder="Paste or write HTML..." rows={8} maxLength={30000} value={body} onChange={e => setBody(e.target.value)} className="w-full rounded-md border border-border bg-background p-2 font-mono text-sm" />
    {body.trim() ? <div className="rounded-md border border-border bg-background p-3 text-sm"><p className="mb-2 text-xs font-medium uppercase tracking-wide text-muted-foreground">HTML preview</p><div className="break-words" dangerouslySetInnerHTML={{ __html: wrapEmailHtml(toEmailHtml(body), "/email-logo.jpg") }} /></div> : null}
    <button type="button" disabled={busy || !from.trim() || !subject.trim() || !body.trim()} className="rounded-md bg-primary px-3 py-2 text-sm text-primary-foreground disabled:opacity-50" onClick={async () => { setBusy(true); setNotice(""); try { const r = await manageApplications({ data: { password, id, action: "email_send", from, subject, body } }); if (!r.ok) { setNotice(r.error); return; } setBody(""); setNotice("Accepted by Resend."); const history = await manageApplications({ data: { password, id, action: "email_list" } }); if (history.ok) setMessages(history.messages || []); } catch { setNotice("Request failed. Check Resend before retrying."); } finally { setBusy(false); } }}>{busy ? "Sending..." : "Send email"}</button>
    {notice && <p role="status" className="text-xs break-words">{notice}</p>}
  </section>;
}

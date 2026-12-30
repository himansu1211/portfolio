"use client";

import { useEffect, useRef, useState } from "react";
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  Send,
} from "lucide-react";
import { FloatingTechBackground } from "@/components/FloatingTechBackground";
import { Reveal } from "@/components/Reveal";
import { SectionHeader } from "@/components/SectionHeader";
import { PROFILE } from "@/data/profile";
import { buildMailtoFallback, contactSchema } from "@/lib/validation";

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
  company: string;
}

type SubmitFeedback =
  | { kind: "idle" }
  | { kind: "success"; text: string }
  | {
      kind: "unconfigured";
      text: string;
      mailtoUrl: string;
    }
  | { kind: "error"; text: string };

export function ContactSection() {
  const startedAtRef = useRef<number | null>(null);
  useEffect(() => {
    startedAtRef.current = Date.now();
  }, []);
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    subject: "",
    message: "",
    company: "",
  });
  const [fieldErrors, setFieldErrors] = useState<
    Partial<Record<keyof FormState, string>>
  >({});
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<SubmitFeedback>({ kind: "idle" });
  const [copiedEmail, setCopiedEmail] = useState(false);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Clipboard API unavailable in restricted contexts; mailto link remains accessible.
    }
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setFieldErrors({});
    setFeedback({ kind: "idle" });

    const parsed = contactSchema.safeParse({
      ...form,
      startedAt: startedAtRef.current ?? undefined,
    });

    if (!parsed.success) {
      const nextErrors: Partial<Record<keyof FormState, string>> = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as keyof FormState | undefined;
        if (key && !nextErrors[key]) {
          nextErrors[key] = issue.message;
        }
      }
      setFieldErrors(nextErrors);
      setFeedback({
        kind: "error",
        text: "Please check the highlighted fields before sending.",
      });
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      const data = await res.json();

      if (res.ok && data.ok) {
        setFeedback({
          kind: "success",
          text: data.message || "Your message has been delivered successfully.",
        });
        setForm({
          name: "",
          email: "",
          subject: "",
          message: "",
          company: "",
        });
        startedAtRef.current = Date.now();
        return;
      }

      if (res.status === 503 && data.configured === false) {
        setFeedback({
          kind: "unconfigured",
          text:
            data.error ||
            "Direct server email delivery is not configured in this preview environment.",
          mailtoUrl:
            data.mailtoUrl || buildMailtoFallback(PROFILE.email, parsed.data),
        });
        return;
      }

      setFeedback({
        kind: "error",
        text:
          data.error ||
          "Could not submit the form right now. Please write directly via email.",
      });
    } catch {
      setFeedback({
        kind: "error",
        text: "Network error while submitting. You can email himansuk1211@gmail.com directly.",
      });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[#111318] py-20 text-white sm:py-24"
    >
      <FloatingTechBackground variant="dark" />
      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <SectionHeader
            index="10"
            label="Contact"
            title="Let's build something dependable together."
            description="Open to software engineering internships and freelance web or Python builds. Reach out directly or send a message below."
            tone="dark"
          />
        </Reveal>

        <div className="mt-12 grid gap-10 lg:grid-cols-12">
          {/* Direct contact links */}
          <Reveal className="space-y-4 lg:col-span-5" delay={0.05}>
            <div className="rounded-xl border border-white/10 bg-[#191C23] p-5">
              <div className="flex items-center justify-between gap-3">
                <span className="inline-flex items-center gap-2 text-xs font-medium text-[#A1A6B3]">
                  <Mail className="h-4 w-4 text-[#647FEA]" />
                  Direct Email
                </span>
                <button
                  type="button"
                  onClick={copyEmail}
                  className="inline-flex items-center gap-1 rounded border border-white/15 px-2 py-1 text-xs text-[#C8CDD8] transition-colors hover:border-[#647FEA] hover:text-white"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-3 w-3 text-emerald-400" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" />
                      Copy
                    </>
                  )}
                </button>
              </div>
              <a
                href={PROFILE.mailto}
                className="mt-2 block break-all font-heading text-lg font-medium text-white transition-colors hover:text-[#647FEA]"
              >
                {PROFILE.email}
              </a>
            </div>

            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between rounded-xl border border-white/10 bg-[#191C23] p-5 transition-colors hover:border-[#647FEA]/60"
            >
              <div>
                <p className="inline-flex items-center gap-2 text-xs font-medium text-[#A1A6B3]">
                  <Github className="h-4 w-4 text-[#647FEA]" />
                  GitHub
                </p>
                <p className="mt-1.5 font-heading text-base font-medium text-white">
                  github.com/{PROFILE.githubHandle}
                </p>
              </div>
              <ExternalLink className="h-4 w-4 text-[#A1A6B3]" />
            </a>

            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between rounded-xl border border-white/10 bg-[#191C23] p-5 transition-colors hover:border-[#8974C9]/60"
            >
              <div>
                <p className="inline-flex items-center gap-2 text-xs font-medium text-[#A1A6B3]">
                  <Linkedin className="h-4 w-4 text-[#8974C9]" />
                  LinkedIn
                </p>
                <p className="mt-1.5 font-heading text-base font-medium text-white">
                  {PROFILE.name}
                </p>
              </div>
              <ExternalLink className="h-4 w-4 text-[#A1A6B3]" />
            </a>
          </Reveal>

          {/* Validated Contact Form */}
          <Reveal className="lg:col-span-7" delay={0.1}>
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-2xl border border-white/10 bg-[#191C23] p-6 sm:p-8"
            >
              {/* Honeypot spam trap */}
              <div className="sr-only" aria-hidden="true">
                <label htmlFor="contact-company">Company</label>
                <input
                  id="contact-company"
                  name="company"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={form.company}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, company: e.target.value }))
                  }
                />
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-sm font-medium text-[#C8CDD8]"
                  >
                    Your name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    value={form.name}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, name: e.target.value }))
                    }
                    placeholder="Alex Morgan"
                    className="mt-2 w-full rounded-lg border border-white/15 bg-[#111318] px-3.5 py-2.5 text-sm text-white placeholder:text-[#737780] focus:border-[#647FEA] focus:outline-none"
                  />
                  {fieldErrors.name && (
                    <p className="mt-1.5 text-xs text-rose-400">
                      {fieldErrors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-sm font-medium text-[#C8CDD8]"
                  >
                    Email address
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    value={form.email}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, email: e.target.value }))
                    }
                    placeholder="alex@company.com"
                    className="mt-2 w-full rounded-lg border border-white/15 bg-[#111318] px-3.5 py-2.5 text-sm text-white placeholder:text-[#737780] focus:border-[#647FEA] focus:outline-none"
                  />
                  {fieldErrors.email && (
                    <p className="mt-1.5 text-xs text-rose-400">
                      {fieldErrors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-subject"
                  className="block text-sm font-medium text-[#C8CDD8]"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  value={form.subject}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, subject: e.target.value }))
                  }
                  placeholder="Software Engineering Internship / Freelance Project"
                  className="mt-2 w-full rounded-lg border border-white/15 bg-[#111318] px-3.5 py-2.5 text-sm text-white placeholder:text-[#737780] focus:border-[#647FEA] focus:outline-none"
                />
                {fieldErrors.subject && (
                  <p className="mt-1.5 text-xs text-rose-400">
                    {fieldErrors.subject}
                  </p>
                )}
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-message"
                  className="block text-sm font-medium text-[#C8CDD8]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  value={form.message}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, message: e.target.value }))
                  }
                  placeholder="Share details about the role, timeline, or project scope..."
                  className="mt-2 w-full rounded-lg border border-white/15 bg-[#111318] px-3.5 py-2.5 text-sm text-white placeholder:text-[#737780] focus:border-[#647FEA] focus:outline-none"
                />
                {fieldErrors.message && (
                  <p className="mt-1.5 text-xs text-rose-400">
                    {fieldErrors.message}
                  </p>
                )}
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-4">
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#647FEA] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#526de0] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <Send className="h-4 w-4" />
                  {submitting ? "Sending..." : "Send Message"}
                </button>

                <span className="text-xs text-[#A1A6B3]">
                  Validated server-side · Direct reply to {PROFILE.email}
                </span>
              </div>

              {feedback.kind === "success" && (
                <div
                  role="status"
                  className="mt-5 flex items-start gap-2.5 rounded-lg border border-emerald-500/30 bg-emerald-500/10 p-3.5 text-sm text-emerald-200"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                  <span>{feedback.text}</span>
                </div>
              )}

              {feedback.kind === "error" && (
                <div
                  role="alert"
                  className="mt-5 flex items-start gap-2.5 rounded-lg border border-rose-500/30 bg-rose-500/10 p-3.5 text-sm text-rose-200"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
                  <span>{feedback.text}</span>
                </div>
              )}

              {feedback.kind === "unconfigured" && (
                <div
                  role="status"
                  className="mt-5 space-y-3 rounded-lg border border-[#647FEA]/40 bg-[#647FEA]/10 p-4 text-sm text-[#DCE2FB]"
                >
                  <div className="flex items-start gap-2.5">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#647FEA]" />
                    <p>{feedback.text}</p>
                  </div>
                  <div className="flex flex-wrap gap-2.5 pl-6">
                    <a
                      href={feedback.mailtoUrl}
                      className="inline-flex items-center gap-1.5 rounded-md bg-[#647FEA] px-3.5 py-1.5 text-xs font-medium text-white hover:bg-[#526de0]"
                    >
                      <Mail className="h-3.5 w-3.5" />
                      Open Pre-filled Email
                    </a>
                    <button
                      type="button"
                      onClick={copyEmail}
                      className="inline-flex items-center gap-1.5 rounded-md border border-white/20 px-3 py-1.5 text-xs font-medium text-white hover:bg-white/10"
                    >
                      <Copy className="h-3.5 w-3.5" />
                      Copy {PROFILE.email}
                    </button>
                  </div>
                </div>
              )}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

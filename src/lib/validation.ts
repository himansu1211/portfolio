import { z } from "zod";

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter at least 2 characters for your name.")
    .max(100, "Name must be 100 characters or fewer."),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address.")
    .max(160, "Email address is too long."),
  subject: z
    .string()
    .trim()
    .min(3, "Please add a short subject (at least 3 characters).")
    .max(140, "Subject must be 140 characters or fewer."),
  message: z
    .string()
    .trim()
    .min(10, "Please share at least 10 characters about the role or project.")
    .max(2500, "Message must be 2,500 characters or fewer."),
  company: z.string().max(120).optional().default(""),
  startedAt: z.number().optional(),
});

export type ContactPayload = z.infer<typeof contactSchema>;

export function isLikelySpam(payload: ContactPayload, now = Date.now()): string | null {
  if (payload.company && payload.company.trim().length > 0) {
    return "Submission blocked by spam check.";
  }
  if (
    typeof payload.startedAt === "number" &&
    Number.isFinite(payload.startedAt) &&
    now - payload.startedAt < 1200
  ) {
    return "Please take a moment before submitting the form.";
  }
  return null;
}

export function buildMailtoFallback(
  toEmail: string,
  payload: Pick<ContactPayload, "name" | "email" | "subject" | "message">
): string {
  const subject = `[Portfolio] ${payload.subject} — ${payload.name}`;
  const body = `${payload.message}\n\n---\nFrom: ${payload.name} (${payload.email})`;
  return `mailto:${toEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

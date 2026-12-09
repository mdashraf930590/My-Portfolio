"use client";

import { useState } from "react";
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { ScrollReveal } from "./ScrollReveal";
import { SectionHeader } from "./SectionHeader";

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

export function ContactSection() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [status, setStatus] = useState<
    | { kind: "idle" }
    | { kind: "sent"; detail: string }
    | { kind: "mailto-fallback"; detail: string; mailtoHref: string }
    | { kind: "error"; detail: string }
  >({ kind: "idle" });

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (name.trim().length < 2) {
      next.name = "Please enter your name (at least 2 characters).";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = "Please enter a valid email address.";
    }
    if (subject.trim().length < 3) {
      next.subject = "Please provide a brief subject.";
    }
    if (message.trim().length < 10) {
      next.message = "Please include a message (at least 10 characters).";
    }
    return next;
  };

  const buildMailtoHref = () => {
    const body = `Name: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`;
    return `mailto:${PROFILE.email}?subject=${encodeURIComponent(
      subject.trim()
    )}&body=${encodeURIComponent(body)}`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validate();
    setErrors(validation);
    if (Object.keys(validation).length > 0) return;

    setSubmitting(true);
    setStatus({ kind: "idle" });

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          subject: subject.trim(),
          message: message.trim(),
        }),
      });

      const data = (await res.json()) as {
        delivered?: boolean;
        configured?: boolean;
        message?: string;
      };

      if (res.ok && data.delivered) {
        setStatus({
          kind: "sent",
          detail: data.message || "Your message has been delivered.",
        });
        setName("");
        setEmail("");
        setSubject("");
        setMessage("");
      } else if (data.configured === false) {
        setStatus({
          kind: "mailto-fallback",
          detail:
            data.message ||
            "No automated email provider key is configured on this deployment. Your message is validated—click below to send it directly via your email client.",
          mailtoHref: buildMailtoHref(),
        });
      } else {
        setStatus({
          kind: "error",
          detail:
            data.message ||
            "Unable to submit form right now. Please email directly.",
        });
      }
    } catch {
      setStatus({
        kind: "mailto-fallback",
        detail:
          "Network unavailable for automated relay. Use your email client below to send directly.",
        mailtoHref: buildMailtoHref(),
      });
    } finally {
      setSubmitting(false);
    }
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      // Clipboard fallback ignored if blocked
    }
  };

  return (
    <section id="contact" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="08 · Contact"
          title="Let's Build Intelligent Systems"
          description="Available for AI/ML Engineer, Data Scientist, and Applied Generative AI research or engineering roles."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Direct Verified Channels */}
          <ScrollReveal className="lg:col-span-5 space-y-5">
            <div className="glass-panel rounded-3xl p-6 sm:p-8 space-y-6">
              <div>
                <h3 className="text-xl font-bold text-slate-900">
                  Direct Channels
                </h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                  Reach out for technical interviews, healthcare AI research
                  collaborations, or full-stack ML engineering opportunities.
                </p>
              </div>

              <div className="space-y-3.5">
                <div className="flex items-center justify-between gap-3 rounded-2xl border border-slate-200 bg-slate-50/80 p-4">
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 border border-blue-200 text-blue-600">
                      <Mail className="h-4 w-4" aria-hidden="true" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[11px] font-mono uppercase tracking-wider text-slate-500">
                        Email
                      </p>
                      <a
                        href={`mailto:${PROFILE.email}`}
                        className="text-sm font-medium text-slate-900 hover:text-blue-700 truncate block"
                      >
                        {PROFILE.email}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={copyEmail}
                    aria-label="Copy email address"
                    className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-600 hover:text-slate-900 hover:border-blue-300 transition-colors"
                  >
                    {copiedEmail ? (
                      <Check className="h-4 w-4 text-emerald-600" />
                    ) : (
                      <Copy className="h-4 w-4" />
                    )}
                  </button>
                </div>

                <div className="flex items-center gap-3.5 rounded-2xl border border-slate-200 bg-slate-50/80 p-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 border border-blue-200 text-blue-600">
                    <Phone className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-[11px] font-mono uppercase tracking-wider text-slate-500">
                      Phone
                    </p>
                    <a
                      href={`tel:${PROFILE.phone.replace(/\s+/g, "")}`}
                      className="text-sm font-medium text-slate-900 hover:text-blue-700"
                    >
                      {PROFILE.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-3.5 rounded-2xl border border-slate-200 bg-slate-50/80 p-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 border border-blue-200 text-blue-600">
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-[11px] font-mono uppercase tracking-wider text-slate-500">
                      Location
                    </p>
                    <p className="text-sm font-medium text-slate-900">
                      {PROFILE.location}
                    </p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-2">
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 hover:border-blue-400 px-4 py-2.5 text-xs sm:text-sm font-medium text-slate-800 shadow-xs transition-all"
                >
                  <Linkedin className="h-4 w-4 text-blue-600" aria-hidden="true" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 hover:border-blue-400 px-4 py-2.5 text-xs sm:text-sm font-medium text-slate-800 shadow-xs transition-all"
                >
                  <Github className="h-4 w-4 text-blue-600" aria-hidden="true" />
                  <span>GitHub</span>
                </a>
              </div>
            </div>
          </ScrollReveal>

          {/* Right: Validated Contact Form */}
          <ScrollReveal delay={0.08} className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="glass-panel rounded-3xl p-6 sm:p-8 space-y-5"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-mono font-semibold uppercase tracking-wider text-slate-600 mb-2"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Dr. / Recruiter Name"
                    className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none"
                  />
                  {errors.name && (
                    <p className="mt-1.5 text-xs text-rose-600">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-mono font-semibold uppercase tracking-wider text-slate-600 mb-2"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@organization.com"
                    className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none"
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs text-rose-600">{errors.email}</p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-mono font-semibold uppercase tracking-wider text-slate-600 mb-2"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="AI/ML Engineer Role · Research Collaboration"
                  className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none"
                />
                {errors.subject && (
                  <p className="mt-1.5 text-xs text-rose-600">{errors.subject}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-mono font-semibold uppercase tracking-wider text-slate-600 mb-2"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share details about the role, research project, or technical challenge..."
                  className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none resize-y"
                />
                {errors.message && (
                  <p className="mt-1.5 text-xs text-rose-600">{errors.message}</p>
                )}
              </div>

              {/* Honest submission feedback */}
              {status.kind === "sent" && (
                <div
                  role="status"
                  className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-xs sm:text-sm text-emerald-900 flex items-start gap-2.5"
                >
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{status.detail}</span>
                </div>
              )}

              {status.kind === "mailto-fallback" && (
                <div
                  role="status"
                  className="rounded-xl border border-blue-200 bg-blue-50 p-4 text-xs sm:text-sm text-blue-950 space-y-3"
                >
                  <div className="flex items-start gap-2.5">
                    <AlertCircle className="h-4 w-4 text-blue-600 shrink-0 mt-0.5" />
                    <span>{status.detail}</span>
                  </div>
                  <a
                    href={status.mailtoHref}
                    className="inline-flex items-center gap-2 rounded-lg bg-blue-600 hover:bg-blue-500 px-4 py-2 text-xs font-semibold text-white transition-colors"
                  >
                    <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Open Pre-filled Email to {PROFILE.email}</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              )}

              {status.kind === "error" && (
                <div
                  role="alert"
                  className="rounded-xl border border-rose-200 bg-rose-50 p-4 text-xs sm:text-sm text-rose-900 flex items-start gap-2.5"
                >
                  <AlertCircle className="h-4 w-4 text-rose-600 shrink-0 mt-0.5" />
                  <span>{status.detail}</span>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                <p className="text-xs text-slate-500">
                  Validated via <code className="font-mono text-slate-700">/api/contact</code>.
                </p>

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 disabled:opacity-60 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition-all"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>{submitting ? "Sending..." : "Send Message"}</span>
                </button>
              </div>
            </form>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}

"use client"

import { useState, useCallback, type FormEvent } from "react"
import { motion } from "framer-motion"
import {
  AlertCircle,
  CheckCircle2,
  ChevronDown,
  CircleHelp,
  Database,
  Eraser,
  Loader2,
  Mail,
  Rocket,
  Send,
  ShieldCheck,
  Workflow,
} from "lucide-react"
import { cn } from "@/lib/utils"
import { Turnstile, resetTurnstile } from "@/components/ui/turnstile"
import { SocialOrbit } from "@/components/sections/social-orbit"
import { SectionHeading } from "@/components/ui/section-heading"
import {
  contactSectionCopy,
  contactFormFields,
  contactApiEndpoint,
  contactFaqs,
  fallbackSocials,
  workflowSteps,
} from "@/data"
import { tints } from "@/lib/tints"
import type { SocialLinkData } from "@/lib/sanity/fetch"

const workflowLook = [
  { icon: CircleHelp, tint: tints.amber },
  { icon: Database, tint: tints.orange },
  { icon: Eraser, tint: tints.violet },
  { icon: Workflow, tint: tints.cyan },
  { icon: ShieldCheck, tint: tints.pink },
  { icon: Rocket, tint: tints.emerald },
]
const cardClass = "rounded-lg border border-white/10 bg-white/[0.04] p-5"
const cardLabelClass =
  "mb-3 font-mono text-[11px] font-normal uppercase tracking-[0.2em] text-foreground/55"

interface FormFields {
  name: string
  email: string
  subject: string
  message: string
  website: string
  turnstileToken: string
}

type SubmitState = "idle" | "loading" | "success" | "error"

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.08, duration: 0.5, ease: "easeOut" as const },
  }),
}

export function ContactSection({
  socials = fallbackSocials,
  email,
}: {
  socials?: SocialLinkData[]
  email?: string
} = {}) {
  const [fields, setFields] = useState<FormFields>({
    name: "",
    email: "",
    subject: "",
    message: "",
    website: "",
    turnstileToken: "",
  })
  const [state, setState] = useState<SubmitState>("idle")
  const [errorMsg, setErrorMsg] = useState("")

  // Stable identities (empty deps, functional setState) so the Turnstile
  // widget's mount effect doesn't see a new callback on every keystroke and
  // tear down/recreate the widget -- it was doing exactly that when these
  // were plain functions closing over updateField.
  const handleTurnstileVerify = useCallback((token: string) => {
    setFields((prev) => ({ ...prev, turnstileToken: token }))
  }, [])

  const handleTurnstileExpire = useCallback(() => {
    setFields((prev) => ({ ...prev, turnstileToken: "" }))
  }, [])

  const handleTurnstileError = useCallback(() => {
    setFields((prev) => ({ ...prev, turnstileToken: "" }))
  }, [])

  const updateField = (field: keyof FormFields, value: string) => {
    setFields((prev) => ({ ...prev, [field]: value }))
  }

  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({})

  const validateField = (name: keyof FormFields, value: string): string | null => {
    if (name === "name" && !value.trim()) return "Name is required"
    if (name === "email" && !value.trim()) return "Email is required"
    if (name === "email" && value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value))
      return "Enter a valid email"
    if (name === "subject" && !value.trim()) return "Subject is required"
    if (name === "message" && !value.trim()) return "Message is required"
    if (name === "message" && value.trim().length < 10)
      return "Message must be at least 10 characters"
    return null
  }

  const handleBlur = (name: keyof FormFields, value: string) => {
    if (name === "website" || name === "turnstileToken") return
    const error = validateField(name, value)
    setFieldErrors((prev) => {
      const next = { ...prev }
      if (error) next[name] = error
      else delete next[name]
      return next
    })
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()

    // Validate all fields
    const errors: Record<string, string> = {}
    for (const field of ["name", "email", "subject", "message"] as const) {
      const error = validateField(field, fields[field])
      if (error) errors[field] = error
    }
    if (!fields.turnstileToken) errors.turnstileToken = "Please complete the security check"
    setFieldErrors(errors)

    if (Object.keys(errors).length > 0) return

    setState("loading")
    setErrorMsg("")

    try {
      const res = await fetch(contactApiEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(fields),
      })

      const data = await res.json()

      if (!res.ok) {
        throw new Error(data.error || "Failed to send message")
      }

      setState("success")
      setFields({ name: "", email: "", subject: "", message: "", website: "", turnstileToken: "" })
      setFieldErrors({})
      resetTurnstile()
      setTimeout(() => setState("idle"), 4000)
    } catch (err) {
      setState("error")
      setErrorMsg(err instanceof Error ? err.message : "Something went wrong")
      setTimeout(() => setState("idle"), 6000)
    }
  }

  return (
    <section id="contact" className="w-full px-5 py-9 sm:px-6 sm:py-12">
      <div className="mx-auto max-w-4xl">
        <SectionHeading eyebrow="Workflow · Contact · FAQ" title={contactSectionCopy.heading} />

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-5">
          {/* Form */}
          <motion.form
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            custom={0}
            variants={fadeUp}
            onSubmit={handleSubmit}
            className={`${cardClass} flex flex-col gap-4 lg:col-span-3`}
            noValidate
          >
            <h3 className="flex items-center gap-2.5 text-lg font-semibold">
              <Mail size={18} className="text-accent" aria-hidden />
              {contactSectionCopy.formHeading}
            </h3>
            <div aria-live="polite" role="status" className="empty:hidden">
              {/* Error banner */}
              {state === "error" && errorMsg && (
                <div className="flex items-start gap-3 rounded-xl bg-error/10 border border-error/20 px-4 py-3">
                  <AlertCircle size={16} className="text-error shrink-0 mt-0.5" />
                  <p className="text-sm text-error/90 font-body">{errorMsg}</p>
                </div>
              )}
              {/* Success banner */}
              {state === "success" && (
                <div className="flex items-start gap-3 rounded-xl bg-success/10 border border-success/20 px-4 py-3">
                  <CheckCircle2 size={16} className="text-success shrink-0 mt-0.5" />
                  <p className="text-sm text-success/90 font-body">
                    Message sent successfully! I'll get back to you soon.
                  </p>
                </div>
              )}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <InputField
                label={contactFormFields.name.label}
                value={fields.name}
                onChange={(v) => updateField("name", v)}
                onBlur={(v) => handleBlur("name", v)}
                placeholder={contactFormFields.name.placeholder}
                disabled={state === "loading"}
                required
                error={fieldErrors.name}
              />
              <InputField
                label={contactFormFields.email.label}
                type={contactFormFields.email.type}
                value={fields.email}
                onChange={(v) => updateField("email", v)}
                onBlur={(v) => handleBlur("email", v)}
                placeholder={contactFormFields.email.placeholder}
                disabled={state === "loading"}
                required
                error={fieldErrors.email}
              />
            </div>

            <InputField
              label={contactFormFields.subject.label}
              value={fields.subject}
              onChange={(v) => updateField("subject", v)}
              onBlur={(v) => handleBlur("subject", v)}
              placeholder={contactFormFields.subject.placeholder}
              disabled={state === "loading"}
              required
              error={fieldErrors.subject}
            />

            <TextareaField
              label={contactFormFields.message.label}
              value={fields.message}
              onChange={(v) => updateField("message", v)}
              onBlur={(v) => handleBlur("message", v)}
              placeholder={contactFormFields.message.placeholder}
              disabled={state === "loading"}
              required
              error={fieldErrors.message}
            />

            <div className="absolute opacity-0 pointer-events-none -z-10" aria-hidden="true">
              <label htmlFor="field-website">Leave this empty</label>
              <input
                id="field-website"
                type="text"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                value={fields.website}
                onChange={(e) => updateField("website", e.target.value)}
              />
            </div>

            <Turnstile
              onVerify={handleTurnstileVerify}
              onExpire={handleTurnstileExpire}
              onError={handleTurnstileError}
            />
            {fieldErrors.turnstileToken && (
              <p className="text-xs text-error font-body mt-1">{fieldErrors.turnstileToken}</p>
            )}

            <button
              type="submit"
              disabled={state === "loading"}
              className={cn(
                "btn-primary w-full sm:w-auto sm:self-center justify-center min-h-[48px]",
                state === "loading" && ["opacity-60 cursor-not-allowed"],
                state === "success" && ["!bg-success !border-success"],
                state === "error" && ["!bg-error/10 !text-error !border-error/20"],
              )}
            >
              {state === "idle" && (
                <>
                  <Send size={16} />
                  {contactSectionCopy.sendLabel}
                </>
              )}
              {state === "loading" && (
                <>
                  <Loader2 size={16} className="animate-spin" />
                  {contactSectionCopy.sendingLabel}
                </>
              )}
              {state === "success" && (
                <>
                  <CheckCircle2 size={16} />
                  {contactSectionCopy.sentLabel}
                </>
              )}
              {state === "error" && (
                <>
                  <AlertCircle size={16} />
                  {contactSectionCopy.failedLabel}
                </>
              )}
            </button>
          </motion.form>

          <div className="flex flex-col gap-4 lg:col-span-2">
            <div className={cardClass}>
              <h3 className="text-center text-lg font-semibold">
                {contactSectionCopy.connectHeading}
              </h3>
              <SocialOrbit socials={socials} email={email} />
            </div>

            <div className={`${cardClass} flex-1`}>
              <h3 className={cardLabelClass}>How I Work</h3>
              <ol className="grid grid-cols-3 gap-y-4">
                {workflowSteps.map((step, i) => {
                  const { icon: Icon, tint } = workflowLook[i]
                  return (
                    <li
                      key={step}
                      className="flex flex-col items-center gap-1.5 text-xs text-foreground/65"
                    >
                      <span className={`rounded-md border p-2.5 ${tint.card} ${tint.text}`}>
                        <Icon size={16} aria-hidden />
                      </span>
                      {step}
                    </li>
                  )
                })}
              </ol>
            </div>
          </div>
        </div>

        <div className={`${cardClass} mt-4`}>
          <h3 className={cardLabelClass}>FAQ</h3>
          <div className="grid grid-cols-1 items-start gap-2 md:grid-cols-2">
            {contactFaqs.map((faq) => (
              <details
                key={faq.question}
                className="group rounded-md border border-white/10 bg-white/[0.03] px-4 transition-colors duration-300 open:border-accent/25 hover:border-accent/25"
              >
                <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-3 py-2 text-sm font-medium [&::-webkit-details-marker]:hidden">
                  {faq.question}
                  <ChevronDown
                    size={16}
                    aria-hidden
                    className="shrink-0 text-foreground/50 transition-transform duration-300 group-open:rotate-180"
                  />
                </summary>
                <p className="pb-4 text-sm leading-relaxed text-foreground/65">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function InputField({
  label,
  value,
  onChange,
  onBlur,
  placeholder,
  disabled,
  type = "text",
  required,
  error,
}: {
  label: string
  value: string
  onChange: (v: string) => void
  onBlur?: (v: string) => void
  placeholder: string
  disabled?: boolean
  type?: string
  required?: boolean
  error?: string
}) {
  const id = `field-${label.toLowerCase().replace(/\s+/g, "-")}`
  return (
    <div>
      <label
        htmlFor={id}
        className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.15em] text-foreground/65"
      >
        {label}
        {required && <span className="text-accent ml-0.5">*</span>}
      </label>
      <input
        id={id}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onBlur={() => onBlur?.(value)}
        placeholder={placeholder}
        disabled={disabled}
        required={required}
        suppressHydrationWarning
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-error` : undefined}
        className={cn(
          "w-full px-3.5 py-2.5 rounded-md text-sm font-body text-foreground placeholder:text-muted",
          "bg-white/[0.05] hover:bg-white/[0.07]",
          "border",
          error ? "border-error/50 focus:border-error" : "border-white/10 focus:border-accent/50",
          "focus:outline-none focus:shadow-[0_0_20px_rgba(0,217,255,0.06)]",
          "transition-all duration-300",
          "disabled:opacity-50 disabled:cursor-not-allowed",
        )}
      />
      {error && (
        <p id={`${id}-error`} role="alert" className="text-xs text-error font-body mt-1">
          {error}
        </p>
      )}
    </div>
  )
}

function TextareaField({
  label,
  value,
  onChange,
  onBlur,
  placeholder,
  disabled,
  required,
  error,
}: {
  label: string
  value: string
  onChange: (v: string) => void
  onBlur?: (v: string) => void
  placeholder: string
  disabled?: boolean
  required?: boolean
  error?: string
}) {
  const id = `field-${label.toLowerCase().replace(/\s+/g, "-")}`
  return (
    <div>
      <label
        htmlFor={id}
        className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.15em] text-foreground/65"
      >
        {label}
        {required && <span className="text-accent ml-0.5">*</span>}
      </label>
      <textarea
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onBlur={() => onBlur?.(value)}
        placeholder={placeholder}
        disabled={disabled}
        required={required}
        rows={4}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-error` : undefined}
        className={cn(
          "w-full px-3.5 py-2.5 rounded-md text-sm font-body text-foreground placeholder:text-muted resize-none",
          "bg-white/[0.05] hover:bg-white/[0.07]",
          "border",
          error ? "border-error/50 focus:border-error" : "border-white/10 focus:border-accent/50",
          "focus:outline-none focus:shadow-[0_0_20px_rgba(0,217,255,0.06)]",
          "transition-all duration-300",
          "disabled:opacity-50 disabled:cursor-not-allowed",
        )}
      />
      {error && (
        <p id={`${id}-error`} role="alert" className="text-xs text-error font-body mt-1">
          {error}
        </p>
      )}
    </div>
  )
}

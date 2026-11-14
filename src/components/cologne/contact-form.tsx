"use client"

import * as React from "react"
import { Check, ChevronRight, Mail, Phone } from "lucide-react"

import { cn } from "@/lib/utils"
import { siteConfig } from "@/lib/site"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { PillButton } from "@/components/cologne/pill-button"
import { SectionHeading } from "@/components/cologne/section-heading"

export type ContactMessage = {
  name: string
  email: string
  subject: string
  message: string
}

const fieldClass =
  "h-12 rounded-lg border-transparent bg-card px-4 shadow-soft placeholder:text-muted-foreground/80"

/**
 * Contact form.
 * Pass `onSend` to deliver messages (API route, server action, form service);
 * without it the form only shows the success state.
 */
export function ContactForm({
  title = "Contact us",
  description = "Questions about a trip or the app? Send us a message and we'll get back to you within one business day.",
  onSend,
  headingAs = "h1",
  className,
}: {
  title?: string
  description?: string
  onSend?: (message: ContactMessage) => Promise<void>
  headingAs?: "h1" | "h2"
  className?: string
}) {
  const [status, setStatus] = React.useState<"idle" | "loading" | "done" | "error">("idle")

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const message: ContactMessage = {
      name: String(data.get("name") ?? ""),
      email: String(data.get("email") ?? ""),
      subject: String(data.get("subject") ?? ""),
      message: String(data.get("message") ?? ""),
    }
    setStatus("loading")
    try {
      await onSend?.(message)
      setStatus("done")
    } catch {
      setStatus("error")
    }
  }

  return (
    <section className={cn("py-20 sm:py-24", className)}>
      <div className="mx-auto max-w-xl px-4 sm:px-6">
        <SectionHeading align="center" as={headingAs} title={title} description={description} />

        {status === "done" ? (
          <div
            role="status"
            className="mt-12 flex flex-col items-center gap-3 rounded-2xl bg-card p-10 text-center shadow-soft"
          >
            <span className="flex size-12 items-center justify-center rounded-full bg-accent text-primary">
              <Check className="size-6" aria-hidden="true" />
            </span>
            <p className="font-semibold">Message sent</p>
            <p className="text-sm text-muted-foreground">
              Thanks for reaching out. We&apos;ll reply to your email soon.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-12 flex flex-col gap-4">
            <Field label="Your name" htmlFor="contact-name">
              <Input id="contact-name" name="name" required autoComplete="name" placeholder="Your name" className={fieldClass} />
            </Field>
            <Field label="Email address" htmlFor="contact-email">
              <Input id="contact-email" name="email" type="email" required autoComplete="email" placeholder="Email address" className={fieldClass} />
            </Field>
            <Field label="Subject" htmlFor="contact-subject">
              <Input id="contact-subject" name="subject" placeholder="Subject" className={fieldClass} />
            </Field>
            <Field label="Message" htmlFor="contact-message">
              <Textarea
                id="contact-message"
                name="message"
                required
                rows={5}
                placeholder="Your message"
                className={cn(fieldClass, "h-auto min-h-36 py-3")}
              />
            </Field>
            {status === "error" ? (
              <p role="alert" className="text-sm text-destructive">
                Something went wrong. Please try again or email us directly.
              </p>
            ) : null}
            <PillButton type="submit" disabled={status === "loading"} className="mt-4 self-center">
              {status === "loading" ? "Sending…" : "Send message"}
              <ChevronRight aria-hidden="true" />
            </PillButton>
          </form>
        )}

        <div className="mt-12 flex flex-col items-center justify-center gap-4 text-sm text-muted-foreground sm:flex-row sm:gap-8">
          <a href={`mailto:${siteConfig.contact.email}`} className="inline-flex items-center gap-2 hover:text-foreground">
            <Mail className="size-4 text-primary" aria-hidden="true" />
            {siteConfig.contact.email}
          </a>
          <a
            href={`tel:${siteConfig.contact.phone.replace(/[^+\d]/g, "")}`}
            className="inline-flex items-center gap-2 hover:text-foreground"
          >
            <Phone className="size-4 text-primary" aria-hidden="true" />
            {siteConfig.contact.phone}
          </a>
        </div>
      </div>
    </section>
  )
}

function Field({
  label,
  htmlFor,
  children,
}: {
  label: string
  htmlFor: string
  children: React.ReactNode
}) {
  return (
    <div className="flex flex-col gap-2">
      <Label htmlFor={htmlFor} className="sr-only">
        {label}
      </Label>
      {children}
    </div>
  )
}

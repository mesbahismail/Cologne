"use client"

import * as React from "react"
import { Check, ChevronRight } from "lucide-react"

import { cn } from "@/lib/utils"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { PillButton } from "@/components/cologne/pill-button"
import { SectionHeading } from "@/components/cologne/section-heading"

/**
 * Newsletter sign-up.
 * Pass `onSubscribe` to connect your email provider; without it the form
 * only shows the success state (useful for previews).
 */
export function Newsletter({
  eyebrow = "Subscribe",
  title = "Travel ideas, straight to your inbox",
  description = "New destinations, app updates and member-only deals. One email a month, no spam.",
  onSubscribe,
  className,
}: {
  eyebrow?: string
  title?: string
  description?: string
  onSubscribe?: (email: string) => Promise<void>
  className?: string
}) {
  const id = React.useId()
  const [status, setStatus] = React.useState<"idle" | "loading" | "done" | "error">("idle")

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const email = String(new FormData(event.currentTarget).get("email") ?? "")
    setStatus("loading")
    try {
      await onSubscribe?.(email)
      setStatus("done")
    } catch {
      setStatus("error")
    }
  }

  return (
    <section className={cn("border-t py-20 sm:py-24", className)}>
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          align="center"
          eyebrow={eyebrow}
          title={title}
          description={description}
          rule={false}
        />

        {status === "done" ? (
          <p
            role="status"
            className="mx-auto mt-8 flex max-w-md items-center justify-center gap-2 text-sm font-medium text-primary"
          >
            <Check className="size-4" aria-hidden="true" />
            Thanks! Please check your inbox to confirm.
          </p>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row"
          >
            <Label htmlFor={id} className="sr-only">
              Email address
            </Label>
            <Input
              id={id}
              name="email"
              type="email"
              required
              autoComplete="email"
              placeholder="Your email address"
              // flex-1 only in the row layout: in the stacked phone layout it
              // would size the height and squash the field below h-11. Text
              // stays 16px on phones so iOS doesn't zoom in on focus.
              className="h-11 rounded-full border-transparent bg-card px-5 text-center shadow-soft sm:flex-1 sm:text-left"
            />
            <PillButton type="submit" disabled={status === "loading"}>
              {status === "loading" ? "Subscribing…" : "Subscribe"}
              <ChevronRight aria-hidden="true" />
            </PillButton>
          </form>
        )}
        {status === "error" ? (
          <p role="alert" className="mt-3 text-center text-sm text-destructive">
            Something went wrong. Please try again.
          </p>
        ) : null}
      </div>
    </section>
  )
}

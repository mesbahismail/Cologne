import { cn } from "@/lib/utils"

/**
 * Eyebrow + title + optional description, with the short teal rule the
 * design places under centered titles.
 */
export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  tone = "default",
  rule = align === "center",
  as: Heading = "h2",
  className,
}: {
  eyebrow?: React.ReactNode
  title: React.ReactNode
  description?: React.ReactNode
  align?: "left" | "center"
  tone?: "default" | "inverted"
  rule?: boolean
  as?: "h1" | "h2" | "h3"
  className?: string
}) {
  const centered = align === "center"
  const inverted = tone === "inverted"

  return (
    <div
      className={cn(
        "flex flex-col gap-4",
        centered && "mx-auto max-w-2xl items-center text-center",
        className
      )}
    >
      {eyebrow ? <Eyebrow tone={tone}>{eyebrow}</Eyebrow> : null}
      <Heading
        className={cn(
          "font-heading text-3xl leading-[1.15] font-semibold tracking-tight text-balance sm:text-4xl",
          inverted ? "text-white" : "text-foreground"
        )}
      >
        {title}
      </Heading>
      {rule ? (
        <span aria-hidden="true" className="h-0.5 w-10 rounded-full bg-brand" />
      ) : null}
      {description ? (
        <p
          className={cn(
            "max-w-xl text-[15px] leading-relaxed text-pretty",
            inverted ? "text-white/75" : "text-muted-foreground"
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  )
}

export function Eyebrow({
  children,
  tone = "default",
  className,
}: {
  children: React.ReactNode
  tone?: "default" | "inverted"
  className?: string
}) {
  return (
    <p
      className={cn(
        "text-xs font-semibold tracking-[0.2em] uppercase",
        tone === "inverted" ? "text-brand" : "text-primary",
        className
      )}
    >
      {children}
    </p>
  )
}

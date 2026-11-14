import { cn } from "@/lib/utils"

/**
 * The Cologne mark: a circle split on the diagonal into the two brand teals.
 * Colors are fixed on purpose so the mark reads the same on light and dark.
 */
export function LogoMark({
  className,
  ...props
}: React.ComponentProps<"svg">) {
  return (
    <svg
      viewBox="0 0 320 320"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={cn("size-8 shrink-0", className)}
      {...props}
    >
      <circle cx="160" cy="160" r="160" fill="#348576" />
      <path
        d="M160 0C248.366 0 320 71.6344 320 160C320 204.183 302.091 244.182 273.137 273.137L46.8633 46.8633C75.8176 17.909 115.817 0 160 0Z"
        fill="#67D6C2"
      />
    </svg>
  )
}

/** Mark + wordmark. The wordmark inherits `currentColor`. */
export function Logo({
  className,
  name = "Cologne",
  markClassName,
}: {
  className?: string
  name?: string
  markClassName?: string
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2.5 text-lg font-semibold tracking-tight",
        className
      )}
    >
      <LogoMark className={cn("size-7", markClassName)} />
      <span>{name}</span>
    </span>
  )
}

/** The mark on a white rounded tile, styled like an iOS app icon. */
export function AppIcon({ className }: { className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex size-16 items-center justify-center rounded-[22%] bg-white shadow-float",
        className
      )}
    >
      <LogoMark className="size-[58%]" />
    </span>
  )
}

import { siteConfig } from "@/lib/site"
import { PillButton } from "@/components/cologne/pill-button"
import { AppleIcon } from "@/components/cologne/social-icons"

/**
 * Primary download call to action. Cologne ships on iPhone only, so there is
 * exactly one store.
 *
 * Note: Apple's marketing guidelines restrict third-party use of the Apple
 * logo. Before launch, consider the official "Download on the App Store"
 * badge from https://tools.applemarketingtools.com rendered as an <Image>.
 */
export function AppStoreButton({
  tone = "light",
  size = "default",
  label = "Download on the App Store",
  className,
}: {
  tone?: "light" | "outline" | "solid" | "glass"
  size?: "sm" | "default" | "lg"
  label?: string
  className?: string
}) {
  return (
    <PillButton asChild tone={tone} size={size} className={className}>
      <a href={siteConfig.appStoreUrl} target="_blank" rel="noopener noreferrer">
        <AppleIcon className="size-[1.15em] -translate-y-px" />
        {label}
      </a>
    </PillButton>
  )
}

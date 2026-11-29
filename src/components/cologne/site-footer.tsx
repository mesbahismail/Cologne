import Link from "next/link"

import { siteConfig } from "@/lib/site"
import { Separator } from "@/components/ui/separator"
import { Logo } from "@/components/cologne/logo"
import {
  FacebookIcon,
  InstagramIcon,
  XIcon,
} from "@/components/cologne/social-icons"

export function SiteFooter() {
  const { contact, socials } = siteConfig
  const socialLinks = [
    { label: "X", href: socials.x, icon: XIcon },
    { label: "Instagram", href: socials.instagram, icon: InstagramIcon },
    { label: "Facebook", href: socials.facebook, icon: FacebookIcon },
  ]

  return (
    <footer className="bg-ink text-ink-foreground">
      <div className="mx-auto max-w-6xl px-4 pt-16 pb-20 sm:px-6 sm:pb-10">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-4">
          <FooterColumn title="Explore">
            {siteConfig.nav.map((item) => (
              <FooterLink key={item.href} href={item.href}>
                {item.title}
              </FooterLink>
            ))}
          </FooterColumn>

          <FooterColumn title="Help">
            <FooterLink href="/#faq">FAQ &amp; Support</FooterLink>
            {siteConfig.legal.map((item) => (
              <FooterLink key={item.href} href={item.href}>
                {item.title}
              </FooterLink>
            ))}
          </FooterColumn>

          <FooterColumn title="Contact us">
            <FooterLink href={`tel:${contact.phone.replace(/[^+\d]/g, "")}`}>
              {contact.phone}
            </FooterLink>
            <FooterLink href={`mailto:${contact.email}`}>{contact.email}</FooterLink>
            <li className="text-sm leading-relaxed text-ink-foreground/70">
              {contact.address.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </li>
          </FooterColumn>

          <div>
            <h2 className="text-xs font-semibold tracking-[0.2em] text-ink-foreground/50 uppercase">
              Follow us
            </h2>
            <ul className="mt-5 flex gap-3">
              {socialLinks.map(({ label, href, icon: Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex size-9 items-center justify-center rounded-full bg-white text-ink transition-colors outline-none hover:bg-brand focus-visible:ring-3 focus-visible:ring-ring/50"
                  >
                    <Icon className="size-4" />
                    <span className="sr-only">{siteConfig.name} on {label}</span>
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm leading-relaxed text-ink-foreground/70">
              © {new Date().getFullYear()} {siteConfig.name}.
              <br />
              All rights reserved.
            </p>
          </div>
        </div>

        <Separator className="my-10 bg-white/10" />

        <div className="flex flex-col items-center gap-3 text-center">
          <Logo name={siteConfig.name} />
          <p className="text-xs leading-relaxed text-ink-foreground/60">
            Made with love by {siteConfig.madeBy}
            <br />
            Available on {siteConfig.platform} · Requires {siteConfig.minimumOs} or later
          </p>
        </div>
      </div>
    </footer>
  )
}

function FooterColumn({
  title,
  children,
}: {
  title: string
  children: React.ReactNode
}) {
  return (
    <div>
      <h2 className="text-xs font-semibold tracking-[0.2em] text-ink-foreground/50 uppercase">
        {title}
      </h2>
      <ul className="mt-5 flex flex-col gap-3">{children}</ul>
    </div>
  )
}

function FooterLink({
  href,
  children,
}: {
  href: string
  children: React.ReactNode
}) {
  const external = !href.startsWith("/")
  const className =
    "text-sm text-ink-foreground/80 transition-colors outline-none hover:text-brand focus-visible:text-brand"
  return (
    <li>
      {external ? (
        <a href={href} className={className}>
          {children}
        </a>
      ) : (
        <Link href={href} className={className}>
          {children}
        </Link>
      )}
    </li>
  )
}

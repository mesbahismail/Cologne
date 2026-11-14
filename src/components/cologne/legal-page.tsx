import { SiteFooter } from "@/components/cologne/site-footer"
import { SiteHeader } from "@/components/cologne/site-header"

/**
 * Simple long-form layout for legal pages.
 * The template ships placeholder text only — have your own policies
 * written or reviewed before you publish.
 */
export function LegalPage({
  title,
  updated,
  sections,
}: {
  title: string
  /** ISO date of the last update. */
  updated: string
  sections: { heading: string; body: string }[]
}) {
  return (
    <>
      <SiteHeader />
      <main className="mx-auto max-w-3xl px-4 pt-12 pb-24 sm:px-6 sm:pt-16">
        <h1 className="font-heading text-4xl font-semibold tracking-tight">{title}</h1>
        <p className="mt-3 text-sm text-muted-foreground">
          Last updated{" "}
          <time dateTime={updated}>
            {new Date(`${updated}T00:00:00Z`).toLocaleDateString("en-US", {
              day: "numeric",
              month: "long",
              year: "numeric",
              timeZone: "UTC",
            })}
          </time>
        </p>
        <div className="mt-10 flex flex-col gap-8 rounded-2xl bg-card p-6 shadow-soft sm:p-10">
          {sections.map((section) => (
            <section key={section.heading}>
              <h2 className="text-lg font-semibold">{section.heading}</h2>
              <p className="mt-2 leading-relaxed text-muted-foreground">{section.body}</p>
            </section>
          ))}
        </div>
      </main>
      <SiteFooter />
    </>
  )
}

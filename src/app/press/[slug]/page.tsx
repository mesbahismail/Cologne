import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ChevronLeft } from "lucide-react"

import { formatPostDate, getPressPost, pressPosts } from "@/lib/press"
import { AppStoreButton } from "@/components/cologne/app-store-button"
import { Newsletter } from "@/components/cologne/newsletter"
import { PressCard, PressCover } from "@/components/cologne/press-grid"
import { SiteFooter } from "@/components/cologne/site-footer"
import { SiteHeader } from "@/components/cologne/site-header"

type Props = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return pressPosts.map((post) => ({ slug: post.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = getPressPost((await params).slug)
  if (!post) return {}
  return { title: post.title, description: post.excerpt }
}

export default async function PressPostPage({ params }: Props) {
  const post = getPressPost((await params).slug)
  if (!post) notFound()

  const related = pressPosts.filter((p) => p.slug !== post.slug).slice(0, 3)

  return (
    <>
      <SiteHeader />
      <main>
        <article className="mx-auto max-w-3xl px-4 pt-12 pb-20 sm:px-6 sm:pt-16">
          <Link
            href="/press"
            className="inline-flex items-center gap-1 text-sm font-medium text-muted-foreground hover:text-foreground"
          >
            <ChevronLeft className="size-4" aria-hidden="true" />
            The Press
          </Link>
          <time
            dateTime={post.date}
            className="mt-8 block text-xs font-semibold tracking-[0.15em] text-primary uppercase"
          >
            {formatPostDate(post.date)}
          </time>
          <h1 className="mt-3 font-heading text-3xl leading-tight font-semibold tracking-tight text-balance sm:text-5xl">
            {post.title}
          </h1>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">{post.excerpt}</p>

          <PressCover
            post={post}
            alt={post.imageAlt}
            priority
            sizes="(min-width: 768px) 720px, 100vw"
            className="mt-10 aspect-[16/9] rounded-2xl shadow-soft"
          />

          <div className="mt-10 flex flex-col gap-6 text-base leading-relaxed text-foreground/85">
            {post.body.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-12 flex flex-col items-start gap-4 rounded-2xl bg-card p-6 shadow-soft sm:flex-row sm:items-center sm:justify-between">
            <p className="font-semibold">Try Cologne on your iPhone</p>
            <AppStoreButton tone="solid" size="sm" />
          </div>
        </article>

        <section className="border-t py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <h2 className="text-center font-heading text-2xl font-semibold tracking-tight">
              More from the press
            </h2>
            <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((p) => (
                <li key={p.slug}>
                  <PressCard post={p} />
                </li>
              ))}
            </ul>
          </div>
        </section>

        <Newsletter />
      </main>
      <SiteFooter />
    </>
  )
}

import Image from "next/image"
import Link from "next/link"
import { ChevronRight } from "lucide-react"

import { cn } from "@/lib/utils"
import { formatPostDate, pressPosts, type PressPost } from "@/lib/press"
import { Card, CardContent } from "@/components/ui/card"
import { PillButton } from "@/components/cologne/pill-button"
import { Scenery } from "@/components/cologne/scenery"
import { SectionHeading } from "@/components/cologne/section-heading"

/** Grid of press / blog cards. */
export function PressGrid({
  id,
  title = "The Press",
  description,
  posts = pressPosts,
  limit,
  showAllLink = true,
  headingAs = "h2",
  className,
}: {
  id?: string
  title?: string
  description?: string
  posts?: PressPost[]
  limit?: number
  showAllLink?: boolean
  headingAs?: "h1" | "h2"
  className?: string
}) {
  const visible = limit ? posts.slice(0, limit) : posts

  return (
    <section id={id} className={cn("scroll-mt-20 py-20 sm:py-28", className)}>
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          align="center"
          as={headingAs}
          title={title}
          description={description}
        />

        <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((post) => (
            <li key={post.slug}>
              <PressCard post={post} />
            </li>
          ))}
        </ul>

        {showAllLink ? (
          <div className="mt-12 flex justify-center">
            <PillButton asChild>
              <Link href="/press">
                View all news
                <ChevronRight aria-hidden="true" />
              </Link>
            </PillButton>
          </div>
        ) : null}
      </div>
    </section>
  )
}

export function PressCard({ post }: { post: PressPost }) {
  return (
    <Card className="group relative h-full gap-0 border-0 py-0 shadow-soft ring-0 transition-transform hover:-translate-y-1">
      <PressCover
        post={post}
        className="aspect-[16/10]"
        imageClassName="transition-transform duration-500 group-hover:scale-[1.04]"
        sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw"
      />
      <CardContent className="flex flex-1 flex-col gap-3 py-6">
        <time
          dateTime={post.date}
          className="text-[11px] font-semibold tracking-[0.15em] text-muted-foreground uppercase"
        >
          {formatPostDate(post.date)}
        </time>
        <h3 className="text-base leading-snug font-semibold text-balance">
          <Link
            href={`/press/${post.slug}`}
            className="outline-none after:absolute after:inset-0 focus-visible:underline"
          >
            {post.title}
          </Link>
        </h3>
        <p className="text-sm leading-relaxed text-muted-foreground">{post.excerpt}</p>
        <span
          aria-hidden="true"
          className="mt-auto inline-flex items-center gap-1 pt-2 text-xs font-semibold text-primary"
        >
          Read more
          <ChevronRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
        </span>
      </CardContent>
    </Card>
  )
}

/**
 * A post's cover: its photo when it has one, otherwise its illustration.
 * Decorative by default; pass `alt` where the image should be announced.
 */
export function PressCover({
  post,
  alt = "",
  sizes,
  priority,
  className,
  imageClassName,
}: {
  post: PressPost
  alt?: string
  sizes: string
  priority?: boolean
  className?: string
  imageClassName?: string
}) {
  if (!post.image) {
    return <Scenery variant={post.scene} label={alt || undefined} className={className} />
  }

  return (
    <div className={cn("relative overflow-hidden bg-muted", className)}>
      <Image
        src={post.image}
        alt={alt}
        fill
        sizes={sizes}
        priority={priority}
        className={cn("object-cover", imageClassName)}
      />
    </div>
  )
}

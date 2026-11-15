import { Star } from "lucide-react"

import { cn } from "@/lib/utils"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Card, CardContent } from "@/components/ui/card"
import { SectionHeading } from "@/components/cologne/section-heading"

export type Testimonial = {
  name: string
  role: string
  quote: string
  /** Optional photo URL; falls back to initials. */
  avatar?: string
}

/**
 * Sample testimonials — replace with real, attributed quotes before launch.
 * The sample photos in /public/images/people are Unsplash stock portraits,
 * not real Cologne users.
 */
const defaultTestimonials: Testimonial[] = [
  {
    name: "Anna Weber",
    role: "Remote designer, 14 countries",
    avatar: "/images/people/anna-weber.jpg",
    quote:
      "I planned a three-week rail trip on the couch in one evening. The route view alone saved me hours of tabs.",
  },
  {
    name: "Lucas Martin",
    role: "Travel photographer",
    avatar: "/images/people/lucas-martin.jpg",
    quote:
      "Cologne finds places I'd never have found on my own, and the reviews have been honest every single time.",
  },
  {
    name: "Sofia Rossi",
    role: "Organises the yearly friends' trip",
    avatar: "/images/people/sofia-rossi.jpg",
    quote:
      "Splitting the villa used to mean weeks of reminders. Now everyone pays their share before we even land.",
  },
]

const avatarTints = ["bg-brand/25", "bg-[#f5d3a3]", "bg-[#d9cdea]"]

export function Testimonials({
  eyebrow = "Loved by travelers",
  title = "Hear what our travelers say about Cologne",
  testimonials = defaultTestimonials,
  className,
}: {
  eyebrow?: string
  title?: string
  testimonials?: Testimonial[]
  className?: string
}) {
  return (
    <section className={cn("bg-muted/60 py-20 sm:py-28", className)}>
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading align="center" eyebrow={eyebrow} title={title} />

        <ul className="mt-20 grid gap-14 md:grid-cols-3 md:gap-6">
          {testimonials.map((t, i) => (
            <li key={t.name}>
              <Card className="relative h-full overflow-visible border-0 pt-12 text-center shadow-soft ring-0">
                <Avatar className="absolute -top-8 left-1/2 size-16 -translate-x-1/2 ring-4 ring-background">
                  {t.avatar ? <AvatarImage src={t.avatar} alt="" className="object-cover" /> : null}
                  <AvatarFallback
                    className={cn(
                      "text-sm font-semibold text-foreground",
                      avatarTints[i % avatarTints.length]
                    )}
                  >
                    {initials(t.name)}
                  </AvatarFallback>
                </Avatar>
                <CardContent className="flex h-full flex-col items-center gap-4">
                  <div>
                    <p className="font-semibold">{t.name}</p>
                    <p className="text-xs text-muted-foreground">{t.role}</p>
                  </div>
                  <div className="flex gap-0.5" aria-label="5 out of 5 stars" role="img">
                    {Array.from({ length: 5 }).map((_, s) => (
                      <Star key={s} className="size-3.5 fill-brand text-brand" aria-hidden="true" />
                    ))}
                  </div>
                  <blockquote className="text-sm leading-relaxed text-muted-foreground">
                    “{t.quote}”
                  </blockquote>
                </CardContent>
              </Card>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function initials(name: string) {
  return name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase()
}

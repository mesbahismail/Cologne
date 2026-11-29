import Link from "next/link"
import { ChevronRight } from "lucide-react"

import { cn } from "@/lib/utils"
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { PillButton } from "@/components/cologne/pill-button"
import { SectionHeading } from "@/components/cologne/section-heading"

export type FaqItem = { question: string; answer: string }

const defaultFaqs: FaqItem[] = [
  {
    question: "Is Cologne available on Android?",
    answer:
      "Not at the moment. Cologne is built exclusively for iPhone and requires iOS 17 or later. Download it free from the App Store.",
  },
  {
    question: "How much does Cologne cost?",
    answer:
      "Downloading Cologne and planning trips is free. When you book a stay, you pay the price shown — there is no extra booking fee.",
  },
  {
    question: "How does splitting a payment work?",
    answer:
      "Add your travel companions to a trip, choose how to split (evenly, by room or by night) and Cologne sends each person a request for their share. You can see who has paid at any time.",
  },
  {
    question: "Can I use Cologne offline?",
    answer:
      "Yes. Download a city in the app and your maps, saved places, bookings and route steps stay available without a connection.",
  },
  {
    question: "How do I change or cancel a booking?",
    answer:
      "Open the booking under Trips and tap Manage. The cancellation policy of the property is shown before you confirm any change.",
  },
]

export function Faq({
  id,
  title = "FAQ & Support",
  description = "Quick answers to the questions we hear most.",
  items = defaultFaqs,
  headingAs = "h2",
  contactHref = "/contact",
  className,
}: {
  id?: string
  title?: string
  description?: string
  items?: FaqItem[]
  headingAs?: "h1" | "h2"
  contactHref?: string | null
  className?: string
}) {
  return (
    <section id={id} className={cn("scroll-mt-20 py-20 sm:py-24", className)}>
      <div className="mx-auto max-w-2xl px-4 sm:px-6">
        <SectionHeading
          align="center"
          as={headingAs}
          title={title}
          description={description}
        />

        <Accordion
          type="single"
          collapsible
          defaultValue="item-0"
          className="mt-12 gap-3"
        >
          {items.map((item, i) => (
            <AccordionItem
              key={item.question}
              value={`item-${i}`}
              className="rounded-xl border-0 bg-card px-5 shadow-soft not-last:border-b-0"
            >
              <AccordionTrigger className="py-5 text-[15px] font-semibold hover:no-underline data-[state=open]:text-primary">
                {item.question}
              </AccordionTrigger>
              <AccordionContent className="pb-5 leading-relaxed text-muted-foreground">
                {item.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>

        {contactHref ? (
          <div className="mt-12 flex flex-col items-center gap-4 text-center">
            <p className="text-sm text-muted-foreground">Still have a question?</p>
            <PillButton asChild>
              <Link href={contactHref}>
                Contact us
                <ChevronRight aria-hidden="true" />
              </Link>
            </PillButton>
          </div>
        ) : null}
      </div>
    </section>
  )
}

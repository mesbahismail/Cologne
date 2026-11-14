import {
  AppPhone,
  screenNames,
  type ScreenName,
} from "@/components/cologne/app-screens"
import { SectionHeading } from "@/components/cologne/section-heading"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"

/** "Screen by screen" carousel of app screens. */
export function ScreenGallery({
  eyebrow = "Inside the app",
  title = "Cologne. Screen by screen.",
  description = "Every screen is designed for one-handed use on the go.",
  screens = screenNames,
}: {
  eyebrow?: string
  title?: string
  description?: string
  screens?: ScreenName[]
}) {
  return (
    <section className="overflow-x-clip py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeading
          align="center"
          eyebrow={eyebrow}
          title={title}
          description={description}
        />
      </div>

      {/* Full-bleed so phones (and their shadows) run off the screen edges. */}
      <Carousel
        opts={{ align: "center", loop: true }}
        className="mt-8 [&_[data-slot=carousel-content]]:overflow-x-clip [&_[data-slot=carousel-content]]:overflow-y-visible"
        aria-label="App screens"
      >
        <CarouselContent className="-ml-6 pt-8 pb-24">
          {screens.map((screen, i) => (
            <CarouselItem
              key={screen}
              className="basis-[64%] pl-6 sm:basis-[36%] md:basis-[28%] lg:basis-[22%] xl:basis-[19%]"
            >
              {/* Pages fan open one after another, like flipping through a book. */}
              <AppPhone
                screen={screen}
                frame={i % 2 ? "white" : "black"}
                delay={i * 120}
                tilt={-16}
                tiltX={6}
                className="mx-auto w-full max-w-[250px]"
              />
            </CarouselItem>
          ))}
        </CarouselContent>
        <div className="-mt-12 flex justify-center gap-3">
          <CarouselPrevious className="static size-10 translate-y-0 border-brand bg-transparent hover:bg-brand/10" />
          <CarouselNext className="static size-10 translate-y-0 border-brand bg-transparent hover:bg-brand/10" />
        </div>
      </Carousel>
    </section>
  )
}

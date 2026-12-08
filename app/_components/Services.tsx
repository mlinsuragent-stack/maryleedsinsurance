import Image from "next/image";
import { AccentRule } from "./AccentRule";
import { Container } from "./Container";
import { FadeInSection } from "./motion/FadeInSection";
import { HoverCard } from "./motion/HoverCard";
import { SectionHeading } from "./SectionHeading";

const services = [
  {
    title: "Life Insurance",
    description:
      "Coverage that protects your family and your business's continuity, explained clearly so you know exactly what you're buying.",
    imageSrc: "/images/service-life.png",
    imageAlt:
      "Three generations of a family laughing together on the front porch steps of a farmhouse",
  },
  {
    title: "Personal",
    description:
      "Home, auto, and farm & ranch — protection for everything your daily life depends on, at a price that makes sense.",
    imageSrc: "/images/service-personal.png",
    imageAlt:
      "A family stepping out of their SUV in the driveway of their home, with mountains in the distance",
  },
  {
    title: "Commercial & Small Business",
    description:
      "Our primary focus: coverage for mid-market and agricultural businesses with 10-50 employees, with step-by-step guidance through the claims process when something goes wrong.",
    imageSrc: "/images/service-commercial.png",
    imageAlt:
      "A row of brick and stone storefronts with green awnings beside a parking lot, with foothills behind",
  },
];

export function Services() {
  return (
    <section
      id="services"
      className="scroll-mt-20 bg-white"
      aria-labelledby="services-heading"
    >
      <Container className="py-16 sm:py-24">
        <FadeInSection>
          <SectionHeading id="services-heading">How we help</SectionHeading>
          <AccentRule className="mt-3" />
          <ul className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
            {services.map((service) => (
              <li key={service.title}>
                <HoverCard className="h-full overflow-hidden rounded-lg border border-tan border-b-3 border-b-saddle bg-surface transition-shadow duration-200 hover:shadow-lg">
                  <Image
                    src={service.imageSrc}
                    alt={service.imageAlt}
                    width={1672}
                    height={941}
                    sizes="(min-width: 1152px) 347px, (min-width: 1024px) calc((100vw - 112px) / 3), (min-width: 640px) calc(100vw - 48px), calc(100vw - 32px)"
                    className="aspect-video w-full object-cover"
                  />
                  <div className="p-6">
                    <h3 className="font-heading text-lg font-semibold text-primary">
                      {service.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-gray-700 sm:text-base">
                      {service.description}
                    </p>
                  </div>
                </HoverCard>
              </li>
            ))}
          </ul>
        </FadeInSection>
      </Container>
    </section>
  );
}

import { Container } from "../../_components/Container";

const stats = [
  { value: "11+ years", label: "in commercial, ag & personal insurance" },
  { value: "98%", label: "client retention over the last 7 years" },
  { value: "30 years", label: "living and working in small business" },
  { value: "3 states", label: "licensed in Colorado, Arizona & Texas" },
];

/**
 * Bio stats band. Contrast at the primary-dark end (lighter, worst case):
 * value accent-light 5.90:1, label surface 7.05:1. A list (number, then
 * label) so screen readers read each stat in the order it's shown.
 */
export function StatBand() {
  return (
    <section
      aria-labelledby="stats-heading"
      className="border-y-3 border-saddle bg-linear-to-b from-primary-dark to-primary-deep"
    >
      <Container className="py-12 sm:py-16">
        <h2 id="stats-heading" className="sr-only">
          By the numbers
        </h2>
        <ul className="grid grid-cols-2 gap-x-6 gap-y-10 text-center lg:grid-cols-4">
          {stats.map(({ value, label }) => (
            <li key={value}>
              <p className="font-heading text-3xl font-extrabold text-accent-light sm:text-5xl">
                {value}
              </p>
              <p className="mt-2 text-sm text-balance text-surface sm:text-base">
                {label}
              </p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

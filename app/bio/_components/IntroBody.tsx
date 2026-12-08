import { BioParagraph } from "./BioParagraph";

/**
 * Professional intro under the bio header's tagline, ending in a pull quote.
 * Wrapped in a div so BioParagraph's first-of-type:mt-6 applies to P1 (the
 * header's eyebrow and tagline are earlier <p> siblings otherwise).
 */
export function IntroBody() {
  return (
    <div>
      <BioParagraph>
        Raised in rural Colorado, Mary has spent 30 years building her life and
        career around small business &mdash; as an entrepreneur, manager,
        business owner, and insurance professional. Those experiences shape the
        way she works with every client.
      </BioParagraph>
      <BioParagraph>
        For more than 11 years she has specialized in commercial, agricultural,
        and personal insurance, helping business owners, farmers, ranchers,
        families, and entrepreneurs protect what they&apos;ve worked hard to
        build.
      </BioParagraph>
      {/* Carriers here are Mary's past employers/partners, not the homepage's
          30+ carrier-partners marquee. Don't merge the two lists. */}
      <BioParagraph>
        Her career includes leadership and agency-direct roles with recognized
        companies including Farmers, State Farm, Liberty Mutual, Allstate, The
        Hartford, and Travelers, along with experience investigating insurance
        claims &mdash; so she understands the business owner&apos;s side, the
        insurance company&apos;s side, and most importantly, the client&apos;s
        side.
      </BioParagraph>
      <figure className="mt-8 border-l-4 border-saddle pl-5">
        <blockquote>
          <p className="text-lg leading-relaxed text-primary-deep italic sm:text-xl">
            I work for you &mdash; not the insurance company. I answer my phone,
            I personally work on every account, and when there&apos;s a
            problem, I&apos;m involved. You have my word. You have my phone
            number. And you have me in your corner.
          </p>
        </blockquote>
        <figcaption className="mt-3 text-sm font-semibold text-primary-dark sm:text-base">
          &mdash; Mary Leeds
        </figcaption>
      </figure>
    </div>
  );
}

import type { Metadata } from "next";
import { ContactFooter } from "../_components/ContactFooter";
import { Header } from "../_components/Header";
import { PageHeader } from "../_components/PageHeader";
import { BioPhoto } from "./_components/BioPhoto";
import { LicensedCta } from "./_components/LicensedCta";
import { PersonalSection } from "./_components/PersonalSection";
import { ProfessionalSection } from "./_components/ProfessionalSection";

export const metadata: Metadata = {
  title: "About Mary Leeds | Mary Leeds Insurance",
  description:
    "Meet Mary Leeds, a Colorado native and owner of Mary Leeds Insurance, licensed in Colorado, Arizona, and Texas.",
};

export default function BioPage() {
  return (
    <div className="flex flex-1 flex-col">
      <Header />
      <main id="main-content" className="flex-1">
        {/* Subline is the metadata description, trimmed of the parts the
            eyebrow and title already say. */}
        <PageHeader
          eyebrow="Colorado native · Lifelong cowgirl"
          title="Meet Mary Leeds"
          subline="Owner of Mary Leeds Insurance, licensed in Colorado, Arizona, and Texas."
        >
          <div className="mx-auto w-full max-w-xs sm:max-w-sm lg:mr-0">
            {/* Square source in the 3:4 arch frame fills the height (no top or
                bottom crop) and, inside the 6px border, trims ~12.8% per side
                (x≈131–893 of 1024). The arch's inner semicircle (center
                ~(512,381), r≈381 in source px) clears her hair and chin; fixed
                frame ratio, so the crop doesn't change with width. */}
            <BioPhoto
              src="/images/mary-headshot-park.jpg"
              alt="Mary Leeds, owner of Mary Leeds Insurance"
              width={1024}
              height={1024}
              sizes="(min-width: 640px) 24rem, 20rem"
              shape="arch"
              priority
            />
          </div>
        </PageHeader>
        <ProfessionalSection />
        <PersonalSection />
        <LicensedCta />
      </main>
      <ContactFooter />
    </div>
  );
}

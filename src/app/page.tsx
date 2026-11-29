import { NavBar } from "@/components/brand/NavBar";
import { BrandFooter } from "@/components/brand/BrandFooter";
import { HeroLamp } from "@/components/brand/HeroLamp";
import { PillarsRow } from "@/components/brand/PillarsRow";
import { CategoryTiltGrid } from "@/components/brand/CategoryTiltGrid";
import { OurStoryPinned } from "@/components/brand/OurStoryPinned";
import { GalleryStrip } from "@/components/brand/GalleryStrip";
import { VisitSection } from "@/components/brand/VisitSection";

export default function Home() {
  return (
    <>
      <NavBar />
      <main className="flex flex-col">
        <HeroLamp />
        <PillarsRow />
        <CategoryTiltGrid />
        <OurStoryPinned />
        <GalleryStrip />
        <VisitSection />
      </main>
      <BrandFooter />
    </>
  );
}

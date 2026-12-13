import { AcademicPathwaysPreview } from "@/components/home/academic-pathways-preview";
import { ClosingCta } from "@/components/home/closing-cta";
import { FacilitiesGalleryPreview } from "@/components/home/facilities-gallery-preview";
import { HeadQuote } from "@/components/home/head-quote";
import { Hero } from "@/components/home/hero";
import { HistorySnippet } from "@/components/home/history-snippet";
import { MissionVisionTeaser } from "@/components/home/mission-vision-teaser";
import { Ticker } from "@/components/home/ticker";
import { WelcomeIntro } from "@/components/home/welcome-intro";

export default function Home() {
  return (
    <>
      <Hero />
      <Ticker />
      <WelcomeIntro />
      <HistorySnippet />
      <MissionVisionTeaser />
      <AcademicPathwaysPreview />
      <HeadQuote />
      <FacilitiesGalleryPreview />
      <ClosingCta />
    </>
  );
}

import { SectionHeading } from "@/components/marketing/section-heading";
import { Section } from "@/components/marketing/section";
import { Reveal } from "@/components/motion/reveal";
import { StaggerGroup, StaggerItem } from "@/components/motion/stagger";
import { studentPhotos } from "@/lib/images";
import { cn } from "@vva/ui/lib/utils";
import Image from "next/image";

const gallery = [
  { image: studentPhotos[5]!, label: "Modern Classrooms", layout: "sm:col-span-2 lg:row-span-2" },
  { image: studentPhotos[6]!, label: "Resource Library", layout: "lg:col-span-2" },
  { image: studentPhotos[4]!, label: "Sport & Recreation", layout: "" },
  { image: studentPhotos[3]!, label: "Focused Learning", layout: "" },
] as const;

export function FacilitiesGalleryPreview() {
  return (
    <Section containerClassName="flex flex-col gap-14">
      <Reveal>
        <SectionHeading
          align="center"
          eyebrow="Our Campus"
          title="Built for"
          accent="focus, play & growth"
          description="An 18-hectare campus in Mutare, with science and computer labs, a full library, and sports fields for every season."
        />
      </Reveal>
      <StaggerGroup className="grid auto-rows-[14rem] gap-3 sm:grid-cols-2 sm:auto-rows-[16rem] lg:grid-cols-4">
        {gallery.map((item, index) => (
          <StaggerItem
            key={item.label}
            className={cn("group relative overflow-hidden rounded-3xl bg-deep", item.layout)}
          >
            <Image
              src={item.image.src}
              alt={item.image.alt}
              fill
              sizes={index === 0 ? "(min-width: 1024px) 50vw, 100vw" : "(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"}
              className="object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-[1.06]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-deep/70 via-transparent to-transparent" />
            <span className="absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/15 px-4 py-2 text-sm font-medium text-white backdrop-blur-md transition-colors duration-500 group-hover:bg-white/25">
              <span className="size-1.5 rounded-full bg-accent" aria-hidden="true" />
              {item.label}
            </span>
          </StaggerItem>
        ))}
      </StaggerGroup>
    </Section>
  );
}

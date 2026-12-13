import { SectionHeading } from "@/components/marketing/section-heading";
import { Section } from "@/components/marketing/section";
import { Reveal } from "@/components/motion/reveal";
import { StaggerGroup, StaggerItem } from "@/components/motion/stagger";
import { images } from "@/lib/images";
import { cn } from "@vva/ui/lib/utils";
import Image from "next/image";

const activities = [
  { image: images.soccerKidsOne, label: "Football & Netball", layout: "sm:col-span-2 lg:row-span-2" },
  { image: images.soccerKidsTwo, label: "Athletics", layout: "" },
  { image: images.libraryCircular, label: "Debate & Quiz Club", layout: "" },
  { image: images.graduationGroup, label: "Music & Choir", layout: "sm:col-span-2" },
] as const;

export function Extracurriculars() {
  return (
    <Section tone="tint" containerClassName="flex flex-col gap-14">
      <Reveal>
        <SectionHeading
          eyebrow="Beyond the Classroom"
          title="Activities that build"
          accent="teamwork & confidence"
        />
      </Reveal>
      <StaggerGroup className="grid auto-rows-[14rem] gap-3 sm:grid-cols-2 sm:auto-rows-[16rem] lg:grid-cols-4">
        {activities.map((activity, index) => (
          <StaggerItem
            key={activity.label}
            className={cn("group relative overflow-hidden rounded-3xl bg-deep", activity.layout)}
          >
            <Image
              src={activity.image.src}
              alt={activity.image.alt}
              fill
              sizes={index === 0 ? "(min-width: 1024px) 50vw, 100vw" : "(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"}
              className="object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-[1.06]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-deep/85 via-deep/10 to-transparent" />
            <span className="absolute inset-x-0 bottom-0 p-5 font-display text-2xl tracking-tight text-white sm:p-6">
              {activity.label}
            </span>
          </StaggerItem>
        ))}
      </StaggerGroup>
    </Section>
  );
}

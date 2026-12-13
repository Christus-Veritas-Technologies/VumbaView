import { Container } from "@/components/marketing/container";
import { StaggerGroup, StaggerItem } from "@/components/motion/stagger";
import { contactInfo } from "@/lib/site-config";
import { Clock, Mail, MapPin, Phone } from "lucide-react";

type CardLine = { text: string; href?: string };

const telHref = (phone: string) => `tel:${phone.replace(/\s/g, "")}`;

export function ContactInfoCards() {
  const cards: { icon: typeof MapPin; title: string; lines: CardLine[] }[] = [
    {
      icon: MapPin,
      title: "Visit Us",
      lines: contactInfo.addressLines.map((text) => ({ text })),
    },
    {
      icon: Phone,
      title: "Call Us",
      lines: [{ text: contactInfo.phone, href: telHref(contactInfo.phone) }],
    },
    {
      icon: Mail,
      title: "Email Us",
      lines: [
        { text: contactInfo.email, href: `mailto:${contactInfo.email}` },
        { text: contactInfo.admissionsEmail, href: `mailto:${contactInfo.admissionsEmail}` },
      ],
    },
    {
      icon: Clock,
      title: "Office Hours",
      lines: [{ text: contactInfo.officeHours }],
    },
  ];

  return (
    <section className="pt-20 pb-6 sm:pt-28">
      <Container>
        <StaggerGroup className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map((card, index) => (
            <StaggerItem
              key={card.title}
              className="group flex flex-col gap-8 rounded-3xl border border-border bg-card p-6 transition-[transform,box-shadow,border-color] duration-500 ease-out hover:-translate-y-1 hover:border-transparent hover:shadow-[0_24px_60px_-35px] hover:shadow-deep/60"
            >
              <div className="flex items-center justify-between">
                <span className="flex size-11 items-center justify-center rounded-full bg-secondary text-primary transition-colors duration-300 group-hover:bg-deep group-hover:text-accent dark:text-accent">
                  <card.icon className="size-5" aria-hidden="true" />
                </span>
                <span className="font-display text-sm text-muted-foreground italic">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>
              <div className="flex flex-col gap-2">
                <h3 className="font-display text-xl text-foreground">{card.title}</h3>
                <div className="flex flex-col gap-0.5 text-sm break-words text-muted-foreground">
                  {card.lines.map((line) =>
                    line.href ? (
                      <a
                        key={line.text}
                        href={line.href}
                        className="underline-offset-4 transition-colors hover:text-foreground hover:underline"
                      >
                        {line.text}
                      </a>
                    ) : (
                      <span key={line.text}>{line.text}</span>
                    ),
                  )}
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </Container>
    </section>
  );
}

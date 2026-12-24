import { Button } from "@/custom/button";
import { SectionBadge } from "@/custom/section-badge";
import { CONTACT_LINKS } from "@/lib/contacts";
import {
  Mail,
  Send,
  MessageSquareQuote,
  ContactRoundIcon,
  Linkedin,
} from "lucide-react";

const SECONDARY_LINKS = [
  { label: "Telegram", href: CONTACT_LINKS.telegram, icon: Send },
  { label: "LinkedIn", href: CONTACT_LINKS.linkedin, icon: Linkedin },
];

export const Contact = () => {
  return (
    <section
      id="contact"
      className="py-24 container mx-auto px-4 border-t border-border/50 space-y-7"
    >
      <SectionBadge icon={ContactRoundIcon} label="Aloqa uchun" />

      <div className="bg-primary rounded-[2rem] md:rounded-[3rem] p-8 md:p-16 text-primary-foreground relative overflow-hidden">
        {/* Dekorativ elementlar */}
        <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/4 w-96 h-96 bg-primary-foreground/10 rounded-full blur-3xl" />

        <div className="max-w-3xl space-y-8 relative z-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary-foreground/10 text-xs font-bold uppercase tracking-wider">
            <MessageSquareQuote size={14} />
            <span>Keling, gaplashamiz</span>
          </div>

          <h2 className="text-4xl md:text-6xl font-bold tracking-tighter italic sm:text-balance">
            Keyingi katta loyihangizni birga quramizmi?
          </h2>

          <p className="text-primary-foreground/80 text-lg md:text-xl leading-relaxed sm:text-balance">
            Men har doim yangi va qiziqarli loyihalar uchun ochiqman.
            Savollaringiz bo'lsa yoki shunchaki salom bermoqchi bo'lsangiz,
            yozing!
          </p>

          <div className="flex flex-wrap gap-4 pt-4">
            <Button
              size="md"
              variant="secondary"
              className="rounded-2xl font-bold"
              asChild
            >
              <a href={CONTACT_LINKS.email}>
                <Mail size={18} /> Email yuborish
              </a>
            </Button>
            {SECONDARY_LINKS.map(({ label, href, icon: Icon }) => (
              <Button
                key={label}
                size="md"
                variant="ghost"
                className="rounded-2xl font-bold border border-primary-foreground/25"
                asChild
              >
                <a href={href} target="_blank" rel="noreferrer">
                  <Icon size={18} /> {label}
                </a>
              </Button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

import { Button } from "@/custom/button";
import { SectionBadge } from "@/custom/section-badge";
import portrait from "@/assets/images/portrait.webp";
import { ArrowDown, Github, Mail, User } from "lucide-react";

export const About = () => {
  return (
    <section
      id="about"
      className="relative container mx-auto px-4 pt-16 lg:py-24 lg:min-h-[44rem] flex flex-col lg:justify-center gap-10"
    >
      <div className="relative z-10 lg:w-1/2 space-y-6">
        <SectionBadge icon={User} label="Full-Stack Developer" />

        <div className="space-y-3">
          <h1 className="text-5xl font-bold tracking-tight italic lg:text-7xl">
            Adham Rashidov
          </h1>
          <p className="text-2xl font-semibold tracking-tight text-foreground/80 lg:text-3xl">
            Murakkablikni soddalikka aylantiruvchi dasturchi.
          </p>
        </div>

        <p className="text-muted-foreground leading-relaxed text-lg max-w-2xl">
          Node.js backend tizimlari va React frontend ekotizimida ishlayman.
          Maqsadim — nafaqat ishlaydigan, balki foydalanuvchiga zavq
          beradigan, toza kod va zamonaviy arxitekturaga asoslangan raqamli
          mahsulotlar yaratish.
        </p>

        <div className="flex flex-wrap gap-4 pt-2">
          <Button
            size="md"
            className="rounded-2xl font-bold"
            asChild
          >
            <a href="#projects">
              Loyihalarni ko'rish <ArrowDown size={18} />
            </a>
          </Button>
          <Button
            variant="outline"
            size="md"
            className="rounded-2xl font-bold"
            asChild
          >
            <a href="#contact">
              <Mail size={18} /> Bog'lanish
            </a>
          </Button>
        </div>

        <p className="flex items-center gap-2 text-sm font-mono text-muted-foreground">
          <Github size={16} />
          <span className="font-bold text-foreground">50+</span> GitHub Repos
        </p>
      </div>

      {/* Foni shaffof portret: ikkala mavzuda ham sahifa foniga singib turadi */}
      <img
        src={portrait}
        alt="Adham Rashidov"
        width={1200}
        height={1200}
        fetchPriority="high"
        className="w-full max-w-xl mx-auto lg:absolute lg:bottom-0 lg:right-0 lg:mx-0 lg:h-full lg:w-7/12 lg:max-w-none object-contain object-bottom-right"
      />
    </section>
  );
};

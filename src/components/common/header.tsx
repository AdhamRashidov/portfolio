import { CopyButton } from "@/utils/copyButton";
import { ThemeToggle } from "@/utils/themetoggle";
import { Button } from "@/custom/button";
import { useAutoHideHeader } from "@/hooks/useAutoHideHeader";
import { useState, useEffect } from "react";
import resume from "@/assets/AdhamRashidov_Resume.pdf";
import man from "@/assets/images/man.png";

import {
  Dialog,
  DialogContent,
  DialogTrigger,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Menu } from "lucide-react";
import { VisuallyHidden } from "@radix-ui/react-visually-hidden";

export const Header = () => {
  const [activeSection, setActiveSection] = useState("");
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  useAutoHideHeader();

  useEffect(() => {
    const observerOptions = {
      root: null,
      // Section o'rtaga 40% kelganda uni 'active' deb hisoblaydi
      rootMargin: "-20% 0px -70% 0px",
      threshold: 0,
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    }, observerOptions);

    const sections = document.querySelectorAll("section[id]");
    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  const navLinks = [
    { name: "About", href: "#about" },
    { name: "Experience", href: "#experience" },
    { name: "Projects", href: "#projects" },
    { name: "Stack", href: "#stack" },
    { name: "Education", href: "#education" },
    { name: "GitHub", href: "#github" },
    { name: "Contact", href: "#contact" },
  ];

  // Silliq scroll uchun qo'shimcha mantiq (JavaScript orqali zaxira)
  const handleScroll = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    e.preventDefault();
    const targetId = href.replace("#", "");
    const element = document.getElementById(targetId);
    if (element) {
      // Pastga o'tilganda header yashirinadi, yuqoriga qaytilganda joy egallaydi
      const headerOffset = element.offsetTop > window.scrollY ? 0 : 64;
      window.scrollTo({
        top: element.offsetTop - headerOffset,
        behavior: "smooth",
      });
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-border bg-background/80 backdrop-blur-md translate-y-[calc(var(--header-offset)-4rem-1px)] in-[html:not([data-header-hidden])]:translate-y-0 has-[:focus-visible]:translate-y-0 transition-transform duration-300 ease-out motion-reduce:transition-none">
      <nav className="container mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            className="text-xl font-bold tracking-tighter font-mono hover:opacity-80 transition-opacity"
          >
            ADHAM<span className="text-muted-foreground">.dev</span>
          </a>

          <Dialog>
            <DialogTrigger asChild>
              <div className="w-10 h-10 rounded-full overflow-hidden border border-border shrink-0 cursor-pointer hover:ring-2 hover:ring-primary/50 transition-all">
                <img
                  src={man}
                  alt="developer"
                  className="w-full h-full object-cover"
                />
              </div>
            </DialogTrigger>

            <DialogContent className="sm:max-w-106.25 p-0 overflow-hidden bg-transparent border-none shadow-none flex items-center justify-center">
              <VisuallyHidden>
                <DialogTitle>Developer Profile Picture</DialogTitle>
              </VisuallyHidden>

              <div className="relative w-full aspect-square max-w-150 rounded-full overflow-hidden border-4 border-background shadow-2xl animate-in zoom-in duration-300">
                <img
                  src={man}
                  alt="developer large"
                  className="w-full h-full object-cover"
                />
              </div>
            </DialogContent>
          </Dialog>
        </div>

        {/* Navigation */}
        <div className="hidden lg:flex items-center gap-6">
          {navLinks.map((link) => {
            const sectionId = link.href.substring(1);
            const isActive = activeSection === sectionId;

            return (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleScroll(e, link.href)}
                className={`text-sm font-medium transition-all duration-300 relative py-1
                  ${isActive ? "text-foreground" : "text-muted-foreground hover:text-foreground"}
                `}
              >
                {link.name}
                {isActive && (
                  <span className="absolute bottom-0 left-0 w-full h-0.5 bg-foreground rounded-full" />
                )}
              </a>
            );
          })}
        </div>

        {/* Actions */}
        <div className="flex items-center gap-3">
          <div className="hidden sm:flex items-center border-r pr-3 gap-1">
            <span className="text-xs text-muted-foreground font-mono">
              Email:
            </span>
            <CopyButton text={import.meta.env.VITE_EMAIL} />
          </div>
          <ThemeToggle />
          <Button
            variant="secondary"
            size="sm"
            asChild
            className="sm:flex h-9 rounded-xl hover:animate-out hover:bg-primary hover:text-primary-foreground transition-all duration-300"
          >
            <a href={resume} target="_blank" rel="noreferrer">
              Resume
            </a>
          </Button>

          {/* Mobil navigatsiya */}
          <Sheet open={isMenuOpen} onOpenChange={setIsMenuOpen}>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="lg:hidden"
                aria-label="Menyuni ochish"
              >
                <Menu />
              </Button>
            </SheetTrigger>
            <SheetContent>
              <SheetHeader>
                <SheetTitle className="font-mono italic text-2xl">
                  Menyu
                </SheetTitle>
                <SheetDescription>Kerakli bo'limni tanlang</SheetDescription>
              </SheetHeader>
              <div className="flex flex-col gap-1 px-4">
                {navLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={(e) => {
                      setIsMenuOpen(false);
                      handleScroll(e, link.href);
                    }}
                    className={`rounded-xl px-4 py-3 text-base font-medium transition-colors hover:bg-muted ${
                      activeSection === link.href.substring(1)
                        ? "bg-muted text-foreground"
                        : "text-muted-foreground"
                    }`}
                  >
                    {link.name}
                  </a>
                ))}
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </nav>
    </header>
  );
};

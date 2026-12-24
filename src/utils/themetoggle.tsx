import { Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useEffect, useState } from "react";

interface ThemeToggleProps {
  variant?:
    | "default"
    | "destructive"
    | "outline"
    | "secondary"
    | "ghost"
    | "link";
  size?: "default" | "sm" | "lg" | "icon";
  showText?: boolean;
}

// Saqlangan tanlov bo'lmasa, tizim sozlamasiga qaraymiz
const getInitialIsDark = () => {
  const savedTheme = localStorage.getItem("theme");
  if (savedTheme) return savedTheme === "dark";
  return window.matchMedia("(prefers-color-scheme: dark)").matches;
};

export const ThemeToggle = ({
  variant = "ghost",
  size = "icon",
  showText = false,
}: ThemeToggleProps) => {
  const [isDark, setIsDark] = useState<boolean>(getInitialIsDark);

  useEffect(() => {
    document.body.classList.toggle("dark", isDark);
  }, [isDark]);

  const toggleTheme = () => {
    const newIsDark = !isDark;
    setIsDark(newIsDark);
    localStorage.setItem("theme", newIsDark ? "dark" : "light");
  };

  return (
    <Button onClick={toggleTheme} variant={variant} size={size}>
      {isDark ? (
        <>
          <Sun className={showText ? "mr-2 h-4 w-4" : "h-4 w-4"} />
          {showText && "Light Mode"}
        </>
      ) : (
        <>
          <Moon className={showText ? "mr-2 h-4 w-4" : "h-4 w-4"} />
          {showText && "Dark Mode"}
        </>
      )}
    </Button>
  );
};

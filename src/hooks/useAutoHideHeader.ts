import { useEffect } from "react";

const HIDDEN_ATTRIBUTE = "data-header-hidden";
// Sahifaning eng tepasida header doim ko'rinadi
const TOP_OFFSET = 64;

const isPage = (target: EventTarget | null) => target === document;

const getPosition = (target: EventTarget | null) => {
  if (!isPage(target)) return (target as HTMLElement).scrollTop;

  // iOS'da sahifa chetidan "sakrab" qaytishi yo'nalish deb hisoblanmaydi
  const max = document.documentElement.scrollHeight - window.innerHeight;
  return Math.min(Math.max(window.scrollY, 0), max);
};

/**
 * Pastga scroll qilinganda header'ni yashiradi, yuqoriga qaytilsa chiqaradi.
 * Holat <html> atributida turadi: `--header-offset` (index.css) shunga qarab
 * o'zgaradi, header va unga yopishadigan elementlar birga harakatlanadi.
 */
export const useAutoHideHeader = () => {
  useEffect(() => {
    const root = document.documentElement;
    const positions = new WeakMap<EventTarget, number>();
    positions.set(document, getPosition(document));

    const handleScroll = ({ target }: Event) => {
      if (!target) return;
      // Faqat sahifa va uning ichidagi ro'yxatlar (oyna va menyular emas)
      if (!isPage(target) && !(target as HTMLElement).closest("main")) return;

      const position = getPosition(target);
      const delta = position - (positions.get(target) ?? 0);
      positions.set(target, position);

      if (window.scrollY <= TOP_OFFSET) {
        root.removeAttribute(HIDDEN_ATTRIBUTE);
        return;
      }
      // Panel joyiga avtomatik tortilayotganda foydalanuvchi yo'nalishi saqlanadi
      if (Math.abs(delta) < 1 || root.hasAttribute("data-docking")) return;

      root.toggleAttribute(HIDDEN_ATTRIBUTE, delta > 0);
    };

    // scroll hodisasi yuqoriga ko'tarilmaydi, ichki ro'yxatlar uchun capture kerak
    const options = { capture: true, passive: true };
    window.addEventListener("scroll", handleScroll, options);

    return () => {
      window.removeEventListener("scroll", handleScroll, options);
      root.removeAttribute(HIDDEN_ATTRIBUTE);
    };
  }, []);
};

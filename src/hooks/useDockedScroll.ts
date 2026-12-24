import { useEffect, useRef, useState } from "react";

const HEADER_HEIGHT = 64;
const SETTLE_DELAY = 100;
// Panel header'ga shu masofadan yaqin bo'lsa (viewport ulushi), joyiga tortiladi
const DOCK_RANGE = 0.5;
// Shuncha ms jimlikdan keyingi wheel yangi harakat hisoblanadi
const GESTURE_GAP = 150;
// Sichqoncha g'ildiragining bitta qadami; trackpad ancha mayda qiymat yuboradi
const WHEEL_STEP = 100;
const LINE_HEIGHT = 16;

const hasRoom = (list: HTMLElement, direction: number) =>
  direction > 0
    ? list.scrollTop + list.clientHeight < list.scrollHeight - 2
    : list.scrollTop > 0;

/**
 * Panel header ostiga yopishganda ichidagi ro'yxat scroll bo'ladi, chegaraga
 * yetgach esa scroll sahifaga ulanib ketadi. Brauzer uzluksiz trackpad
 * harakatini ro'yxatga bog'lab qo'ygani uchun davomini o'zimiz uzatamiz.
 * Ro'yxatdan tashqarida scroll qilinsa, sahifa odatdagidek suriladi.
 */
export const useDockedScroll = () => {
  const panelRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const [isDocked, setIsDocked] = useState(false);

  useEffect(() => {
    let input: "wheel" | "touch" | null = null;
    let isTouching = false;
    let isOverList = false;
    let isSettled = false;
    let isLeaving = false;
    let direction = 0;
    let lastY = window.scrollY;
    let handOff = { time: -Infinity, direction: 0, top: 0 };
    let settleTimer: number | undefined;

    const getGap = () =>
      (panelRef.current?.getBoundingClientRect().top ?? Infinity) -
      HEADER_HEIGHT;

    const dockIfNeeded = () => {
      const list = listRef.current;
      const gap = getGap();
      isSettled = Math.abs(gap) <= 1;
      if (!list || !input || isTouching || isLeaving || isSettled) return;

      const isTargeted =
        input === "wheel" ? list.matches(":hover") : isOverList;
      const isNear = Math.abs(gap) < window.innerHeight * DOCK_RANGE;

      if (isTargeted && isNear && hasRoom(list, direction)) {
        window.scrollBy({ top: gap, behavior: "smooth" });
      }
    };

    const scheduleDock = () => {
      window.clearTimeout(settleTimer);
      settleTimer = window.setTimeout(dockIfNeeded, SETTLE_DELAY);
    };

    const handleScroll = () => {
      const isAtDock = Math.abs(getGap()) <= 1;
      const nextDirection = Math.sign(window.scrollY - lastY) || direction;
      if (nextDirection !== direction) isLeaving = false;
      direction = nextDirection;
      lastY = window.scrollY;

      // Yopishgan panel o'rniga sahifa surilsa: scroll neytral joydan yoki
      // ro'yxat tugagan, demak foydalanuvchini ushlab qolmaymiz
      if (isSettled && !isAtDock) {
        isSettled = false;
        isLeaving = true;
      }
      setIsDocked(isAtDock);
      scheduleDock();
    };

    const trackInput = (type: "wheel" | "touch", target: EventTarget | null) => {
      input = type;
      isOverList = listRef.current?.contains(target as Node) ?? false;
    };

    const handleWheel = (e: WheelEvent) => trackInput("wheel", e.target);

    const handOffToPage = (e: WheelEvent) => {
      const list = listRef.current;
      if (!list || !e.deltaY || e.ctrlKey) return;

      const wheelDirection = Math.sign(e.deltaY);
      const isSameGesture =
        e.timeStamp - handOff.time < GESTURE_GAP &&
        wheelDirection === handOff.direction;
      const isAtEdge =
        Math.abs(getGap()) <= 1 &&
        list.contains(e.target as Node) &&
        !hasRoom(list, wheelDirection);
      if (!isSameGesture && !isAtEdge) return;

      if (e.cancelable) e.preventDefault();
      const delta =
        e.deltaMode === WheelEvent.DOM_DELTA_LINE
          ? e.deltaY * LINE_HEIGHT
          : e.deltaY;
      handOff = {
        time: e.timeStamp,
        direction: wheelDirection,
        top: (isSameGesture ? handOff.top : window.scrollY) + delta,
      };
      isSettled = false;
      isLeaving = true;
      window.scrollTo({
        top: handOff.top,
        behavior: Math.abs(delta) >= WHEEL_STEP ? "smooth" : "instant",
      });
    };

    const handleTouchStart = (e: TouchEvent) => {
      isTouching = true;
      isLeaving = false;
      trackInput("touch", e.target);
    };
    const handleTouchEnd = () => {
      isTouching = false;
      scheduleDock();
    };
    // Klaviatura va navigatsiya orqali surilganda aralashmaymiz
    const resetInput = () => {
      input = null;
    };

    const controller = new AbortController();
    const options = { passive: true, signal: controller.signal };
    window.addEventListener("scroll", handleScroll, options);
    window.addEventListener("wheel", handleWheel, options);
    panelRef.current?.addEventListener("wheel", handOffToPage, {
      passive: false,
      signal: controller.signal,
    });
    window.addEventListener("touchstart", handleTouchStart, options);
    window.addEventListener("touchend", handleTouchEnd, options);
    window.addEventListener("touchcancel", handleTouchEnd, options);
    window.addEventListener("keydown", resetInput, options);
    window.addEventListener("click", resetInput, options);
    handleScroll();

    return () => {
      controller.abort();
      window.clearTimeout(settleTimer);
    };
  }, []);

  return { panelRef, listRef, isDocked };
};

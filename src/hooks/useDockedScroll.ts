import { useEffect, useRef, useState } from "react";

const SETTLE_DELAY = 100;
// Panel ekran tepasiga shu masofadan yaqin bo'lsa (viewport ulushi), joyiga tortiladi
const DOCK_RANGE = 0.5;
// Shuncha ms jimlikdan keyingi wheel yangi harakat hisoblanadi
const GESTURE_GAP = 150;
// Brauzer wheel'ni oldingi scroll bo'lgan joyga shuncha ms bog'lab turadi
const LATCH_TIME = 600;
// Sichqoncha g'ildiragining bitta qadami; trackpad ancha mayda qiymat yuboradi
const WHEEL_STEP = 100;
const LINE_HEIGHT = 16;

const hasRoom = (list: HTMLElement, direction: number) =>
  direction > 0
    ? list.scrollTop + list.clientHeight < list.scrollHeight - 2
    : list.scrollTop > 0;

/**
 * Panel ekran tepasiga yopishganda ichidagi ro'yxat scroll bo'ladi, chegaraga
 * yetgach esa scroll sahifaga ulanib ketadi. Brauzer uzluksiz harakatni u
 * boshlangan joyga bog'lab qo'ygani uchun chegaralarda uni o'zimiz uzatamiz.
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
    let dockedAt = -Infinity;
    let listWheelAt = -Infinity;
    let relay = {
      scroller: null as HTMLElement | null,
      time: -Infinity,
      direction: 0,
      top: 0,
    };
    let settleTimer: number | undefined;

    const getGap = () =>
      panelRef.current?.getBoundingClientRect().top ?? Infinity;

    // Avtomatik tortilish header'ni ochib-yopmasligi uchun (useAutoHideHeader)
    const setDocking = (isDocking: boolean) =>
      document.documentElement.toggleAttribute("data-docking", isDocking);

    const dockIfNeeded = () => {
      setDocking(false);
      const list = listRef.current;
      const gap = getGap();
      isSettled = Math.abs(gap) <= 1;
      if (!list || !input || isTouching || isLeaving || isSettled) return;

      const isTargeted =
        input === "wheel" ? list.matches(":hover") : isOverList;
      const isNear = Math.abs(gap) < window.innerHeight * DOCK_RANGE;

      if (isTargeted && isNear && hasRoom(list, direction)) {
        setDocking(true);
        window.scrollBy({ top: gap, behavior: "smooth" });
      }
    };

    const scheduleDock = () => {
      window.clearTimeout(settleTimer);
      settleTimer = window.setTimeout(dockIfNeeded, SETTLE_DELAY);
    };

    const handleScroll = () => {
      const now = performance.now();
      const wasAtDock = dockedAt > -Infinity;
      const isAtDock = Math.abs(getGap()) <= 1;
      if (isAtDock !== wasAtDock) dockedAt = isAtDock ? now : -Infinity;

      const nextDirection = Math.sign(window.scrollY - lastY) || direction;
      if (nextDirection !== direction) isLeaving = false;
      direction = nextDirection;
      lastY = window.scrollY;

      // Yopishgan panel o'rniga sahifa surilsa: scroll neytral joydan yoki
      // ro'yxat tugagan, demak foydalanuvchini ushlab qolmaymiz
      if (isSettled && !isAtDock) {
        isSettled = false;
        isLeaving = now - listWheelAt > GESTURE_GAP;
      }
      setIsDocked(isAtDock);
      scheduleDock();
    };

    const trackInput = (type: "wheel" | "touch", target: EventTarget | null) => {
      input = type;
      setDocking(false);
      isOverList = listRef.current?.contains(target as Node) ?? false;
    };

    const handleWheel = (e: WheelEvent) => trackInput("wheel", e.target);

    const isSameGesture = (e: WheelEvent, scroller: HTMLElement) =>
      relay.scroller === scroller &&
      relay.direction === Math.sign(e.deltaY) &&
      e.timeStamp - relay.time < GESTURE_GAP;

    const relayTo = (scroller: HTMLElement, e: WheelEvent) => {
      if (e.cancelable) e.preventDefault();

      const delta =
        e.deltaMode === WheelEvent.DOM_DELTA_LINE
          ? e.deltaY * LINE_HEIGHT
          : e.deltaY;
      const from = isSameGesture(e, scroller) ? relay.top : scroller.scrollTop;
      relay = {
        scroller,
        time: e.timeStamp,
        direction: Math.sign(e.deltaY),
        top: from + delta,
      };
      scroller.scrollTo({
        top: relay.top,
        behavior: Math.abs(delta) >= WHEEL_STEP ? "smooth" : "instant",
      });
    };

    const handlePanelWheel = (e: WheelEvent) => {
      const list = listRef.current;
      const page = document.documentElement;
      if (!list || !e.deltaY || e.ctrlKey) return;

      const isListTarget =
        Math.abs(getGap()) <= 1 && list.contains(e.target as Node);

      if (isListTarget && hasRoom(list, Math.sign(e.deltaY))) {
        listWheelAt = performance.now();
        // Endigina yopishgan: brauzer hali sahifani surayotgan bo'lishi mumkin
        const isLatchedToPage = listWheelAt - dockedAt < LATCH_TIME;
        if (e.cancelable && isLatchedToPage) relayTo(list, e);
        return;
      }

      if (isListTarget || isSameGesture(e, page)) {
        isSettled = false;
        isLeaving = true;
        relayTo(page, e);
      }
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
    panelRef.current?.addEventListener("wheel", handlePanelWheel, {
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
      setDocking(false);
      window.clearTimeout(settleTimer);
    };
  }, []);

  return { panelRef, listRef, isDocked };
};

import React, { useEffect, useRef, useState } from "react";
import { ShoppingBag, Search, Globe, DollarSign, Phone, Sparkles, ArrowRight, Sun, Moon } from "lucide-react";
import { Product } from "../types";

import modelTshirt from "../assets/images/cutout_tshirt.png";
import modelSweater from "../assets/images/cutout_sweater.png";
import modelLinen from "../assets/images/cutout_linen.png";
import modelHoodie from "../assets/images/cutout_hoodie.png";
import modelRinger from "../assets/images/cutout_ringer.png";

export interface VirtualFitItem {
  id: string;
  n: string;
  nameFa: string;
  p: number;
  priceIrt: number;
  g: [number, number];
  modelImg: string;
  modelStyle?: React.CSSProperties;
  c: [string, string][];
}

export const VIRTUAL_FIT_ITEMS: VirtualFitItem[] = [
  {
    id: "vf_tshirt",
    n: "Basic T-shirt",
    nameFa: "تیشرت بیسیک",
    p: 45,
    priceIrt: 2250000,
    g: [1.14, 3.06],
    modelImg: modelTshirt,
    modelStyle: { objectPosition: "center bottom", transform: "scale(1.06)", transformOrigin: "center bottom" },
    c: [["White", "#f4f2ee"], ["Ash", "#c9c7c2"], ["Charcoal", "#3b3c3f"], ["Navy", "#27324d"]],
  },
  {
    id: "vf_sweater",
    n: "Basic Sweater",
    nameFa: "پلیور بافت کرم",
    p: 105,
    priceIrt: 5250000,
    g: [49.7, 1.39],
    modelImg: modelSweater,
    modelStyle: { objectPosition: "center bottom", transform: "scale(0.98)", transformOrigin: "center bottom" },
    c: [["Cream", "#f6f4ef"], ["Oat", "#ddd3c2"], ["Sage", "#b9c2ae"], ["Black", "#1f1f21"]],
  },
  {
    id: "vf_linen",
    n: "Linen Shirt",
    nameFa: "شومیز لینن سفید",
    p: 95,
    priceIrt: 4750000,
    g: [98.2, 3.33],
    modelImg: modelLinen,
    modelStyle: { objectPosition: "center bottom", transform: "scale(1.12)", transformOrigin: "center bottom" },
    c: [["White", "#f7f6f1"], ["Sand", "#d9ccb4"], ["Sky", "#bcd0e2"], ["Olive", "#717556"]],
  },
  {
    id: "vf_hoodie",
    n: "Grey Hoodie",
    nameFa: "هودی طوسی",
    p: 110,
    priceIrt: 5500000,
    g: [1.14, 93.3],
    modelImg: modelHoodie,
    modelStyle: { objectPosition: "center bottom", transform: "scale(1.08)", transformOrigin: "center bottom" },
    c: [["Heather", "#a9a9a8"], ["Bone", "#e6e1d6"], ["Forest", "#33463a"], ["Black", "#1f1f21"]],
  },
  {
    id: "vf_ringer",
    n: "Ringer Tee",
    nameFa: "تیشرت رینگر",
    p: 55,
    priceIrt: 2750000,
    g: [49.7, 95.3],
    modelImg: modelRinger,
    modelStyle: { objectPosition: "center bottom", transform: "scale(1.08)", transformOrigin: "center bottom" },
    c: [["White / Black", "#f4f2ee"], ["Cream / Navy", "#efe6d3"], ["Grey / Red", "#c9c7c2"], ["White / Green", "#e9efe8"]],
  },
];

const EASE_ROLL = "cubic-bezier(.2,.8,.2,1)";
const EASE_SCAN = "cubic-bezier(.65,0,.35,1)";
const SIZES = ["S", "M", "L", "XL"];
const mod = (n: number, m: number) => ((n % m) + m) % m;

function matchVirtualIndex(product: Product | null): number {
  if (!product) return 0;
  const text = `${product.nameFa} ${product.nameEn} ${product.subCategoryFa} ${product.subCategoryEn}`.toLowerCase();
  if (text.includes("هودی") || text.includes("hoodie") || text.includes("سوئیت") || text.includes("sweat")) return 3;
  if (text.includes("شومیز") || text.includes("بلوز") || text.includes("لینن") || text.includes("shirt") || text.includes("blouse") || text.includes("پیراهن")) return 2;
  if (text.includes("بافت") || text.includes("پلیور") || text.includes("sweater") || text.includes("knit") || text.includes("پالتو") || text.includes("کت")) return 1;
  if (text.includes("رینگر") || text.includes("کراپ") || text.includes("تاپ") || text.includes("ringer")) return 4;
  return 0;
}

interface SpatialTryOnHeroProps {
  isActive: boolean;
  isRtl: boolean;
  currency: "IRT" | "USD";
  cartCount: number;
  unreadNotifications: number;
  roomRef: React.RefObject<HTMLDivElement | null>;
  focusedProduct: Product | null;
  onAddVirtualItem: (item: VirtualFitItem, colorLabel: string, colorHex: string, size: string) => void;
  onAddBoutiqueProduct: (product: Product, colorHex: string, size: string) => void;
  onOpenShopTab: (tab: "all" | "women" | "printing" | "handcrafts" | "sale" | "brands" | "dashboard") => void;
  onOpenMenu: () => void;
  onOpenCart: () => void;
  onOpenContact: () => void;
  onToggleLanguage: () => void;
  onToggleCurrency: () => void;
  onClearFocusedProduct: () => void;
  theme: "light" | "dark";
  onToggleTheme: () => void;
}

export default function SpatialTryOnHero({
  isActive,
  isRtl,
  currency,
  cartCount,
  unreadNotifications,
  roomRef,
  focusedProduct,
  onAddVirtualItem,
  onAddBoutiqueProduct,
  onOpenShopTab,
  onOpenMenu,
  onOpenCart,
  onOpenContact,
  onToggleLanguage,
  onToggleCurrency,
  onClearFocusedProduct,
  theme,
  onToggleTheme,
}: SpatialTryOnHeroProps) {
  const [activeTopTab, setActiveTopTab] = useState(0);
  const [selectedSize, setSelectedSize] = useState("M");
  const [selectedColorIdx, setSelectedColorIdx] = useState(0);
  const [shownIdx, setShownIdx] = useState(0);
  const [curModelIdx, setCurModelIdx] = useState(0);
  const [nextModelIdx, setNextModelIdx] = useState(0);

  const ghostRef = useRef<HTMLDivElement>(null);
  const tabsRef = useRef<HTMLElement>(null);
  const pillRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const mCurRef = useRef<HTMLDivElement>(null);
  const mNextRef = useRef<HTMLDivElement>(null);
  const scanGridRef = useRef<HTMLDivElement>(null);
  const scanLineRef = useRef<HTMLDivElement>(null);
  const bThumbRef = useRef<HTMLDivElement>(null);
  const bNameRef = useRef<HTMLSpanElement>(null);
  const bPriceRef = useRef<HTMLSpanElement>(null);
  const bColLblRef = useRef<HTMLSpanElement>(null);
  const curRef = useRef<HTMLDivElement>(null);

  const targetRef = useRef(0);
  const activeRef = useRef(isActive);
  activeRef.current = isActive;

  const focusedRef = useRef<Product | null>(focusedProduct);
  focusedRef.current = focusedProduct;

  const t = (fa: string, en: string) => (isRtl ? fa : en);

  const topTabs = [
    { key: "women", label: t("مد و پوشاک", "Fashion") },
    { key: "printing", label: t("چاپ روی لباس", "Printing") },
    { key: "handcrafts", label: t("هنرهای دستی", "Handcrafts") },
    { key: "sale", label: t("فروش ویژه", "Sale") },
  ];

  // Jump arc to matching garment whenever a user clicks "پرو مجازی" on any Boutique product
  useEffect(() => {
    if (isActive) {
      setActiveTopTab(0);
      if (focusedProduct) {
        const matched = matchVirtualIndex(focusedProduct);
        targetRef.current = matched;
        setSelectedSize(focusedProduct.sizes[0] || "M");
        setSelectedColorIdx(0);
      }
    }
  }, [isActive, focusedProduct]);

  const positionPill = () => {
    const tabsEl = tabsRef.current;
    const pillEl = pillRef.current;
    if (!tabsEl || !pillEl) return;
    const btn = tabsEl.querySelector("button.active") as HTMLButtonElement | null;
    if (!btn) return;
    pillEl.style.width = `${btn.offsetWidth}px`;
    pillEl.style.transform = `translateX(${btn.offsetLeft}px)`;
  };

  useEffect(() => {
    positionPill();
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(positionPill);
    }
  }, [activeTopTab, isRtl, isActive]);

  // Toggle fine-pointer custom cursor only when Try-On sub-page is active
  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)").matches;
    if (isActive && fine) {
      document.body.classList.add("vf-hero-cursor");
    } else {
      document.body.classList.remove("vf-hero-cursor");
    }
    return () => {
      document.body.classList.remove("vf-hero-cursor");
    };
  }, [isActive]);

  // Rolling text helper
  const rollLine = (mask: HTMLElement | null, text: string, instant: boolean) => {
    if (!mask) return;
    const rm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const prev = mask.querySelector("span:not(.out)") as HTMLSpanElement | null;
    if (prev && prev.textContent === text) return;
    if (rm || instant || !prev) {
      mask.innerHTML = "";
      const s = document.createElement("span");
      s.textContent = text;
      mask.appendChild(s);
      return;
    }
    mask.querySelectorAll("span.out").forEach((n) => n.remove());
    prev.classList.add("out");
    const next = document.createElement("span");
    next.textContent = text;
    mask.appendChild(next);

    const aOut = prev.animate(
      [{ transform: "translateY(0)" }, { transform: "translateY(-110%)" }],
      { duration: 620, easing: EASE_ROLL, fill: "forwards" }
    );
    next.animate(
      [{ transform: "translateY(110%)" }, { transform: "translateY(0)" }],
      { duration: 620, easing: EASE_ROLL, fill: "forwards" }
    );
    aOut.onfinish = () => prev.remove();
  };

  const formatVirtualPrice = (item: VirtualFitItem) =>
    currency === "IRT"
      ? `${(item.priceIrt * 10).toLocaleString("fa-IR")} ریال`
      : `$${item.p}`;

  const formatProductPrice = (p: Product) =>
    currency === "IRT"
      ? `${(p.priceIrt * 10).toLocaleString("fa-IR")} ریال`
      : `$${p.priceUsd}`;

  const isFocusedMode =
    !!focusedProduct && shownIdx === matchVirtualIndex(focusedProduct);

  // Sync rolling text on language / currency / focused product change
  useEffect(() => {
    if (isFocusedMode && focusedProduct) {
      rollLine(bNameRef.current, isRtl ? focusedProduct.nameFa : focusedProduct.nameEn, true);
      rollLine(bPriceRef.current, formatProductPrice(focusedProduct), true);
      const col = focusedProduct.colors[selectedColorIdx] || focusedProduct.colors[0];
      rollLine(bColLblRef.current, `${t("رنگ", "Color")} · ${isRtl ? col.nameFa : col.nameEn}`, true);
    } else {
      const item = VIRTUAL_FIT_ITEMS[shownIdx];
      rollLine(bNameRef.current, isRtl ? item.nameFa : item.n, true);
      rollLine(bPriceRef.current, formatVirtualPrice(item), true);
      const colLabel = item.c[selectedColorIdx]?.[0] || item.c[0][0];
      rollLine(bColLblRef.current, `${t("رنگ", "Color")} · ${colLabel}`, true);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currency, isRtl, focusedProduct, isFocusedMode]);

  // Main VirtualFit 3D Arc & Scan-Line Reveal Engine
  useEffect(() => {
    const RM = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const FINE = window.matchMedia("(pointer: fine)").matches;

    let W = window.innerWidth;
    let H = window.innerHeight;
    let XS: number[] = [];

    const resize = () => {
      W = window.innerWidth;
      H = window.innerHeight;
      const phone = W <= 767;
      const base = phone ? [0, 0.36, 0.5, 0.56, 0.6, 0.62] : [0, 0.215, 0.345, 0.432, 0.49, 0.52];
      XS = base.map((v) => v * W);
      const cw = phone ? Math.min(W * 0.3, 170) : Math.min(W * 0.148, H * 0.33);
      document.documentElement.style.setProperty("--CW", `${cw}px`);
      positionPill();
    };

    const xAt = (a: number) => {
      if (a >= 5) return XS[5];
      const lo = Math.floor(a);
      const f = a - lo;
      return XS[lo] + (XS[lo + 1] - XS[lo]) * f;
    };

    let shown = -1;
    let scanAnims: Animation[] = [];
    let runId = 0;

    const cancelScan = () => {
      scanAnims.forEach((a) => a.cancel());
      scanAnims = [];
    };

    const tryOn = (idx: number) => {
      const first = shown === -1;
      shown = idx;
      setShownIdx(idx);
      setSelectedColorIdx(0);
      const item = VIRTUAL_FIT_ITEMS[idx];
      const fp = focusedRef.current;
      const useFocused = fp && matchVirtualIndex(fp) === idx;

      if (bThumbRef.current && !RM && !first) {
        bThumbRef.current.animate(
          [{ transform: "translateY(70%) scale(.8)" }, { transform: "translateY(0) scale(1)" }],
          { duration: 650, easing: EASE_ROLL }
        );
      }

      const rtlNow = document.documentElement.dir === "rtl";
      if (useFocused && fp) {
        rollLine(bNameRef.current, rtlNow ? fp.nameFa : fp.nameEn, first);
        rollLine(bPriceRef.current, currency === "IRT" ? `${(fp.priceIrt * 10).toLocaleString("fa-IR")} ریال` : `$${fp.priceUsd}`, first);
        rollLine(bColLblRef.current, `${rtlNow ? "رنگ" : "Color"} · ${rtlNow ? fp.colors[0].nameFa : fp.colors[0].nameEn}`, first);
      } else {
        rollLine(bNameRef.current, rtlNow ? item.nameFa : item.n, first);
        rollLine(bPriceRef.current, currency === "IRT" ? `${(item.priceIrt * 10).toLocaleString("fa-IR")} ریال` : `$${item.p}`, first);
        rollLine(bColLblRef.current, `${rtlNow ? "رنگ" : "Color"} · ${item.c[0][0]}`, first);
      }

      cancelScan();
      const myRun = ++runId;
      const mCur = mCurRef.current;
      const mNext = mNextRef.current;
      const scanGrid = scanGridRef.current;
      const scanLine = scanLineRef.current;
      if (!mCur || !mNext || !scanGrid || !scanLine) return;

      if (RM || first) {
        setCurModelIdx(idx);
        mCur.style.opacity = "1";
        mNext.style.opacity = "0";
        return;
      }

      setNextModelIdx(idx);
      mNext.style.opacity = "1";
      mNext.style.clipPath = "inset(0 0 100% 0)";

      const aClip = mNext.animate(
        [{ clipPath: "inset(0 0 100% 0)" }, { clipPath: "inset(0 0 0% 0)" }],
        { duration: 950, easing: EASE_SCAN, fill: "forwards" }
      );
      const aGrid = scanGrid.animate(
        [
          { clipPath: "inset(0 0 100% 0)" },
          { clipPath: "inset(0 0 0 0)", offset: 0.5 },
          { clipPath: "inset(100% 0 0 0)" },
        ],
        { duration: 1092, easing: EASE_SCAN }
      );
      const aScan = scanLine.animate(
        [
          { top: "0%", transform: "scaleX(.2)", opacity: 0 },
          { top: "6%", transform: "scaleX(1)", opacity: 1, offset: 0.08 },
          { top: "94%", transform: "scaleX(1)", opacity: 1, offset: 0.92 },
          { top: "100%", transform: "scaleX(.2)", opacity: 0 },
        ],
        { duration: 950, easing: EASE_SCAN }
      );
      const aSettle = mNext.animate(
        [{ transform: "scale(1.015)" }, { transform: "scale(1)" }],
        { duration: 1250, easing: "ease-out" }
      );

      scanAnims = [aClip, aGrid, aScan, aSettle];
      aClip.onfinish = () => {
        if (myRun !== runId) return;
        setCurModelIdx(idx);
        mCur.style.opacity = "1";
        mNext.style.opacity = "0";
        cancelScan();
      };
    };

    let pos = 0;
    let intro = RM ? 1 : 0;
    let dragging = false;
    let px = 0;
    let py = 0;
    let sx = 0;
    let sy = 0;
    let dragStartX = 0;
    let dragStartY = 0;
    let p0 = 0;
    let moved = 0;
    let lastX = 0;
    let lastT = 0;
    let vel = 0;
    let downCard: HTMLElement | null = null;

    let cx = W / 2;
    let cy = H / 2;
    let cTx = W / 2;
    let cTy = H / 2;
    let curVisible = false;
    let curMode = "";

    const setCursorMode = (mode: string) => {
      const cur = curRef.current;
      if (!cur || curMode === mode) return;
      curMode = mode;
      cur.classList.remove("try", "drag", "btn");
      if (mode) cur.classList.add(mode);
    };

    const updateCursorHover = (el: Element | null) => {
      if (!FINE || !el || !activeRef.current) return;
      if (dragging) setCursorMode("drag");
      else if (el.closest("button, a, input, select, textarea")) setCursorMode("btn");
      else if (el.closest(".vf-card")) setCursorMode("try");
      else setCursorMode("drag");
    };

    const onPointerMoveWindow = (e: PointerEvent) => {
      px = e.clientX / W - 0.5;
      py = e.clientY / H - 0.5;
      if (FINE && activeRef.current) {
        cTx = e.clientX;
        cTy = e.clientY;
        const cur = curRef.current;
        if (cur && !curVisible) {
          cx = cTx;
          cy = cTy;
          cur.style.opacity = "1";
          curVisible = true;
        }
        updateCursorHover(document.elementFromPoint(e.clientX, e.clientY));
      } else if (curRef.current && curVisible) {
        curRef.current.style.opacity = "0";
        curVisible = false;
      }
    };

    const onPointerDownWindow = () => {
      if (FINE && activeRef.current && curRef.current) curRef.current.classList.add("down");
    };
    const onPointerUpWindow = () => {
      if (FINE && curRef.current) curRef.current.classList.remove("down");
    };
    const onPointerLeaveDoc = () => {
      if (curRef.current) curRef.current.style.opacity = "0";
      curVisible = false;
    };

    const stage = stageRef.current;
    const onStageDown = (e: PointerEvent) => {
      if (!activeRef.current || !stage) return;
      dragging = true;
      dragStartX = e.clientX;
      dragStartY = e.clientY;
      lastX = e.clientX;
      lastT = performance.now();
      vel = 0;
      p0 = pos;
      moved = 0;
      downCard = (e.target as HTMLElement).closest(".vf-card");
      stage.setPointerCapture(e.pointerId);
      if (FINE) setCursorMode("drag");
    };

    const onStageMove = (e: PointerEvent) => {
      if (!dragging) return;
      const dx = e.clientX - dragStartX;
      const dy = e.clientY - dragStartY;
      moved = Math.max(moved, Math.hypot(dx, dy));
      pos = p0 - dx / XS[1];
      const now = performance.now();
      const dt = now - lastT;
      if (dt > 0) {
        vel = (e.clientX - lastX) / dt;
        lastX = e.clientX;
        lastT = now;
      }
    };

    const endDrag = (e: PointerEvent) => {
      if (!dragging || !stage) return;
      dragging = false;
      if (stage.hasPointerCapture(e.pointerId)) {
        stage.releasePointerCapture(e.pointerId);
      }
      if (moved < 6 && downCard) {
        const ci = Number(downCard.dataset.i);
        const u = mod(ci - pos + 5, 10) - 5;
        targetRef.current = Math.round(pos + u);
      } else {
        const flick = performance.now() - lastT > 100 ? 0 : vel;
        targetRef.current = Math.round(pos - flick * 3.2);
      }
      downCard = null;
      if (FINE) updateCursorHover(document.elementFromPoint(e.clientX, e.clientY));
    };

    let wheelAcc = 0;
    let lastWheel = 0;
    const onWheel = (e: WheelEvent) => {
      if (!activeRef.current) return;
      const delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
      wheelAcc += delta;
      const now = performance.now();
      if (Math.abs(wheelAcc) >= 60 && now - lastWheel >= 260) {
        targetRef.current += wheelAcc > 0 ? 1 : -1;
        wheelAcc = 0;
        lastWheel = now;
      }
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (!activeRef.current) return;
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if (e.key === "ArrowLeft") targetRef.current -= 1;
      else if (e.key === "ArrowRight") targetRef.current += 1;
    };

    window.addEventListener("pointermove", onPointerMoveWindow, { passive: true });
    window.addEventListener("pointerdown", onPointerDownWindow, { passive: true });
    window.addEventListener("pointerup", onPointerUpWindow, { passive: true });
    document.addEventListener("pointerleave", onPointerLeaveDoc);
    window.addEventListener("wheel", onWheel, { passive: true });
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("resize", resize);
    stage?.addEventListener("pointerdown", onStageDown);
    stage?.addEventListener("pointermove", onStageMove);
    stage?.addEventListener("pointerup", endDrag);
    stage?.addEventListener("pointercancel", endDrag);

    resize();

    let rafId = 0;
    const t0 = performance.now();

    const frame = (now: number) => {
      const t = (now - t0) * 0.001;
      if (RM) intro = 1;
      else if (intro < 1) intro = Math.min(1, intro + 0.012);
      const ie = 1 - Math.pow(1 - intro, 3);

      if (!dragging) {
        pos = RM ? targetRef.current : pos + (targetRef.current - pos) * 0.11;
      }

      sx += (px - sx) * 0.06;
      sy += (py - sy) * 0.06;

      if (roomRef.current) {
        roomRef.current.style.transform = `translate3d(${-sx * 22}px, ${-sy * 14}px, 0) scale(${1.08 - 0.03 * ie})`;
      }

      if (activeRef.current) {
        if (ghostRef.current) {
          ghostRef.current.style.transform = `translate(calc(-50% - ${sx * 40}px), ${-sy * 16}px)`;
          const letters = ghostRef.current.querySelectorAll("span");
          letters.forEach((sp, i) => {
            (sp as HTMLElement).style.transform = `translateY(${(1 - ie) * (60 + 30 * i)}px)`;
          });
        }

        for (let i = 0; i < 10; i++) {
          const el = cardRefs.current[i];
          if (!el) continue;
          const u = mod(i - pos + 5, 10) - 5;
          const a = Math.abs(u);
          const sg = u < 0 ? -1 : 1;

          const x = sg * xAt(a) * ie;
          let s: number;
          let z: number;
          let op: number;
          let ry: number;
          let blur = 0;

          if (a < 1) {
            s = 0.55 + 0.45 * a;
            z = -260 * (1 - a);
            op = a;
            ry = -sg * 16 * a;
          } else {
            s = 1 / (1 + 0.3 * Math.pow(a - 1, 1.15));
            z = -110 * (a - 1);
            ry = -sg * (16 + 9 * Math.min(2, a - 1));
            blur = Math.max(0, a - 1.6) * 2.4;
            op = 1;
          }

          if (a > 3.4) {
            op *= Math.max(0, 1 - (a - 3.4) / 0.8);
          }

          const bob = RM ? 0 : Math.sin(t * 1.1 + i * 1.37) * H * 0.006 * Math.min(1, a);
          const y = bob - (1 - s) * H * 0.04;
          ry += sx * 10;

          const finalOp = op * ie;
          if (finalOp < 0.01) {
            el.style.visibility = "hidden";
          } else {
            el.style.visibility = "visible";
            el.style.opacity = finalOp.toFixed(4);
            el.style.zIndex = a < 1 ? "1" : String(Math.round(100 - 10 * a));
            el.style.filter = blur > 0.05 ? `blur(${blur.toFixed(2)}px)` : "none";
            el.style.transform =
              `translate(${x.toFixed(2)}px, ${y.toFixed(2)}px) ` +
              `perspective(1300px) translateZ(${z.toFixed(2)}px) ` +
              `rotateY(${ry.toFixed(2)}deg) rotateX(${(-sy * 6).toFixed(2)}deg) ` +
              `scale(${(s * (0.6 + 0.4 * ie)).toFixed(4)})`;
          }
        }

        if (!dragging && Math.abs(targetRef.current - pos) < 0.02) {
          const idx = mod(Math.round(targetRef.current), 5);
          if (idx !== shown) tryOn(idx);
        }

        if (FINE && curVisible && curRef.current) {
          cx += (cTx - cx) * 0.22;
          cy += (cTy - cy) * 0.22;
          curRef.current.style.transform = `translate3d(${cx.toFixed(2)}px, ${cy.toFixed(2)}px, 0)`;
        }
      }

      rafId = requestAnimationFrame(frame);
    };

    rafId = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(rafId);
      cancelScan();
      window.removeEventListener("pointermove", onPointerMoveWindow);
      window.removeEventListener("pointerdown", onPointerDownWindow);
      window.removeEventListener("pointerup", onPointerUpWindow);
      document.removeEventListener("pointerleave", onPointerLeaveDoc);
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("resize", resize);
      stage?.removeEventListener("pointerdown", onStageDown);
      stage?.removeEventListener("pointermove", onStageMove);
      stage?.removeEventListener("pointerup", endDrag);
      stage?.removeEventListener("pointercancel", endDrag);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const currentItem = VIRTUAL_FIT_ITEMS[shownIdx];
  const curModel = VIRTUAL_FIT_ITEMS[curModelIdx];
  const nextModel = VIRTUAL_FIT_ITEMS[nextModelIdx];

  const handleTopTabClick = (idx: number, key: string) => {
    setActiveTopTab(idx);
    if (key === "women") {
      onOpenShopTab("women");
    } else if (key === "printing") {
      onOpenShopTab("printing");
    } else if (key === "handcrafts") {
      onOpenShopTab("handcrafts");
    } else if (key === "sale") {
      onOpenShopTab("sale");
    } else if (key === "menu") {
      onOpenMenu();
    }
  };

  return (
    <div
      className={`fixed inset-0 z-10 transition-opacity duration-500 ${
        isActive ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
      }`}
      aria-hidden={!isActive}
    >
      {/* Ghosted FIT word */}
      <div className="vf-ghost" ref={ghostRef} aria-hidden="true">
        <span>F</span>
        <span>I</span>
        <span>T</span>
      </div>

      {/* Top-right compact glass utility pills */}
      <div className="fixed top-[4.2vh] right-4 z-40 flex items-center gap-1 glass rounded-full p-1">
        <button
          type="button"
          onClick={onToggleTheme}
          className="h-9 px-2.5 sm:px-3 rounded-full text-[11px] font-semibold hover:bg-white/30 transition-colors flex items-center gap-1 cursor-pointer"
          title={theme === "dark" ? t("نمای روشن", "Light Mode") : t("نمای تیره", "Dark Mode")}
          aria-label={theme === "dark" ? t("نمای روشن", "Light Mode") : t("نمای تیره", "Dark Mode")}
        >
          {theme === "dark" ? (
            <Sun className="w-3.5 h-3.5 text-amber-300" />
          ) : (
            <Moon className="w-3.5 h-3.5" />
          )}
          <span className="hidden sm:inline">{theme === "dark" ? t("روشن", "Light") : t("تیره", "Dark")}</span>
        </button>
        <button
          type="button"
          onClick={onToggleLanguage}
          className="hidden lg:flex h-9 px-3 rounded-full text-[11px] font-semibold hover:bg-white/30 transition-colors items-center gap-1 cursor-pointer"
          title={t("تغییر زبان", "Switch Language")}
        >
          <Globe className="w-3.5 h-3.5" />
          <span>{isRtl ? "EN" : "FA"}</span>
        </button>
        <button
          type="button"
          onClick={onToggleCurrency}
          className="hidden lg:flex h-9 px-3 rounded-full text-[11px] font-semibold hover:bg-white/30 transition-colors items-center gap-1 cursor-pointer"
          title={t("تغییر ارز", "Switch Currency")}
        >
          <DollarSign className="w-3.5 h-3.5" />
          <span>{currency === "IRT" ? "ریال" : "USD"}</span>
        </button>
        <button
          type="button"
          onClick={onOpenContact}
          className="hidden lg:flex w-9 h-9 rounded-full hover:bg-white/30 transition-colors items-center justify-center cursor-pointer"
          title={t("تماس و موقعیت بوتیک ساغر", "Contact & Map")}
          aria-label={t("تماس و موقعیت بوتیک ساغر", "Contact & Map")}
        >
          <Phone className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Top-left breadcrumb pill showing Virtual Try-On is under All Clothes */}
      <button
        type="button"
        onClick={() => {
          onClearFocusedProduct();
          onOpenShopTab("all");
        }}
        className="fixed top-[4.2vh] left-4 z-40 hidden lg:flex items-center gap-2 glass rounded-full h-[48px] px-4 text-stone-900 hover:bg-white/50 transition-colors cursor-pointer"
        title={t("بازگشت به تمامی محصولات بانوان", "Back to All Women's Products")}
      >
        <ArrowRight className={`w-3.5 h-3.5 ${isRtl ? "" : "rotate-180"}`} />
        <span className="text-[11px] font-bold">{t("تمامی محصولات بانوان", "All Women's Products")}</span>
        <span className="text-stone-500 text-[10px]">/</span>
        <span className="text-[10px] font-medium opacity-80">{t("پرو مجازی", "Try-On")}</span>
      </button>

      {/* Glass Pill Tab Bar */}
      <nav className="vf-tabs glass" ref={tabsRef} dir={isRtl ? "rtl" : "ltr"} aria-label="Categories">
        <div className="vf-pill" ref={pillRef} />
        {topTabs.map((tab, idx) => (
          <button
            key={tab.key}
            type="button"
            className={activeTopTab === idx ? "active" : ""}
            onClick={() => handleTopTabClick(idx, tab.key)}
          >
            {tab.label}
          </button>
        ))}
      </nav>

      {/* Left Glass Tool Rail */}
      <aside className="vf-rail glass" aria-label="Tools">
        <button
          type="button"
          onClick={() => {
            onClearFocusedProduct();
            onOpenShopTab("all");
          }}
          title={t("تمامی محصولات بانوان", "All Women's Products")}
          aria-label={t("تمامی محصولات بانوان", "All Women's Products")}
        >
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M8.5 3 4 5.5 2.2 10l3.6 1.5 1-2.5V20a1 1 0 0 0 1 1h8.4a1 1 0 0 0 1-1V9l1 2.5L21.8 10 20 5.5 15.5 3a3.5 3.5 0 0 1-7 0Z" />
          </svg>
        </button>

        <button
          type="button"
          onClick={onOpenCart}
          title={t("سبد خرید", "Shopping Bag")}
          aria-label={t("سبد خرید", "Shopping Bag")}
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <circle cx="9" cy="20" r="1.5" />
            <circle cx="17" cy="20" r="1.5" />
            <path d="M3 4h2l2.4 10.4a2 2 0 0 0 2 1.6h7.8a2 2 0 0 0 2-1.5L21 7H6" />
          </svg>
          {cartCount > 0 && (
            <span className="absolute -top-0.5 -right-0.5 min-w-[17px] h-[17px] px-1 rounded-full bg-stone-900 text-white text-[9px] font-bold flex items-center justify-center shadow">
              {cartCount}
            </span>
          )}
        </button>

        <button
          type="button"
          onClick={() => onOpenShopTab("sale")}
          title={t("پیشنهادهای شگفت‌انگیز", "Flash Sale")}
          aria-label={t("پیشنهادهای شگفت‌انگیز", "Flash Sale")}
        >
          <Sparkles className="w-[19px] h-[19px]" strokeWidth={1.8} />
        </button>

        <button
          type="button"
          onClick={onOpenMenu}
          title={t("جستجو و بازگشت به فروشگاه", "Search & Storefront")}
          aria-label={t("جستجو و بازگشت به فروشگاه", "Search & Storefront")}
        >
          <Search className="w-[19px] h-[19px]" strokeWidth={1.8} />
        </button>

        <button
          type="button"
          onClick={() => onOpenShopTab("dashboard")}
          title={t("پنل کاربری و مدیریت ساغر", "Dashboard & Admin")}
          aria-label={t("پنل کاربری و مدیریت ساغر", "Dashboard & Admin")}
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <circle cx="12" cy="8.5" r="3.8" />
            <path d="M4.5 20.5a7.5 7.5 0 0 1 15 0" />
          </svg>
          {unreadNotifications > 0 && (
            <span className="absolute -top-0.5 -right-0.5 min-w-[17px] h-[17px] px-1 rounded-full bg-stone-900 text-white text-[9px] font-bold flex items-center justify-center shadow">
              {unreadNotifications}
            </span>
          )}
        </button>
      </aside>

      {/* 3D Garment Arc Stage */}
      <main className="vf-stage" ref={stageRef}>
        <div className="vf-arc">
          {Array.from({ length: 10 }).map((_, i) => {
            const itemIdx = i % 5;
            const item = VIRTUAL_FIT_ITEMS[itemIdx];
            const showFocusedCard =
              focusedProduct && matchVirtualIndex(focusedProduct) === itemIdx;
            return (
              <div
                key={i}
                data-i={i}
                ref={(el) => {
                  cardRefs.current[i] = el;
                }}
                className="vf-card glass"
                onPointerEnter={(e) => {
                  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
                  const sheen = e.currentTarget.querySelector(".vf-sheen") as HTMLElement | null;
                  if (!sheen) return;
                  sheen.classList.remove("go");
                  void sheen.offsetWidth;
                  sheen.classList.add("go");
                }}
              >
                {showFocusedCard && focusedProduct ? (
                  <>
                    <div className="absolute left-[8%] right-[8%] top-[5%] h-[66%] rounded-2xl overflow-hidden shadow-md">
                      <img
                        src={focusedProduct.image}
                        alt={isRtl ? focusedProduct.nameFa : focusedProduct.nameEn}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <div className="vf-name">
                      {isRtl ? focusedProduct.nameFa : focusedProduct.nameEn}
                    </div>
                    <div className="vf-price">{formatProductPrice(focusedProduct)}</div>
                  </>
                ) : (
                  <>
                    <div
                      className="vf-g"
                      style={{ backgroundPosition: `${item.g[0]}% ${item.g[1]}%` }}
                    />
                    <div className="vf-name">{isRtl ? item.nameFa : item.n}</div>
                    <div className="vf-price">{formatVirtualPrice(item)}</div>
                  </>
                )}
                <div className="vf-sheen" />
              </div>
            );
          })}
        </div>
      </main>

      {/* Iranian Female Model in Frosted-Glass Arch & Scan-Line Reveal */}
      <div className="vf-model" aria-label={t("مدل خانم ایرانی در حال پرو لباس", "Iranian female model try-on preview")}>
        <div className="vf-m-layer" ref={mCurRef} style={{ opacity: 1 }}>
          <img
            src={curModel.modelImg}
            alt={isRtl ? curModel.nameFa : curModel.n}
            decoding="async"
            fetchPriority="high"
            style={curModel.modelStyle}
            referrerPolicy="no-referrer"
          />
        </div>
        <div
          className="vf-m-layer"
          ref={mNextRef}
          style={{ clipPath: "inset(0 0 100% 0)", opacity: 0 }}
        >
          <img
            src={nextModel.modelImg}
            alt={isRtl ? nextModel.nameFa : nextModel.n}
            decoding="async"
            style={nextModel.modelStyle}
            referrerPolicy="no-referrer"
          />
        </div>
        <div className="vf-grid" ref={scanGridRef} />
        <div className="vf-scan" ref={scanLineRef} />
      </div>

      {/* Arrow Buttons */}
      <button
        type="button"
        className="vf-arr glass"
        id="vf-prev"
        aria-label={t("لباس قبلی", "Previous garment")}
        onClick={() => {
          targetRef.current -= 1;
        }}
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M15 18l-6-6 6-6" />
        </svg>
      </button>
      <button
        type="button"
        className="vf-arr glass"
        id="vf-next"
        aria-label={t("لباس بعدی", "Next garment")}
        onClick={() => {
          targetRef.current += 1;
        }}
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M9 6l6 6-6 6" />
        </svg>
      </button>

      {/* Bottom Glass Buy Card */}
      <section className="vf-buy glass" aria-label={t("لباس انتخاب‌شده", "Selected garment")}>
        <div className="vf-thumb">
          {isFocusedMode && focusedProduct ? (
            <div ref={bThumbRef} className="w-full h-full">
              <img
                src={focusedProduct.image}
                alt={isRtl ? focusedProduct.nameFa : focusedProduct.nameEn}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
          ) : (
            <div
              className="vf-tg"
              ref={bThumbRef}
              style={{ backgroundPosition: `${currentItem.g[0]}% ${currentItem.g[1]}%` }}
            />
          )}
        </div>

        <div className="vf-info">
          <span className="vf-ln vf-ln-name" ref={bNameRef}>
            <span>
              {isFocusedMode && focusedProduct
                ? isRtl
                  ? focusedProduct.nameFa
                  : focusedProduct.nameEn
                : isRtl
                ? currentItem.nameFa
                : currentItem.n}
            </span>
          </span>
          <span className="vf-ln vf-ln-price" ref={bPriceRef}>
            <span>
              {isFocusedMode && focusedProduct
                ? formatProductPrice(focusedProduct)
                : formatVirtualPrice(currentItem)}
            </span>
          </span>
        </div>

        <div className="vf-sizes">
          <span className="vf-lbl">{t("سایز", "Size")}</span>
          <div className="vf-chips">
            {(isFocusedMode && focusedProduct ? focusedProduct.sizes.slice(0, 4) : SIZES).map((sz) => (
              <button
                key={sz}
                type="button"
                className={selectedSize === sz ? "active" : ""}
                onClick={() => setSelectedSize(sz)}
              >
                {sz}
              </button>
            ))}
          </div>
        </div>

        <div className="vf-colors">
          <span className="vf-ln vf-ln-col" ref={bColLblRef}>
            <span>
              {isFocusedMode && focusedProduct
                ? `${t("رنگ", "Color")} · ${
                    isRtl
                      ? focusedProduct.colors[selectedColorIdx]?.nameFa || focusedProduct.colors[0].nameFa
                      : focusedProduct.colors[selectedColorIdx]?.nameEn || focusedProduct.colors[0].nameEn
                  }`
                : `${t("رنگ", "Color")} · ${currentItem.c[selectedColorIdx]?.[0] || currentItem.c[0][0]}`}
            </span>
          </span>
          <div className="vf-dots">
            {isFocusedMode && focusedProduct
              ? focusedProduct.colors.map((c, ci) => (
                  <button
                    key={c.hex}
                    type="button"
                    aria-label={isRtl ? c.nameFa : c.nameEn}
                    className={selectedColorIdx === ci ? "active" : ""}
                    style={{ background: c.hex }}
                    onClick={() => {
                      setSelectedColorIdx(ci);
                      rollLine(bColLblRef.current, `${t("رنگ", "Color")} · ${isRtl ? c.nameFa : c.nameEn}`, false);
                    }}
                  />
                ))
              : currentItem.c.map(([label, hex], ci) => (
                  <button
                    key={label}
                    type="button"
                    aria-label={label}
                    className={selectedColorIdx === ci ? "active" : ""}
                    style={{ background: hex }}
                    onClick={() => {
                      setSelectedColorIdx(ci);
                      rollLine(bColLblRef.current, `${t("رنگ", "Color")} · ${label}`, false);
                    }}
                  />
                ))}
          </div>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => {
              if (isFocusedMode && focusedProduct) {
                const col = focusedProduct.colors[selectedColorIdx] || focusedProduct.colors[0];
                onAddBoutiqueProduct(focusedProduct, col.hex, selectedSize);
              } else {
                const col = currentItem.c[selectedColorIdx] || currentItem.c[0];
                onAddVirtualItem(currentItem, col[0], col[1], selectedSize);
              }
            }}
            className="h-9 px-3.5 rounded-full bg-white/95 text-stone-900 hover:bg-white text-[11px] font-bold flex items-center gap-1.5 shadow-sm transition-transform active:scale-95 cursor-pointer"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">{t("افزودن به سبد", "Add")}</span>
          </button>
        </div>
      </section>

      {/* 58px Glass Cursor */}
      <div className="vf-cur" ref={curRef} aria-hidden="true">
        <div className="vf-ring" />
        <div className="vf-cdot" />
        <span className="vf-clbl c-try">TRY ON</span>
        <span className="vf-clbl c-drag">DRAG</span>
      </div>
    </div>
  );
}

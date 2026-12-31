import React, { useState, useEffect, useRef } from "react";
import { Search, ShoppingBag, Phone, Menu, X, User, ArrowLeft, ArrowRight, Heart, Globe, DollarSign, Shirt, Sparkles, Gem, Palette, Award, Percent, UserCheck, Printer, Sun, Moon, ChevronDown } from "lucide-react";
import { Product, CartItem, BrandItem } from "../types";
import { PRODUCTS } from "../data/products";

export const FASHION_SUBCATEGORIES = [
  { id: "shoumiz", nameFa: "شومیز", nameEn: "Shoumiz", img: "https://images.unsplash.com/photo-1548624149-f9b1859aa7d0?w=150&auto=format&fit=crop" },
  { id: "blouse", nameFa: "بلوز", nameEn: "Blouse", img: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=150&auto=format&fit=crop" },
  { id: "top", nameFa: "تاپ", nameEn: "Top", img: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=150&auto=format&fit=crop" },
  { id: "crop", nameFa: "کراپ", nameEn: "Crop Top", img: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=150&auto=format&fit=crop" },
  { id: "tshirt", nameFa: "تیشرت", nameEn: "T-Shirt", img: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=150&auto=format&fit=crop" },
  { id: "jacket", nameFa: "کت", nameEn: "Blazer/Coat", img: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=150&auto=format&fit=crop" },
  { id: "jeans", nameFa: "جین", nameEn: "Jeans", img: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=150&auto=format&fit=crop" },
  { id: "sweatshirt", nameFa: "سوئیتشرت", nameEn: "Sweatshirt", img: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?w=150&auto=format&fit=crop" },
  { id: "hoodie", nameFa: "هودی", nameEn: "Hoodie", img: "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=150&auto=format&fit=crop" },
  { id: "knitwear", nameFa: "البسه بافت", nameEn: "Knitwear", img: "https://images.unsplash.com/photo-1614975058789-41316d0e2e9c?w=150&auto=format&fit=crop" },
  { id: "shacket", nameFa: "شگت", nameEn: "Shacket", img: "https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=150&auto=format&fit=crop" },
  { id: "overcoat", nameFa: "پالتو", nameEn: "Overcoat", img: "https://images.unsplash.com/photo-1544022613-e87ca75a784a?w=150&auto=format&fit=crop" },
  { id: "puffer", nameFa: "کاپشن", nameEn: "Winter Jacket", img: "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?w=150&auto=format&fit=crop" },
  { id: "raincoat", nameFa: "بارانی", nameEn: "Raincoat", img: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=150&auto=format&fit=crop" },
  { id: "kaftan", nameFa: "کفتان", nameEn: "Kaftan", img: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=150&auto=format&fit=crop" },
  { id: "beachdress", nameFa: "پیراهن ساحلی", nameEn: "Beach Dress", img: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=150&auto=format&fit=crop" },
  { id: "hoodieset", nameFa: "ست هودی و شلوار", nameEn: "Hoodie Set", img: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=150&auto=format&fit=crop" },
  { id: "suitset", nameFa: "ست کت و شلوار", nameEn: "Suit Set", img: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=150&auto=format&fit=crop" },
  { id: "shawl", nameFa: "شال", nameEn: "Shawl", img: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=150&auto=format&fit=crop" },
  { id: "scarf", nameFa: "روسری", nameEn: "Scarf", img: "https://images.unsplash.com/photo-1601924994987-69e26d50dc26?w=150&auto=format&fit=crop" },
  { id: "hijab", nameFa: "مقنعه", nameEn: "Hijab/Cowl", img: "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=150&auto=format&fit=crop" },
  { id: "pants", nameFa: "شلوار", nameEn: "Pants", img: "https://images.unsplash.com/photo-1506629082925-03473bb646c0?w=150&auto=format&fit=crop" },
  { id: "skirt", nameFa: "دامن", nameEn: "Skirt", img: "https://images.unsplash.com/photo-1582142306909-195724d33ab0?w=150&auto=format&fit=crop" }
];

export const LINGERIE_SUBCATEGORIES = [
  { id: "panties", nameFa: "شورت", nameEn: "Panties", img: "https://images.unsplash.com/photo-1616606103915-dea7be788566?w=150&auto=format&fit=crop" },
  { id: "bra", nameFa: "سوتین", nameEn: "Bra", img: "https://images.unsplash.com/photo-1594223274512-ad4803739b7c?w=150&auto=format&fit=crop" },
  { id: "lingerie-set", nameFa: "ست شورت و سوتین", nameEn: "Lingerie Set", img: "https://images.unsplash.com/photo-1621184455862-c163dfb30e0f?w=150&auto=format&fit=crop" },
  { id: "sleepwear", nameFa: "لباس خواب", nameEn: "Sleepwear", img: "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?w=150&auto=format&fit=crop" },
  { id: "bralette", nameFa: "نیمتنه", nameEn: "Bralette / Crop", img: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=150&auto=format&fit=crop" },
  { id: "loungewear", nameFa: "ست راحتی", nameEn: "Loungewear Set", img: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?w=150&auto=format&fit=crop" }
];

export const ACCESSORY_SUBCATEGORIES = [
  { id: "mini-scarf", nameFa: "مینی اسکارف", nameEn: "Mini Scarf", img: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=150&auto=format&fit=crop" },
  { id: "earmuffs", nameFa: "گوشگیر", nameEn: "Earmuffs", img: "https://images.unsplash.com/photo-1611606103915-dea7be788566?w=150&auto=format&fit=crop" },
  { id: "hat", nameFa: "کلاه", nameEn: "Hat", img: "https://images.unsplash.com/photo-1534215754734-18e55d13ce35?w=150&auto=format&fit=crop" },
  { id: "belt", nameFa: "کمربند", nameEn: "Belt", img: "https://images.unsplash.com/photo-1624222247344-550fb8ecf78d?w=150&auto=format&fit=crop" },
  { id: "glasses", nameFa: "عینک", nameEn: "Glasses", img: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=150&auto=format&fit=crop" },
  { id: "perfume", nameFa: "ادکلن", nameEn: "Perfume", img: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=150&auto=format&fit=crop" },
  { id: "socks", nameFa: "جوراب", nameEn: "Socks", img: "https://images.unsplash.com/photo-1582966772680-860e372bb558?w=150&auto=format&fit=crop" },
  { id: "keychain", nameFa: "جاسوئیچی", nameEn: "Keychain", img: "https://images.unsplash.com/photo-1582139329536-e7284fece509?w=150&auto=format&fit=crop" },
  { id: "bag", nameFa: "کیف", nameEn: "Bag", img: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=150&auto=format&fit=crop" },
  { id: "lighter", nameFa: "فندک", nameEn: "Lighter", img: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?w=150&auto=format&fit=crop" }
];

export const JEWELRY_SUBCATEGORIES = [
  { id: "jewelry-set", nameFa: "ست بدلیجات", nameEn: "Jewelry Set", img: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=150&auto=format&fit=crop" },
  { id: "half-set", nameFa: "نیم ست", nameEn: "Half Set", img: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=150&auto=format&fit=crop" },
  { id: "necklace", nameFa: "گردنبند", nameEn: "Necklace", img: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=150&auto=format&fit=crop" },
  { id: "choker", nameFa: "چوکر", nameEn: "Choker", img: "https://images.unsplash.com/photo-1602751584552-8ba73aad10e1?w=150&auto=format&fit=crop" },
  { id: "bracelet", nameFa: "دستبند", nameEn: "Bracelet", img: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=150&auto=format&fit=crop" },
  { id: "earrings", nameFa: "گوشواره", nameEn: "Earrings", img: "https://images.unsplash.com/photo-1635767798638-3e25273a8236?w=150&auto=format&fit=crop" },
  { id: "ring", nameFa: "انگشتر", nameEn: "Ring", img: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=150&auto=format&fit=crop" },
  { id: "anklet", nameFa: "پا بند", nameEn: "Anklet", img: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=150&auto=format&fit=crop" },
  { id: "watch", nameFa: "ساعت", nameEn: "Watch", img: "https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=150&auto=format&fit=crop" },
  { id: "piercing", nameFa: "پیرسینگ", nameEn: "Piercing", img: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=150&auto=format&fit=crop" }
];

export const HANDCRAFT_SUBCATEGORIES = [
  { id: "painted-apparel", nameFa: "البسه نقاشی با دست", nameEn: "Hand-painted Apparel", img: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=150&auto=format&fit=crop" },
  { id: "embroidered-frames", nameFa: "تابلو های گلدوزی", nameEn: "Embroidered Frames", img: "https://images.unsplash.com/photo-1614975058789-41316d0e2e9c?w=150&auto=format&fit=crop" },
  { id: "cushions", nameFa: "کوسن", nameEn: "Cushions", img: "https://images.unsplash.com/photo-1582142306909-195724d33ab0?w=150&auto=format&fit=crop" },
  { id: "knitted-accessories", nameFa: "اکسسوری دست بافت", nameEn: "Hand-knitted Accessories", img: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=150&auto=format&fit=crop" }
];

export const PRINTING_SUBCATEGORIES = [
  { id: "custom-tshirt", nameFa: "چاپ تیشرت سفارشی", nameEn: "Custom T-Shirt Print", img: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=150&auto=format&fit=crop" },
  { id: "custom-hoodie", nameFa: "چاپ هودی و سویشرت", nameEn: "Hoodie & Sweatshirt Print", img: "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=150&auto=format&fit=crop" },
  { id: "custom-shirt", nameFa: "چاپ شومیز و مانتو", nameEn: "Blouse & Manto Print", img: "https://images.unsplash.com/photo-1548624149-f9b1859aa7d0?w=150&auto=format&fit=crop" },
  { id: "custom-totebag", nameFa: "چاپ کیف پارچه‌ای و توت‌بگ", nameEn: "Tote Bag Print", img: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=150&auto=format&fit=crop" }
];

interface MegamenuProps {
  isRtl: boolean;
  currency: "IRT" | "USD";
  setCurrency: (c: "IRT" | "USD") => void;
  setLanguage: (lang: "fa" | "en") => void;
  cart: CartItem[];
  setCart: React.Dispatch<React.SetStateAction<CartItem[]>>;
  onProductSelect: (p: Product) => void;
  onNavigateToTab: (tab: string) => void;
  onOpenCartModal: () => void;
  onOpenContactModal: () => void;
  onSelectSubcategory?: (subId: string | null) => void;
  onOpenVirtualTryOn?: () => void;
  brandsList: BrandItem[];
  subcategoryBackgrounds?: Record<string, string>;
  theme: "light" | "dark";
  onToggleTheme: () => void;
}

export default function Megamenu({
  isRtl,
  currency,
  setCurrency,
  setLanguage,
  cart,
  onProductSelect,
  onNavigateToTab,
  onOpenCartModal,
  onOpenContactModal,
  onSelectSubcategory,
  onOpenVirtualTryOn,
  brandsList,
  subcategoryBackgrounds,
  theme,
  onToggleTheme,
}: MegamenuProps) {
  const [isSticky, setIsSticky] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<Product[]>([]);
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [activeMegamenu, setActiveMegamenu] = useState<string | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [mobileExpandedSection, setMobileExpandedSection] = useState<string | null>("women");
  const [mobileSearchQuery, setMobileSearchQuery] = useState("");
  const [mobileSearchResults, setMobileSearchResults] = useState<Product[]>([]);
  
  const searchRef = useRef<HTMLDivElement>(null);

  // Monitor Scroll for Sticky Header
  useEffect(() => {
    const handleScroll = () => {
      setIsSticky(window.scrollY > 40);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Mobile AJAX Live Search filter
  useEffect(() => {
    if (mobileSearchQuery.trim() === "") {
      setMobileSearchResults([]);
      return;
    }
    const filtered = PRODUCTS.filter((p) => {
      const q = mobileSearchQuery.toLowerCase();
      return (
        p.nameFa.toLowerCase().includes(q) ||
        p.nameEn.toLowerCase().includes(q) ||
        p.brandFa.toLowerCase().includes(q) ||
        p.brandEn.toLowerCase().includes(q) ||
        p.subCategoryFa.toLowerCase().includes(q) ||
        p.subCategoryEn.toLowerCase().includes(q)
      );
    });
    setMobileSearchResults(filtered);
  }, [mobileSearchQuery]);

  // AJAX Live Search filter
  useEffect(() => {
    if (searchQuery.trim() === "") {
      setSearchResults([]);
      return;
    }
    const filtered = PRODUCTS.filter((p) => {
      const q = searchQuery.toLowerCase();
      return (
        p.nameFa.toLowerCase().includes(q) ||
        p.nameEn.toLowerCase().includes(q) ||
        p.brandFa.toLowerCase().includes(q) ||
        p.brandEn.toLowerCase().includes(q) ||
        p.subCategoryFa.toLowerCase().includes(q) ||
        p.subCategoryEn.toLowerCase().includes(q)
      );
    });
    setSearchResults(filtered);
  }, [searchQuery]);

  // Click Outside Close Search results
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setIsSearchFocused(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const totalCartItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  // Beautiful Farsi translation helpers
  const t = (fa: string, en: string) => (isRtl ? fa : en);

  return (
    <header className="w-full relative z-[100]">
      {/* TOP BAR / NOTIFICATION BAR (Borderless Transparent Deep Maroon Glass + Tomato Red & Neon Yellow) */}
      <div className="rounded-t-[2rem] smoked-topbar border-0 py-2 px-3 sm:px-6 lg:px-8 flex justify-between items-center text-[10px] sm:text-[11px] font-medium tracking-wider">
        <div className="max-w-7xl mx-auto w-full flex flex-wrap justify-center sm:justify-between items-center gap-x-3 gap-y-1.5 text-center sm:text-start">
          <div className="flex items-center justify-center sm:justify-start gap-2 min-w-0">
            <span className="w-2 h-2 rounded-full bg-[#efff00] shrink-0 shadow-[0_0_10px_rgba(239,255,0,0.85)]"></span>
            <span className="font-bold tracking-wide text-[#ff7c63] truncate">
              {t("ارسال رایگان برای خریدهای بالای ۳۰ میلیون ریال", "FREE SHIPPING FOR ORDERS OVER $100")}
            </span>
          </div>

          <div className="flex items-center justify-center gap-2 sm:gap-3 shrink-0">
            {/* Light / Dark Mode Switch */}
            <button
              type="button"
              onClick={onToggleTheme}
              className="flex items-center gap-1.5 px-2.5 py-1 rounded-full border-0 bg-[#efff00]/85 hover:bg-[#efff00] text-[#3f0610] text-[10px] font-extrabold shadow-[inset_0_1px_0_rgba(255,255,255,0.55),0_4px_12px_-4px_rgba(239,255,0,0.5)] transition-all cursor-pointer whitespace-nowrap"
              title={theme === "dark" ? t("تغییر به نمای روشن", "Switch to Light Mode") : t("تغییر به نمای تیره", "Switch to Dark Mode")}
              aria-label={theme === "dark" ? t("تغییر به نمای روشن", "Switch to Light Mode") : t("تغییر به نمای تیره", "Switch to Dark Mode")}
            >
              {theme === "dark" ? (
                <>
                  <Sun className="w-3.5 h-3.5 text-[#3f0610] shrink-0" />
                  <span>{t("روشن", "Light")}</span>
                </>
              ) : (
                <>
                  <Moon className="w-3.5 h-3.5 text-[#3f0610] shrink-0" />
                  <span>{t("تیره", "Dark")}</span>
                </>
              )}
            </button>

            <span className="hidden sm:inline text-[#ff6347]/35">|</span>

            {/* Quick language toggle */}
            <button
              type="button"
              onClick={() => setLanguage(isRtl ? "en" : "fa")}
              className="flex items-center gap-1 text-[#ff7c63] hover:text-[#efff00] transition-colors cursor-pointer font-semibold whitespace-nowrap"
            >
              <Globe className="w-3.5 h-3.5 text-[#efff00] shrink-0" />
              <span>{t("EN / FA", "FA / EN")}</span>
            </button>

            <span className="hidden sm:inline text-[#ff6347]/35">|</span>

            {/* Currency toggle */}
            <button
              type="button"
              onClick={() => setCurrency(currency === "IRT" ? "USD" : "IRT")}
              className="flex items-center gap-1 text-[#ff7c63] hover:text-[#efff00] transition-colors cursor-pointer font-semibold whitespace-nowrap"
            >
              <DollarSign className="w-3.5 h-3.5 text-[#efff00] shrink-0" />
              <span>{currency === "IRT" ? "ریال" : "USD"}</span>
            </button>
          </div>
        </div>
      </div>

      {/* MAIN NAVBAR (Borderless Transparent Deep Maroon Glass + Tomato Red & Neon Yellow) */}
      <div
        className={`w-full smoked-glass border-0 transition-all duration-300 z-[100] ${
          isSticky
            ? "fixed top-0 inset-x-0 py-2 shadow-2xl"
            : "relative py-3"
        }`}
      >
        <div className="max-w-[1380px] mx-auto px-3 sm:px-5 lg:px-6 flex items-center justify-between gap-2 xl:gap-3 relative">

          {/* Logo or Hamburger for Mobile */}
          <div className="flex items-center gap-2 sm:gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(true)}
              className="lg:hidden w-9 h-9 rounded-full border-0 smoked-glass-pill flex items-center justify-center text-[#ff7c63] hover:bg-[#efff00] hover:text-[#3f0610] transition-colors cursor-pointer shrink-0"
              id="mobile-menu-btn"
              aria-label={t("منوی اصلی", "Main Navigation Menu")}
            >
              <Menu className="w-5 h-5 shrink-0" />
            </button>

            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                setActiveMegamenu(null);
                setIsMobileMenuOpen(false);
                onNavigateToTab("home");
                const scroller = document.getElementById("boutique-scroll-shell");
                if (scroller) scroller.scrollTo({ top: 0, behavior: "smooth" });
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
              className="flex flex-col items-center group transition-all duration-300 cursor-pointer"
              title={t("بوتیک لوکس ساغر - خانه", "Boutique Saghar - Home")}
            >
              <div className="flex items-center gap-1 sm:gap-1.5 select-none">
                <span className="text-[10px] xs:text-xs md:text-sm tracking-[0.16em] font-extrabold text-[#fff6ee] uppercase drop-shadow-[0_1px_6px_rgba(63,6,16,0.75)] transition-colors duration-300 group-hover:text-[#ff7c63]">
                  BOUTIQUE
                </span>
                <span className="text-sm xs:text-lg md:text-xl font-black tracking-widest text-[#efff00] uppercase drop-shadow-[0_2px_10px_rgba(63,6,16,0.8)] transition-all duration-300 group-hover:drop-shadow-[0_0_14px_rgba(239,255,0,0.65)]">
                  SAGHAR
                </span>
              </div>
              <div className="w-10 xs:w-12 h-[1.5px] bg-gradient-to-r from-[#ff6347]/70 via-[#efff00] to-[#ff6347]/70 mt-0.5 rounded-full opacity-95 group-hover:w-16 transition-all duration-300 shadow-[0_0_10px_rgba(239,255,0,0.65)]"></div>
              <span className="text-[7px] xs:text-[8px] uppercase tracking-[0.22em] text-[#fff6ee]/90 mt-0.5 block font-bold drop-shadow-[0_1px_4px_rgba(63,6,16,0.85)]">
                {t("بوتیک تخصصی ساغر", "Luxury Atelier")}
              </span>
            </a>
          </div>

          {/* DESKTOP NAV ITEMS & BORDERLESS TRANSPARENT MEGAMENU */}
          <nav className="hidden lg:flex items-center justify-center flex-1 min-w-0" role="navigation" aria-label={t("ناوبری اصلی", "Main Navigation")}>
            <ul className="smoked-glass-pill border-0 flex items-center gap-0.5 xl:gap-1 p-1 xl:p-1.5 rounded-full font-medium max-w-full">
              {/* 1. Fashion & Clothing ("مد و پوشاک") */}
              <li
                className="py-0.5 shrink-0"
                onMouseEnter={() => setActiveMegamenu("women")}
                onMouseLeave={() => setActiveMegamenu(null)}
              >
                <button
                  type="button"
                  onClick={() => {
                    onNavigateToTab("women");
                    setActiveMegamenu(null);
                  }}
                  className={`h-9 px-2.5 2xl:px-3.5 rounded-full border-0 text-[12px] 2xl:text-[13px] whitespace-nowrap transition-all duration-200 cursor-pointer flex items-center gap-1.5 font-semibold ${
                    activeMegamenu === "women"
                      ? "bg-[#efff00]/90 text-[#3f0610] shadow-[inset_0_1px_0_rgba(255,255,255,0.6),0_6px_18px_-6px_rgba(239,255,0,0.55)]"
                      : "text-[#ff7c63] hover:bg-[#efff00]/80 hover:text-[#3f0610]"
                  }`}
                >
                  <span className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 transition-colors ${activeMegamenu === "women" ? "bg-[#3f0610]/15" : "bg-[#efff00]/85"}`}>
                    <Shirt className="w-3 h-3 text-[#3f0610]" />
                  </span>
                  <span>{t("مد و پوشاک", "Fashion")}</span>
                  <ChevronDown className={`w-3 h-3 transition-transform duration-200 shrink-0 ${activeMegamenu === "women" ? "rotate-180 text-[#3f0610]" : "text-[#ff6347]/80"}`} />
                </button>

                {/* Megamenu women panel (Smoked Glass) */}
                {activeMegamenu === "women" && (
                  <div
                    id="megamenu-women"
                    dir={isRtl ? "rtl" : "ltr"}
                    className="absolute top-full left-0 right-0 w-full max-h-[calc(100vh-120px)] overflow-y-auto smoked-glass-panel rounded-3xl p-5 lg:p-6 z-[120]"
                    role="region"
                    aria-label={t("منوی مد و پوشاک بانوان", "Women's Fashion Megamenu")}
                  >
                    {/* Top Row: All Women's Apparel (23 categories + View All = 6x4 balanced grid) */}
                    <div>
                      <div className="pb-2.5 mb-3.5 flex items-center justify-between gap-2">
                        <h4 className="font-bold text-[#ff7c63] text-sm flex items-center gap-2">
                          <span className="w-7 h-7 rounded-lg bg-[#efff00]/90 flex items-center justify-center shrink-0">
                            <Shirt className="w-3.5 h-3.5 text-[#3f0610]" />
                          </span>
                          <span>{t("تمامی محصولات بانوان", "All Women's Products")}</span>
                        </h4>
                        <span className="text-[10px] text-[#3f0610] font-extrabold bg-[#efff00]/90 px-2.5 py-0.5 rounded-full shrink-0">
                          {t("۲۳ دسته‌بندی", "23 Categories")}
                        </span>
                      </div>

                      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2">
                        {FASHION_SUBCATEGORIES.map((cat) => (
                          <a
                            key={cat.id}
                            href={`#category-${cat.id}`}
                            onClick={(e) => {
                              e.preventDefault();
                              if (onSelectSubcategory) {
                                onSelectSubcategory(cat.id);
                              } else {
                                onNavigateToTab("women");
                              }
                              setActiveMegamenu(null);
                            }}
                            title={`${t("خرید", "Buy")} ${t(cat.nameFa, cat.nameEn)}`}
                            className="group/item smoked-glass-item flex items-center gap-2.5 p-1.5 rounded-xl min-w-0"
                          >
                            <div className="w-9 h-9 rounded-lg overflow-hidden shrink-0">
                              <img
                                src={subcategoryBackgrounds?.[cat.id] || cat.img}
                                alt={t(cat.nameFa, cat.nameEn)}
                                className="w-full h-full object-cover group-hover/item:scale-110 transition-transform duration-500"
                                loading="lazy" decoding="async" referrerPolicy="no-referrer"
                              />
                            </div>
                            <div className="min-w-0 flex-1 text-start">
                              <span className="block text-[11px] lg:text-xs font-bold text-[#ff7c63] transition-colors truncate">
                                {isRtl ? cat.nameFa : cat.nameEn}
                              </span>
                              <span className="block text-[9px] text-[#ff6347]/80 tracking-wide truncate">
                                {isRtl ? cat.nameEn : cat.nameFa}
                              </span>
                            </div>
                          </a>
                        ))}

                        {/* 24th balanced tile: View All */}
                        <button
                          type="button"
                          onClick={() => {
                            onNavigateToTab("women");
                            setActiveMegamenu(null);
                          }}
                          className="flex items-center justify-center gap-1.5 p-1.5 rounded-xl border-0 bg-[#efff00]/90 hover:bg-[#efff00] text-[#3f0610] text-[11px] font-extrabold transition-all cursor-pointer min-h-[50px] shadow-md"
                        >
                          <span>{t("مشاهده همه", "View All")}</span>
                          {isRtl ? <ArrowLeft className="w-3.5 h-3.5 shrink-0" /> : <ArrowRight className="w-3.5 h-3.5 shrink-0" />}
                        </button>
                      </div>
                    </div>

                    {/* Bottom Row: 3 Equal-Height Aligned Sub-Sections */}
                    <div className="mt-4 pt-4 grid grid-cols-1 md:grid-cols-3 gap-4 items-stretch">
                      {/* Column 1: Lingerie */}
                      <div className="smoked-glass-section flex flex-col rounded-2xl p-3.5 min-w-0">
                        <div className="pb-2 mb-2.5 flex items-center justify-between gap-2">
                          <h4 className="font-bold text-[#ff7c63] text-xs lg:text-[13px] flex items-center gap-2 truncate">
                            <span className="w-6 h-6 rounded-lg bg-[#efff00]/90 flex items-center justify-center shrink-0">
                              <Heart className="w-3.5 h-3.5 text-[#3f0610]" />
                            </span>
                            <span className="truncate">{t("البسه زیر بانوان", "Women's Undergarments")}</span>
                          </h4>
                          <span className="text-[10px] text-[#3f0610] font-extrabold bg-[#efff00]/90 px-2 py-0.5 rounded-full shrink-0">
                            {t("۶ دسته", "6")}
                          </span>
                        </div>

                        <div className="grid grid-cols-2 gap-1.5">
                          {LINGERIE_SUBCATEGORIES.map((cat) => (
                            <a
                              key={cat.id}
                              href={`#category-${cat.id}`}
                              onClick={(e) => {
                                e.preventDefault();
                                if (onSelectSubcategory) {
                                  onSelectSubcategory(cat.id);
                                } else {
                                  onNavigateToTab("women");
                                }
                                setActiveMegamenu(null);
                              }}
                              title={`${t("خرید", "Buy")} ${t(cat.nameFa, cat.nameEn)}`}
                              className="group/item smoked-glass-item flex items-center gap-2 p-1.5 rounded-xl min-w-0"
                            >
                              <div className="w-8 h-8 rounded-lg overflow-hidden shrink-0">
                                <img
                                  src={subcategoryBackgrounds?.[cat.id] || cat.img}
                                  alt={t(cat.nameFa, cat.nameEn)}
                                  className="w-full h-full object-cover group-hover/item:scale-110 transition-transform duration-500"
                                  loading="lazy" decoding="async" referrerPolicy="no-referrer"
                                />
                              </div>
                              <div className="min-w-0 flex-1 text-start">
                                <span className="block text-[11px] font-bold text-[#ff7c63] transition-colors truncate">
                                  {isRtl ? cat.nameFa : cat.nameEn}
                                </span>
                              </div>
                            </a>
                          ))}
                        </div>

                        <div className="mt-3 relative overflow-hidden rounded-xl flex-1 min-h-[78px] flex items-end p-3">
                          <img
                            src="https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=400&auto=format&fit=crop"
                            alt={t("کالکشن لباس زنانه بوتیک ساغر", "Boutique Saghar Women Collection")}
                            className="absolute inset-0 w-full h-full object-cover opacity-80"
                            loading="lazy" decoding="async" referrerPolicy="no-referrer"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-[#3f0610]/90 via-black/30 to-transparent"></div>
                          <div className="relative z-10 text-[#ff7c63] text-start">
                            <span className="inline-block bg-[#efff00]/90 backdrop-blur-sm text-[#3f0610] text-[9px] font-extrabold px-2 py-0.5 rounded-full mb-1">
                              {t("کالکشن جدید", "NEW COLLECTION")}
                            </span>
                            <h5 className="font-bold text-xs leading-snug">{t("درخشش بی‌حد و مرز ابریشم", "Unlimited Silk Romance")}</h5>
                          </div>
                        </div>
                      </div>

                      {/* Column 2: Accessories */}
                      <div className="smoked-glass-section flex flex-col rounded-2xl p-3.5 min-w-0">
                        <div className="pb-2 mb-2.5 flex items-center justify-between gap-2">
                          <h4 className="font-bold text-[#ff7c63] text-xs lg:text-[13px] flex items-center gap-2 truncate">
                            <span className="w-6 h-6 rounded-lg bg-[#efff00]/90 flex items-center justify-center shrink-0">
                              <Award className="w-3.5 h-3.5 text-[#3f0610]" />
                            </span>
                            <span className="truncate">{t("اکسسوری بانوان", "Women's Accessories")}</span>
                          </h4>
                          <span className="text-[10px] text-[#3f0610] font-extrabold bg-[#efff00]/90 px-2 py-0.5 rounded-full shrink-0">
                            {t("۱۰ دسته", "10")}
                          </span>
                        </div>

                        <div className="grid grid-cols-2 gap-1.5">
                          {ACCESSORY_SUBCATEGORIES.map((cat) => (
                            <a
                              key={cat.id}
                              href={`#category-${cat.id}`}
                              onClick={(e) => {
                                e.preventDefault();
                                if (onSelectSubcategory) {
                                  onSelectSubcategory(cat.id);
                                } else {
                                  onNavigateToTab("women");
                                }
                                setActiveMegamenu(null);
                              }}
                              title={`${t("خرید", "Buy")} ${t(cat.nameFa, cat.nameEn)}`}
                              className="group/item smoked-glass-item flex items-center gap-2 p-1.5 rounded-xl min-w-0"
                            >
                              <div className="w-8 h-8 rounded-lg overflow-hidden shrink-0">
                                <img
                                  src={subcategoryBackgrounds?.[cat.id] || cat.img}
                                  alt={t(cat.nameFa, cat.nameEn)}
                                  className="w-full h-full object-cover group-hover/item:scale-110 transition-transform duration-500"
                                  loading="lazy" decoding="async" referrerPolicy="no-referrer"
                                />
                              </div>
                              <div className="min-w-0 flex-1 text-start">
                                <span className="block text-[11px] font-bold text-[#ff7c63] transition-colors truncate">
                                  {isRtl ? cat.nameFa : cat.nameEn}
                                </span>
                              </div>
                            </a>
                          ))}
                        </div>
                      </div>

                      {/* Column 3: Jewelry */}
                      <div className="smoked-glass-section flex flex-col rounded-2xl p-3.5 min-w-0">
                        <div className="pb-2 mb-2.5 flex items-center justify-between gap-2">
                          <h4 className="font-bold text-[#ff7c63] text-xs lg:text-[13px] flex items-center gap-2 truncate">
                            <span className="w-6 h-6 rounded-lg bg-[#efff00]/90 flex items-center justify-center shrink-0">
                              <Gem className="w-3.5 h-3.5 text-[#3f0610]" />
                            </span>
                            <span className="truncate">{t("بدلیجات بانوان", "Women's Jewelry")}</span>
                          </h4>
                          <span className="text-[10px] text-[#3f0610] font-extrabold bg-[#efff00]/90 px-2 py-0.5 rounded-full shrink-0">
                            {t("۱۰ دسته", "10")}
                          </span>
                        </div>

                        <div className="grid grid-cols-2 gap-1.5">
                          {JEWELRY_SUBCATEGORIES.map((cat) => (
                            <a
                              key={cat.id}
                              href={`#category-${cat.id}`}
                              onClick={(e) => {
                                e.preventDefault();
                                if (onSelectSubcategory) {
                                  onSelectSubcategory(cat.id);
                                } else {
                                  onNavigateToTab("women");
                                }
                                setActiveMegamenu(null);
                              }}
                              title={`${t("خرید", "Buy")} ${t(cat.nameFa, cat.nameEn)}`}
                              className="group/item smoked-glass-item flex items-center gap-2 p-1.5 rounded-xl min-w-0"
                            >
                              <div className="w-8 h-8 rounded-lg overflow-hidden shrink-0">
                                <img
                                  src={subcategoryBackgrounds?.[cat.id] || cat.img}
                                  alt={t(cat.nameFa, cat.nameEn)}
                                  className="w-full h-full object-cover group-hover/item:scale-110 transition-transform duration-500"
                                  loading="lazy" decoding="async" referrerPolicy="no-referrer"
                                />
                              </div>
                              <div className="min-w-0 flex-1 text-start">
                                <span className="block text-[11px] font-bold text-[#ff7c63] transition-colors truncate">
                                  {isRtl ? cat.nameFa : cat.nameEn}
                                </span>
                              </div>
                            </a>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </li>

              {/* 2. Apparel Printing ("چاپ روی لباس") */}
              <li
                className="py-0.5"
                onMouseEnter={() => setActiveMegamenu("printing")}
                onMouseLeave={() => setActiveMegamenu(null)}
              >
                <button
                  type="button"
                  onClick={() => {
                    onNavigateToTab("printing");
                    setActiveMegamenu(null);
                  }}
                  className={`h-9 px-2.5 2xl:px-3.5 rounded-full border-0 text-[12px] 2xl:text-[13px] whitespace-nowrap transition-all duration-200 cursor-pointer flex items-center gap-1.5 font-semibold ${
                    activeMegamenu === "printing"
                      ? "bg-[#efff00]/90 text-[#3f0610] shadow-[inset_0_1px_0_rgba(255,255,255,0.6),0_6px_18px_-6px_rgba(239,255,0,0.55)]"
                      : "text-[#ff7c63] hover:bg-[#efff00]/80 hover:text-[#3f0610]"
                  }`}
                >
                  <span className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 transition-colors ${activeMegamenu === "printing" ? "bg-[#3f0610]/15" : "bg-[#efff00]/85"}`}>
                    <Printer className="w-3 h-3 text-[#3f0610]" />
                  </span>
                  <span>{t("چاپ روی لباس", "Printing")}</span>
                  <ChevronDown className={`w-3 h-3 transition-transform duration-200 shrink-0 ${activeMegamenu === "printing" ? "rotate-180 text-[#3f0610]" : "text-[#ff6347]/80"}`} />
                </button>

                {activeMegamenu === "printing" && (
                  <div
                    id="megamenu-printing"
                    dir={isRtl ? "rtl" : "ltr"}
                    className="absolute top-full left-0 right-0 w-full smoked-glass-panel rounded-3xl p-5 lg:p-6 flex flex-col lg:flex-row gap-5 items-stretch z-[120]"
                    role="region"
                    aria-label={t("منوی چاپ روی لباس", "Apparel Printing Megamenu")}
                  >
                    <div className="flex-1 flex flex-col justify-between min-w-0">
                      <div>
                        <div className="pb-2.5 mb-4 flex items-center justify-between gap-2">
                          <h4 className="font-bold text-[#ff7c63] text-sm flex items-center gap-2">
                            <span className="w-7 h-7 rounded-lg bg-[#efff00]/90 flex items-center justify-center shrink-0">
                              <Printer className="w-3.5 h-3.5 text-[#3f0610]" />
                            </span>
                            <span>{t("خدمات تخصصی چاپ روی لباس", "Custom Apparel Printing Services")}</span>
                          </h4>
                          <span className="text-[10px] text-[#3f0610] font-extrabold bg-[#efff00]/90 px-2.5 py-0.5 rounded-full shrink-0">
                            {t("۴ دسته‌بندی", "4 Categories")}
                          </span>
                        </div>

                        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                          {PRINTING_SUBCATEGORIES.map((cat) => (
                            <a
                              key={cat.id}
                              href={`#category-${cat.id}`}
                              onClick={(e) => {
                                e.preventDefault();
                                if (onSelectSubcategory) {
                                  onSelectSubcategory(cat.id);
                                } else {
                                  onNavigateToTab("printing");
                                }
                                setActiveMegamenu(null);
                              }}
                              title={`${t("سفارش", "Order")} ${t(cat.nameFa, cat.nameEn)}`}
                              className="group/item smoked-glass-item flex flex-col gap-2.5 p-2.5 rounded-2xl min-w-0"
                            >
                              <div className="w-full h-24 rounded-xl overflow-hidden">
                                <img
                                  src={subcategoryBackgrounds?.[cat.id] || cat.img}
                                  alt={t(cat.nameFa, cat.nameEn)}
                                  className="w-full h-full object-cover group-hover/item:scale-105 transition-transform duration-500"
                                  loading="lazy" decoding="async" referrerPolicy="no-referrer"
                                />
                              </div>
                              <div className="text-start px-0.5">
                                <span className="block text-xs font-bold text-[#ff7c63] transition-colors truncate">
                                  {isRtl ? cat.nameFa : cat.nameEn}
                                </span>
                                <span className="block text-[9px] text-[#ff6347]/80 tracking-wide truncate">
                                  {isRtl ? cat.nameEn : cat.nameFa}
                                </span>
                              </div>
                            </a>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="w-full lg:w-[250px] relative overflow-hidden rounded-2xl p-5 flex flex-col justify-end shrink-0 min-h-[160px] lg:min-h-[190px]">
                      <img
                        src="https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=400&auto=format&fit=crop"
                        alt={t("چاپ اختصاصی روی لباس", "Custom Apparel Printing")}
                        className="absolute inset-0 w-full h-full object-cover opacity-85 hover:scale-105 transition-transform duration-700"
                        loading="lazy" decoding="async" referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#3f0610]/90 via-black/30 to-transparent"></div>
                      <div className="relative z-10 text-[#ff7c63] text-start">
                        <span className="inline-block bg-[#efff00]/90 backdrop-blur-sm text-[#3f0610] text-[9px] font-extrabold px-2 py-0.5 rounded-full mb-1.5 tracking-wider">
                          {t("چاپ سفارشی", "CUSTOM PRINT")}
                        </span>
                        <p className="text-[10px] text-[#ff6347]/90">{t("طرح اختصاصی شما", "Your Unique Design")}</p>
                        <h5 className="font-bold text-sm leading-snug mt-0.5">{t("چاپ دیجیتال و سیلک با دوام بالا", "High-Definition Durable Printing")}</h5>
                      </div>
                    </div>
                  </div>
                )}
              </li>

              {/* 3. Handicrafts ("هنر های دستی") */}
              <li
                className="py-0.5"
                onMouseEnter={() => setActiveMegamenu("handcrafts")}
                onMouseLeave={() => setActiveMegamenu(null)}
              >
                <button
                  type="button"
                  onClick={() => {
                    onNavigateToTab("handcrafts");
                    setActiveMegamenu(null);
                  }}
                  className={`h-9 px-2.5 2xl:px-3.5 rounded-full border-0 text-[12px] 2xl:text-[13px] whitespace-nowrap transition-all duration-200 cursor-pointer flex items-center gap-1.5 font-semibold ${
                    activeMegamenu === "handcrafts"
                      ? "bg-[#efff00]/90 text-[#3f0610] shadow-[inset_0_1px_0_rgba(255,255,255,0.6),0_6px_18px_-6px_rgba(239,255,0,0.55)]"
                      : "text-[#ff7c63] hover:bg-[#efff00]/80 hover:text-[#3f0610]"
                  }`}
                >
                  <span className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 transition-colors ${activeMegamenu === "handcrafts" ? "bg-[#3f0610]/15" : "bg-[#efff00]/85"}`}>
                    <Palette className="w-3 h-3 text-[#3f0610]" />
                  </span>
                  <span>{t("هنرهای دستی", "Handcrafts")}</span>
                  <ChevronDown className={`w-3 h-3 transition-transform duration-200 shrink-0 ${activeMegamenu === "handcrafts" ? "rotate-180 text-[#3f0610]" : "text-[#ff6347]/80"}`} />
                </button>

                {activeMegamenu === "handcrafts" && (
                  <div
                    id="megamenu-handcrafts"
                    dir={isRtl ? "rtl" : "ltr"}
                    className="absolute top-full left-0 right-0 w-full smoked-glass-panel rounded-3xl p-5 lg:p-6 flex flex-col lg:flex-row gap-5 items-stretch z-[120]"
                    role="region"
                    aria-label={t("منوی هنرهای دستی", "Handicrafts Megamenu")}
                  >
                    <div className="flex-1 flex flex-col justify-between min-w-0">
                      <div>
                        <div className="pb-2.5 mb-4 flex items-center justify-between gap-2">
                          <h4 className="font-bold text-[#ff7c63] text-sm flex items-center gap-2">
                            <span className="w-7 h-7 rounded-lg bg-[#efff00]/90 flex items-center justify-center shrink-0">
                              <Palette className="w-3.5 h-3.5 text-[#3f0610]" />
                            </span>
                            <span>{t("دسته‌بندی‌های هنرهای دستی", "Handicraft Collections")}</span>
                          </h4>
                          <span className="text-[10px] text-[#3f0610] font-extrabold bg-[#efff00]/90 px-2.5 py-0.5 rounded-full shrink-0">
                            {t("۴ دسته‌بندی", "4 Categories")}
                          </span>
                        </div>

                        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                          {HANDCRAFT_SUBCATEGORIES.map((cat) => (
                            <a
                              key={cat.id}
                              href={`#category-${cat.id}`}
                              onClick={(e) => {
                                e.preventDefault();
                                if (onSelectSubcategory) {
                                  onSelectSubcategory(cat.id);
                                } else {
                                  onNavigateToTab("handcrafts");
                                }
                                setActiveMegamenu(null);
                              }}
                              title={`${t("مشاهده", "View")} ${t(cat.nameFa, cat.nameEn)}`}
                              className="group/item smoked-glass-item flex flex-col gap-2.5 p-2.5 rounded-2xl min-w-0"
                            >
                              <div className="w-full h-24 rounded-xl overflow-hidden">
                                <img
                                  src={subcategoryBackgrounds?.[cat.id] || cat.img}
                                  alt={t(cat.nameFa, cat.nameEn)}
                                  className="w-full h-full object-cover group-hover/item:scale-105 transition-transform duration-500"
                                  loading="lazy" decoding="async" referrerPolicy="no-referrer"
                                />
                              </div>
                              <div className="text-start px-0.5">
                                <span className="block text-xs font-bold text-[#ff7c63] transition-colors truncate">
                                  {isRtl ? cat.nameFa : cat.nameEn}
                                </span>
                                <span className="block text-[9px] text-[#ff6347]/80 tracking-wide truncate">
                                  {isRtl ? cat.nameEn : cat.nameFa}
                                </span>
                              </div>
                            </a>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="w-full lg:w-[250px] relative overflow-hidden rounded-2xl p-5 flex flex-col justify-end shrink-0 min-h-[160px] lg:min-h-[190px]">
                      <img
                        src="https://images.unsplash.com/photo-1614975058789-41316d0e2e9c?w=400&auto=format&fit=crop"
                        alt="Handicrafts Collection"
                        className="absolute inset-0 w-full h-full object-cover opacity-85 hover:scale-105 transition-transform duration-700"
                        loading="lazy" decoding="async" referrerPolicy="no-referrer"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#3f0610]/90 via-black/30 to-transparent"></div>
                      <div className="relative z-10 text-[#ff7c63] text-start">
                        <span className="inline-block bg-[#efff00]/90 backdrop-blur-sm text-[#3f0610] text-[9px] font-extrabold px-2 py-0.5 rounded-full mb-1.5 tracking-wider">
                          {t("هنر اصیل ایرانی", "GENUINE ART")}
                        </span>
                        <p className="text-[10px] text-[#ff6347]/90">{t("دست‌سازه‌های نفیس و تک", "Exquisite Handmade Masterpieces")}</p>
                        <h5 className="font-bold text-sm leading-snug mt-0.5">{t("اصالت نقاشی و دوخت دستی", "Authentic Manual Painted Art")}</h5>
                      </div>
                    </div>
                  </div>
                )}
              </li>

              {/* 4. Sale ("فروش ویژه") */}
              <li
                className="py-0.5"
                onMouseEnter={() => setActiveMegamenu("sale")}
                onMouseLeave={() => setActiveMegamenu(null)}
              >
                <button
                  type="button"
                  onClick={() => {
                    onNavigateToTab("sale");
                    setActiveMegamenu(null);
                  }}
                  className={`h-9 px-2.5 2xl:px-3.5 rounded-full border-0 text-[12px] 2xl:text-[13px] whitespace-nowrap transition-all duration-200 flex items-center gap-1.5 cursor-pointer font-semibold ${
                    activeMegamenu === "sale"
                      ? "bg-[#efff00]/90 text-[#3f0610] shadow-[inset_0_1px_0_rgba(255,255,255,0.6),0_6px_18px_-6px_rgba(239,255,0,0.55)]"
                      : "text-[#ff7c63] hover:bg-[#efff00]/80 hover:text-[#3f0610]"
                  }`}
                >
                  <span className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 transition-colors ${activeMegamenu === "sale" ? "bg-[#3f0610]/15" : "bg-[#efff00]/85"}`}>
                    <Percent className="w-3 h-3 text-[#3f0610]" />
                  </span>
                  <span>{t("فروش ویژه", "Sale")}</span>
                  <ChevronDown className={`w-3 h-3 transition-transform duration-200 shrink-0 ${activeMegamenu === "sale" ? "rotate-180 text-[#3f0610]" : "text-[#ff6347]/80"}`} />
                </button>

                {activeMegamenu === "sale" && (
                  <div
                    id="megamenu-sale"
                    dir={isRtl ? "rtl" : "ltr"}
                    className="absolute top-full left-0 right-0 mx-auto w-full max-w-3xl smoked-glass-panel rounded-3xl p-5 lg:p-6 flex flex-col sm:flex-row gap-6 items-stretch z-[120] text-start"
                    role="region"
                    aria-label={t("منوی فروش ویژه", "Clearance Sale Megamenu")}
                  >
                    <div className="flex-1 flex flex-col justify-between space-y-4">
                      <div>
                        <h4 className="font-bold text-[#ff7c63] pb-2.5 mb-3 text-sm flex items-center gap-2">
                          <span className="w-7 h-7 rounded-lg bg-[#efff00]/90 flex items-center justify-center shrink-0">
                            <Percent className="w-3.5 h-3.5 text-[#3f0610]" />
                          </span>
                          <span>{t("تخفیف‌های استثنایی", "Incredible Clearance Discounts")}</span>
                        </h4>
                        <p className="text-xs text-[#ff7c63]/90 leading-relaxed mb-4">
                          {t(
                            "فرصت محدود برای تصاحب لوکس‌ترین کالاهای منتخب برندهای گوچی و شنل با تخفیف‌های باورنکردنی تا ۵۰٪.",
                            "Exclusive offer. Take home selected Gucci & Chanel luxury masterworks with exceptional discounts up to 50% off."
                          )}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          onNavigateToTab("sale");
                          setActiveMegamenu(null);
                        }}
                        title={t("مشاهده همه محصولات فروش ویژه و تخفیف‌دار", "Explore All Sale & Discounted Items")}
                        className="border-0 bg-[#efff00]/90 hover:bg-[#efff00] text-[#3f0610] shadow-md py-2.5 px-5 rounded-xl text-xs font-extrabold transition-all text-center self-start cursor-pointer w-full sm:w-auto flex items-center justify-center gap-1.5"
                      >
                        <span>{t("مشاهده همه محصولات فروش ویژه", "Explore All Sale Items")}</span>
                        {isRtl ? <ArrowLeft className="w-3.5 h-3.5" /> : <ArrowRight className="w-3.5 h-3.5" />}
                      </button>
                    </div>
                    <div className="w-full sm:w-2/5 h-40 sm:h-auto relative overflow-hidden rounded-2xl">
                      <img
                        src="https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=400&auto=format&fit=crop"
                        alt={t("تخفیف‌های ویژه بوتیک ساغر", "Special Clearance Sales Boutique Saghar")}
                        className="w-full h-full object-cover"
                        loading="lazy" decoding="async" referrerPolicy="no-referrer"
                      />
                    </div>
                  </div>
                )}
              </li>

              {/* 5. Virtual Try-On ("پرو مجازی") — Top-level main menu item after Sale */}
              {onOpenVirtualTryOn && (
                <li className="py-0.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => {
                      setActiveMegamenu(null);
                      onOpenVirtualTryOn();
                    }}
                    className="h-9 px-2.5 2xl:px-3.5 rounded-full border-0 text-[12px] 2xl:text-[13px] whitespace-nowrap font-extrabold text-[#3f0610] bg-[#efff00]/90 hover:bg-[#efff00] shadow-[inset_0_1px_0_rgba(255,255,255,0.6),0_6px_18px_-6px_rgba(239,255,0,0.55)] transition-all duration-200 flex items-center gap-1.5 cursor-pointer"
                    title={t("ورود به صفحه پرو مجازی", "Open Virtual Try-On")}
                  >
                    <Sparkles className="w-3.5 h-3.5 text-[#3f0610] shrink-0" />
                    <span>{t("پرو مجازی", "Virtual Try-On")}</span>
                  </button>
                </li>
              )}

            </ul>
          </nav>

          {/* SEARCH, THEME & ACTION ICONS */}
          <div className="flex items-center gap-2 shrink-0 relative z-10">

            {/* Live Search Bar */}
            <div ref={searchRef} className="relative hidden xl:block w-40 2xl:w-52 shrink-0">
              <div className="relative">
                <input
                  type="text"
                  placeholder={t("جستجوی کالا، برند...", "Search brand, dress...")}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onFocus={() => setIsSearchFocused(true)}
                  className={`w-full smoked-glass-pill border-0 text-xs text-[#ff7c63] placeholder:text-[#ff6347]/70 rounded-full py-2 focus:bg-[#5e0a1a]/55 focus:outline-none focus:ring-0 transition-all font-medium ${
                    isRtl ? "pl-3 pr-9 text-right" : "pl-9 pr-3 text-left"
                  }`}
                  style={{ direction: isRtl ? "rtl" : "ltr" }}
                />
                <Search className={`w-3.5 h-3.5 text-[#efff00] absolute top-1/2 -translate-y-1/2 pointer-events-none ${
                  isRtl ? "right-3" : "left-3"
                }`} />
              </div>

              {/* AJAX Search Results Dropdown (Borderless Transparent Deep Maroon Glass) */}
              {isSearchFocused && searchQuery.trim() !== "" && (
                <div className={`absolute top-full left-0 right-0 smoked-glass-panel border-0 rounded-2xl p-4 mt-2 max-h-[350px] overflow-y-auto z-[130] ${
                  isRtl ? "text-right" : "text-left"
                }`} style={{ direction: isRtl ? "rtl" : "ltr" }}>
                  <h5 className="text-[10px] uppercase font-bold tracking-wider text-[#efff00] mb-2 pb-1.5">
                    {t("نتایج جستجوی زنده", "Live Matching Products")} ({searchResults.length})
                  </h5>
                  {searchResults.length === 0 ? (
                    <p className="text-xs text-[#ff7c63]/80 text-center py-4">
                      {t("هیچ محصولی یافت نشد.", "No luxury product matches.")}
                    </p>
                  ) : (
                    <div className="space-y-2.5">
                      {searchResults.map((product) => (
                        <div
                          key={product.id}
                          onClick={() => {
                            onProductSelect(product);
                            setIsSearchFocused(false);
                            setSearchQuery("");
                          }}
                          className={`smoked-glass-item flex items-center gap-3 p-2 rounded-xl cursor-pointer ${
                            isRtl ? "flex-row-reverse" : ""
                          }`}
                        >
                          <img
                            src={product.image}
                            alt={product.nameFa}
                            className="w-10 h-10 object-cover rounded-lg shrink-0"
                            loading="lazy" decoding="async" referrerPolicy="no-referrer"
                          />
                          <div className="flex-1 min-w-0">
                            <h6 className="text-[11px] font-bold text-[#ff7c63] truncate">
                              {t(product.nameFa, product.nameEn)}
                            </h6>
                            <span className="text-[9px] font-medium text-[#efff00]">
                              {t(product.brandFa, product.brandEn)}
                            </span>
                          </div>
                          <div className={isRtl ? "text-left" : "text-right"}>
                            <span className="text-[11px] font-bold text-[#ff7c63] block whitespace-nowrap">
                              {currency === "IRT"
                                ? `${(product.priceIrt * 10).toLocaleString("fa-IR")} ریال`
                                : `$${product.priceUsd}`}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Header Action Icons Group (Borderless Transparent Glass Pill + Tomato Red & Neon Yellow) */}
            <div className="smoked-glass-pill border-0 flex items-center gap-0.5 sm:gap-1 p-1 rounded-full shrink-0">
              {/* Contact Button */}
              <button
                type="button"
                onClick={onOpenContactModal}
                className="w-9 h-9 flex items-center justify-center rounded-full border-0 text-[#ff7c63] hover:bg-[#efff00]/90 hover:text-[#3f0610] transition-all duration-200 cursor-pointer shrink-0"
                title={t("تماس با ما", "Contact Us")}
                aria-label={t("تماس با ما", "Contact Us")}
                id="top-left-contact-btn"
              >
                <Phone className="w-4 h-4 shrink-0" />
              </button>

              {/* Cart Button */}
              <button
                type="button"
                onClick={onOpenCartModal}
                className="relative w-9 h-9 flex items-center justify-center rounded-full border-0 text-[#ff7c63] hover:bg-[#efff00]/90 hover:text-[#3f0610] transition-all duration-200 cursor-pointer shrink-0"
                title={t("سبد خرید", "Shopping Bag")}
                aria-label={t("سبد خرید", "Shopping Bag")}
                id="top-left-cart-btn"
              >
                <ShoppingBag className="w-4 h-4 shrink-0" />
                {totalCartItems > 0 && (
                  <span className="absolute top-0 right-0 bg-[#efff00] text-[#3f0610] text-[9px] min-w-[16px] h-4 px-1 rounded-full flex items-center justify-center font-black shadow-md leading-none">
                    {totalCartItems}
                  </span>
                )}
              </button>

              {/* Profile Button */}
              <button
                type="button"
                onClick={() => onNavigateToTab("dashboard")}
                className="w-9 h-9 flex items-center justify-center rounded-full border-0 text-[#ff7c63] hover:bg-[#efff00]/90 hover:text-[#3f0610] transition-all duration-200 cursor-pointer shrink-0"
                title={t("حساب کاربری", "My Dashboard")}
                aria-label={t("حساب کاربری", "My Dashboard")}
                id="top-left-profile-btn"
              >
                <User className="w-4 h-4 shrink-0" />
              </button>
            </div>

          </div>
        </div>
      </div>

      {/* MOBILE HAMBURGER SLIDE OUT MENU WITH ADVANCED MULTI-LEVEL CATEGORIES, ATTRIBUTES, AND SEO ELEMENTS */}
      {isMobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-black/45 backdrop-blur-sm z-[140] flex justify-end animate-fade-in"
          role="dialog"
          aria-modal="true"
          aria-label={t("منوی ناوبری موبایل", "Mobile Navigation Menu")}
        >
          <div className="w-[86%] sm:w-[70%] md:w-[50%] max-w-md glass-surface h-full flex flex-col shadow-2xl relative animate-slide-left overflow-y-auto text-right">
            {/* Header of Burger with Image and Fade Effect */}
            <div className="relative h-44 flex flex-col justify-end p-5 text-white overflow-hidden shrink-0">
              <img
                src="https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=500&auto=format&fit=crop"
                alt={t("لوگو و کاور موبایل بوتیک ساغر", "Boutique Saghar Mobile Cover Logo")}
                className="absolute inset-0 w-full h-full object-cover"
                loading="lazy" decoding="async" referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#3f0610]/92 via-[#5e0a1a]/55 to-transparent"></div>
              
              {/* Close Button top-left absolute */}
              <button
                onClick={() => setIsMobileMenuOpen(false)}
                className="absolute top-4 left-4 p-2 border-0 bg-[#efff00]/90 hover:bg-[#efff00] text-[#3f0610] rounded-full transition-all cursor-pointer z-10"
                aria-label={t("بستن منو", "Close Menu")}
                title={t("بستن منو", "Close Menu")}
              >
                <X className="w-5 h-5" />
              </button>

              <div className="relative z-10 text-right">
                <span className="inline-block bg-[#efff00]/90 px-2 py-0.5 rounded-full text-[10px] uppercase font-extrabold text-[#3f0610] tracking-wider">
                  {t("بوتیک لوکس زنانه", "Luxury Elite Women Boutique")}
                </span>
                <h3 className="font-serif text-xl font-bold mt-1.5 tracking-wider uppercase drop-shadow-[0_2px_10px_rgba(63,6,16,0.85)]">
                  <span className="text-[#fff6ee]">BOUTIQUE</span>
                  <span className="text-[#efff00]">SAGHAR</span>
                </h3>
              </div>
            </div>

            {/* Mobile / Tablet Live Search Bar */}
            <div className="p-4 border-b border-gray-100 bg-gray-50/50">
              <div className="relative">
                <input
                  type="text"
                  placeholder={t("جستجوی سریع کالا، برند و...", "Quick search brand, item...")}
                  value={mobileSearchQuery}
                  onChange={(e) => setMobileSearchQuery(e.target.value)}
                  className={`w-full bg-white border border-gray-200 text-xs text-gray-800 rounded-full py-2.5 px-4 focus:outline-none focus:ring-1 focus:ring-rose-400 focus:border-rose-400 transition-all font-medium ${
                    isRtl ? "pl-3 pr-10 text-right" : "pl-10 pr-3 text-left"
                  }`}
                  style={{ direction: isRtl ? "rtl" : "ltr" }}
                />
                <Search className={`w-4 h-4 text-gray-400 absolute top-1/2 -translate-y-1/2 pointer-events-none ${
                  isRtl ? "right-3.5" : "left-3.5"
                }`} />
              </div>

              {/* Mobile AJAX Search Results Dropdown */}
              {mobileSearchQuery.trim() !== "" && (
                <div className="mt-2 bg-white rounded-2xl border border-rose-100 p-3 max-h-[220px] overflow-y-auto shadow-lg text-right" style={{ direction: isRtl ? "rtl" : "ltr" }}>
                  <div className="text-[9px] uppercase font-bold tracking-wider text-rose-500 mb-2 pb-1 border-b border-rose-50 flex justify-between">
                    <span>{t("نتایج جستجوی زنده", "Live Search Results")} ({mobileSearchResults.length})</span>
                    <button onClick={() => setMobileSearchQuery("")} className="text-[8px] text-gray-400 hover:text-rose-600 font-sans">✕</button>
                  </div>
                  {mobileSearchResults.length === 0 ? (
                    <p className="text-[11px] text-gray-500 text-center py-3">
                      {t("هیچ کالایی پیدا نشد.", "No luxury product matches.")}
                    </p>
                  ) : (
                    <div className="space-y-2">
                      {mobileSearchResults.map((product) => (
                        <div
                          key={product.id}
                          onClick={() => {
                            onProductSelect(product);
                            setMobileSearchQuery("");
                            setIsMobileMenuOpen(false);
                          }}
                          className={`flex items-center gap-3.5 p-1 rounded-xl hover:bg-rose-50/50 transition-all cursor-pointer ${
                            isRtl ? "flex-row-reverse" : ""
                          }`}
                        >
                          <img
                            src={product.image}
                            alt={product.nameFa}
                            className="w-8 h-8 object-cover rounded-lg"
                            loading="lazy" decoding="async" referrerPolicy="no-referrer"
                          />
                          <div className="flex-1 min-w-0">
                            <h6 className="text-[10px] font-bold text-gray-900 truncate">
                              {t(product.nameFa, product.nameEn)}
                            </h6>
                            <span className="text-[8px] font-sans font-medium text-rose-500 block">
                              {t(product.brandFa, product.brandEn)}
                            </span>
                          </div>
                          <div className={isRtl ? "text-left" : "text-right"}>
                            <span className="text-[10px] font-sans font-bold text-gray-800">
                              {currency === "IRT"
                                ? `${(product.priceIrt * 10).toLocaleString("fa-IR")} ریال`
                                : `$${product.priceUsd}`}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Semantic Navigation Menu - One-to-One with Desktop */}
            <nav className="flex-1 p-5 space-y-4" role="navigation" aria-label={t("منوی ناوبری موبایل", "Mobile Navigation Menu")}>
              <ul className="space-y-3.5">
                
                {/* 1. Mado Pushak Banovan Accordion */}
                <li className="border border-gray-100 rounded-2xl overflow-hidden bg-gray-50/50">
                  <button
                    onClick={() => setMobileExpandedSection(mobileExpandedSection === "women" ? null : "women")}
                    className="w-full flex justify-between items-center p-4 font-bold text-xs text-gray-800 hover:bg-rose-50/30 transition-colors cursor-pointer min-h-[44px]"
                    aria-expanded={mobileExpandedSection === "women"}
                    title={t("مد و پوشاک بانوان", "Women's Fashion")}
                  >
                    <span className="flex items-center gap-2">
                      <Shirt className="w-4 h-4 text-rose-500 shrink-0" />
                      {t("مد و پوشاک بانوان", "Women's Fashion & Clothing")}
                    </span>
                    <span className="text-xs text-gray-400 font-sans">{mobileExpandedSection === "women" ? "▼" : "▲"}</span>
                  </button>

                  {mobileExpandedSection === "women" && (
                    <div className="p-4 bg-white border-t border-gray-50 space-y-4 animate-fade-in">
                      {/* Visual Grid of Categories */}
                      <div className="grid grid-cols-2 xs:grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-2.5 max-h-[250px] overflow-y-auto pr-1">
                        {FASHION_SUBCATEGORIES.map((cat) => (
                          <a
                            key={cat.id}
                            href={`#category-${cat.id}`}
                            onClick={(e) => {
                              e.preventDefault();
                              if (onSelectSubcategory) {
                                onSelectSubcategory(cat.id);
                              } else {
                                onNavigateToTab("women");
                              }
                              setIsMobileMenuOpen(false);
                            }}
                            title={`${t("خرید", "Buy")} ${t(cat.nameFa, cat.nameEn)}`}
                            className="flex items-center gap-2 p-2 rounded-xl bg-gray-50/60 border border-gray-100 hover:bg-rose-50/30 hover:border-rose-100 transition-all duration-300 active:scale-95 text-right"
                          >
                            <div className="w-8 h-8 rounded-md overflow-hidden shrink-0 border border-rose-100/40 bg-white">
                              <img
                                src={cat.img}
                                alt={t(cat.nameFa, cat.nameEn)}
                                className="w-full h-full object-cover"
                                loading="lazy" decoding="async" referrerPolicy="no-referrer"
                              />
                            </div>
                            <div className="min-w-0 flex-1">
                              <span className="block text-[9px] font-bold text-[#4A4A4A] truncate">
                                {cat.nameFa}
                              </span>
                              <span className="block text-[7px] text-gray-400 font-sans truncate leading-none">
                                {cat.nameEn}
                              </span>
                            </div>
                          </a>
                        ))}
                      </div>

                      {/* Filters */}
                      <div className="border-t border-gray-50 pt-3 space-y-3">
                        {/* Sizes */}
                        <div>
                          <span className="text-[9px] text-gray-400 block mb-1">{t("سایزبندی (Size):", "Sizes:")}</span>
                          <div className="flex gap-1.5 flex-wrap">
                            {["XS", "S", "M", "L", "XL"].map((sz) => (
                              <span key={sz} className="text-[10px] px-2 py-0.5 bg-gray-100 rounded-md font-sans text-gray-600 font-bold">
                                {sz}
                              </span>
                            ))}
                          </div>
                        </div>
                        {/* Colors */}
                        <div>
                          <span className="text-[9px] text-gray-400 block mb-1">{t("رنگ بندی (Colors):", "Colors:")}</span>
                          <div className="flex gap-1.5">
                            {["#FFF0F2", "#E8C5C8", "#F3E8FA", "#FEEBE0"].map((colorHex) => (
                              <span
                                key={colorHex}
                                className="w-5 h-5 rounded-full border border-gray-200 block shadow-inner"
                                style={{ backgroundColor: colorHex }}
                              />
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </li>

                {/* 1.5. Lingerie Accordion (البسه زیر بانوان) */}
                <li className="border border-gray-100 rounded-2xl overflow-hidden bg-gray-50/50">
                  <button
                    onClick={() => setMobileExpandedSection(mobileExpandedSection === "lingerie" ? null : "lingerie")}
                    className="w-full flex justify-between items-center p-4 font-bold text-xs text-gray-800 hover:bg-rose-50/30 transition-colors cursor-pointer min-h-[44px]"
                    aria-expanded={mobileExpandedSection === "lingerie"}
                    title={t("البسه زیر بانوان", "Undergarments")}
                  >
                    <span className="flex items-center gap-2">
                      <Heart className="w-4 h-4 text-rose-500 shrink-0" />
                      {t("البسه زیر بانوان", "Women's Undergarments")}
                    </span>
                    <span className="text-xs text-gray-400 font-sans">{mobileExpandedSection === "lingerie" ? "▼" : "▲"}</span>
                  </button>

                  {mobileExpandedSection === "lingerie" && (
                    <div className="p-4 bg-white border-t border-gray-50 space-y-4 animate-fade-in">
                      {/* Visual Grid of Lingerie Categories */}
                      <div className="grid grid-cols-2 xs:grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-2.5 max-h-[250px] overflow-y-auto pr-1">
                        {LINGERIE_SUBCATEGORIES.map((cat) => (
                          <a
                            key={cat.id}
                            href={`#category-${cat.id}`}
                            onClick={(e) => {
                              e.preventDefault();
                              if (onSelectSubcategory) {
                                onSelectSubcategory(cat.id);
                              } else {
                                onNavigateToTab("women");
                              }
                              setIsMobileMenuOpen(false);
                            }}
                            title={`${t("خرید", "Buy")} ${t(cat.nameFa, cat.nameEn)}`}
                            className="flex items-center gap-2 p-2 rounded-xl bg-gray-50/60 border border-gray-100 hover:bg-rose-50/30 hover:border-rose-100 transition-all duration-300 active:scale-95 text-right"
                          >
                            <div className="w-8 h-8 rounded-md overflow-hidden shrink-0 border border-rose-100/40 bg-white">
                              <img
                                src={subcategoryBackgrounds?.[cat.id] || cat.img}
                                alt={t(cat.nameFa, cat.nameEn)}
                                className="w-full h-full object-cover"
                                loading="lazy" decoding="async" referrerPolicy="no-referrer"
                              />
                            </div>
                            <div className="min-w-0 flex-1">
                              <span className="block text-[9px] font-bold text-[#4A4A4A] truncate">
                                {cat.nameFa}
                              </span>
                              <span className="block text-[7px] text-gray-400 font-sans truncate leading-none">
                                {cat.nameEn}
                              </span>
                            </div>
                          </a>
                        ))}
                      </div>
                    </div>
                  )}
                </li>

                {/* 1.6. Accessories Accordion (اکسسوری بانوان) */}
                <li className="border border-gray-100 rounded-2xl overflow-hidden bg-gray-50/50">
                  <button
                    onClick={() => setMobileExpandedSection(mobileExpandedSection === "accessories" ? null : "accessories")}
                    className="w-full flex justify-between items-center p-4 font-bold text-xs text-gray-800 hover:bg-rose-50/30 transition-colors cursor-pointer min-h-[44px]"
                    aria-expanded={mobileExpandedSection === "accessories"}
                    title={t("اکسسوری بانوان", "Accessories")}
                  >
                    <span className="flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-rose-500 shrink-0" />
                      {t("اکسسوری بانوان", "Women's Accessories")}
                    </span>
                    <span className="text-xs text-gray-400 font-sans">{mobileExpandedSection === "accessories" ? "▼" : "▲"}</span>
                  </button>

                  {mobileExpandedSection === "accessories" && (
                    <div className="p-4 bg-white border-t border-gray-50 space-y-4 animate-fade-in">
                      <div className="grid grid-cols-2 xs:grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-2.5 max-h-[250px] overflow-y-auto pr-1">
                        {ACCESSORY_SUBCATEGORIES.map((cat) => (
                          <a
                            key={cat.id}
                            href={`#category-${cat.id}`}
                            onClick={(e) => {
                              e.preventDefault();
                              if (onSelectSubcategory) {
                                onSelectSubcategory(cat.id);
                              } else {
                                onNavigateToTab("women");
                              }
                              setIsMobileMenuOpen(false);
                            }}
                            title={`${t("خرید", "Buy")} ${t(cat.nameFa, cat.nameEn)}`}
                            className="flex items-center gap-2 p-2 rounded-xl bg-gray-50/60 border border-gray-100 hover:bg-rose-50/30 hover:border-rose-100 transition-all duration-300 active:scale-95 text-right"
                          >
                            <div className="w-8 h-8 rounded-md overflow-hidden shrink-0 border border-rose-100/40 bg-white">
                              <img
                                src={subcategoryBackgrounds?.[cat.id] || cat.img}
                                alt={t(cat.nameFa, cat.nameEn)}
                                className="w-full h-full object-cover"
                                loading="lazy" decoding="async" referrerPolicy="no-referrer"
                              />
                            </div>
                            <div className="min-w-0 flex-1">
                              <span className="block text-[9px] font-bold text-[#4A4A4A] truncate">
                                {cat.nameFa}
                              </span>
                              <span className="block text-[7px] text-gray-400 font-sans truncate leading-none">
                                {cat.nameEn}
                              </span>
                            </div>
                          </a>
                        ))}
                      </div>
                    </div>
                  )}
                </li>

                {/* 1.7. Jewelry Accordion (بدلیجات بانوان) */}
                <li className="border border-gray-100 rounded-2xl overflow-hidden bg-gray-50/50">
                  <button
                    onClick={() => setMobileExpandedSection(mobileExpandedSection === "jewelry" ? null : "jewelry")}
                    className="w-full flex justify-between items-center p-4 font-bold text-xs text-gray-800 hover:bg-rose-50/30 transition-colors cursor-pointer min-h-[44px]"
                    aria-expanded={mobileExpandedSection === "jewelry"}
                    title={t("بدلیجات بانوان", "Jewelry")}
                  >
                    <span className="flex items-center gap-2">
                      <Gem className="w-4 h-4 text-rose-500 shrink-0" />
                      {t("بدلیجات بانوان", "Women's Jewelry")}
                    </span>
                    <span className="text-xs text-gray-400 font-sans">{mobileExpandedSection === "jewelry" ? "▼" : "▲"}</span>
                  </button>

                  {mobileExpandedSection === "jewelry" && (
                    <div className="p-4 bg-white border-t border-gray-50 space-y-4 animate-fade-in">
                      <div className="grid grid-cols-2 xs:grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-2.5 max-h-[250px] overflow-y-auto pr-1">
                        {JEWELRY_SUBCATEGORIES.map((cat) => (
                          <a
                            key={cat.id}
                            href={`#category-${cat.id}`}
                            onClick={(e) => {
                              e.preventDefault();
                              if (onSelectSubcategory) {
                                onSelectSubcategory(cat.id);
                              } else {
                                onNavigateToTab("women");
                              }
                              setIsMobileMenuOpen(false);
                            }}
                            title={`${t("خرید", "Buy")} ${t(cat.nameFa, cat.nameEn)}`}
                            className="flex items-center gap-2 p-2 rounded-xl bg-gray-50/60 border border-gray-100 hover:bg-rose-50/30 hover:border-rose-100 transition-all duration-300 active:scale-95 text-right"
                          >
                            <div className="w-8 h-8 rounded-md overflow-hidden shrink-0 border border-rose-100/40 bg-white">
                              <img
                                src={subcategoryBackgrounds?.[cat.id] || cat.img}
                                alt={t(cat.nameFa, cat.nameEn)}
                                className="w-full h-full object-cover"
                                loading="lazy" decoding="async" referrerPolicy="no-referrer"
                              />
                            </div>
                            <div className="min-w-0 flex-1">
                              <span className="block text-[9px] font-bold text-[#4A4A4A] truncate">
                                {cat.nameFa}
                              </span>
                              <span className="block text-[7px] text-gray-400 font-sans truncate leading-none">
                                {cat.nameEn}
                              </span>
                            </div>
                          </a>
                        ))}
                      </div>
                    </div>
                  )}
                </li>

                {/* 1.75. Apparel Printing Accordion (چاپ روی لباس) */}
                <li className="border border-gray-100 rounded-2xl overflow-hidden bg-gray-50/50">
                  <button
                    onClick={() => setMobileExpandedSection(mobileExpandedSection === "printing" ? null : "printing")}
                    className="w-full flex justify-between items-center p-4 font-bold text-xs text-gray-800 hover:bg-rose-50/30 transition-colors cursor-pointer min-h-[44px]"
                    aria-expanded={mobileExpandedSection === "printing"}
                    title={t("چاپ روی لباس", "Apparel Printing")}
                  >
                    <span className="flex items-center gap-2">
                      <Printer className="w-4 h-4 text-rose-500 shrink-0" />
                      {t("چاپ روی لباس", "Apparel Printing")}
                    </span>
                    <span className="text-xs text-gray-400 font-sans">{mobileExpandedSection === "printing" ? "▼" : "▲"}</span>
                  </button>

                  {mobileExpandedSection === "printing" && (
                    <div className="p-4 bg-white border-t border-gray-50 space-y-4 animate-fade-in">
                      <div className="grid grid-cols-2 xs:grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-2.5 max-h-[250px] overflow-y-auto pr-1">
                        {PRINTING_SUBCATEGORIES.map((cat) => (
                          <a
                            key={cat.id}
                            href={`#category-${cat.id}`}
                            onClick={(e) => {
                              e.preventDefault();
                              if (onSelectSubcategory) {
                                onSelectSubcategory(cat.id);
                              } else {
                                onNavigateToTab("printing");
                              }
                              setIsMobileMenuOpen(false);
                            }}
                            title={`${t("سفارش", "Order")} ${t(cat.nameFa, cat.nameEn)}`}
                            className="flex items-center gap-2 p-2 rounded-xl bg-gray-50/60 border border-gray-100 hover:bg-rose-50/30 hover:border-rose-100 transition-all duration-300 active:scale-95 text-right"
                          >
                            <div className="w-8 h-8 rounded-md overflow-hidden shrink-0 border border-rose-100/40 bg-white">
                              <img
                                src={subcategoryBackgrounds?.[cat.id] || cat.img}
                                alt={t(cat.nameFa, cat.nameEn)}
                                className="w-full h-full object-cover"
                                loading="lazy" decoding="async" referrerPolicy="no-referrer"
                              />
                            </div>
                            <div className="min-w-0 flex-1">
                              <span className="block text-[9px] font-bold text-[#4A4A4A] truncate">
                                {cat.nameFa}
                              </span>
                              <span className="block text-[7px] text-gray-400 font-sans truncate leading-none">
                                {cat.nameEn}
                              </span>
                            </div>
                          </a>
                        ))}
                      </div>
                    </div>
                  )}
                </li>

                {/* 1.8. Handicrafts Accordion (هنر های دستی) */}
                <li className="border border-gray-100 rounded-2xl overflow-hidden bg-gray-50/50">
                  <button
                    onClick={() => setMobileExpandedSection(mobileExpandedSection === "handcrafts" ? null : "handcrafts")}
                    className="w-full flex justify-between items-center p-4 font-bold text-xs text-gray-800 hover:bg-rose-50/30 transition-colors cursor-pointer min-h-[44px]"
                    aria-expanded={mobileExpandedSection === "handcrafts"}
                    title={t("هنر های دستی", "Handicrafts")}
                  >
                    <span className="flex items-center gap-2">
                      <Palette className="w-4 h-4 text-rose-500 shrink-0" />
                      {t("هنر های دستی", "Handicrafts")}
                    </span>
                    <span className="text-xs text-gray-400 font-sans">{mobileExpandedSection === "handcrafts" ? "▼" : "▲"}</span>
                  </button>

                  {mobileExpandedSection === "handcrafts" && (
                    <div className="p-4 bg-white border-t border-gray-50 space-y-4 animate-fade-in">
                      <div className="grid grid-cols-2 xs:grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-2.5 max-h-[250px] overflow-y-auto pr-1">
                        {HANDCRAFT_SUBCATEGORIES.map((cat) => (
                          <a
                            key={cat.id}
                            href={`#category-${cat.id}`}
                            onClick={(e) => {
                              e.preventDefault();
                              if (onSelectSubcategory) {
                                onSelectSubcategory(cat.id);
                              } else {
                                onNavigateToTab("handcrafts");
                              }
                              setIsMobileMenuOpen(false);
                            }}
                            title={`${t("خرید", "Buy")} ${t(cat.nameFa, cat.nameEn)}`}
                            className="flex items-center gap-2 p-2 rounded-xl bg-gray-50/60 border border-gray-100 hover:bg-rose-50/30 hover:border-rose-100 transition-all duration-300 active:scale-95 text-right"
                          >
                            <div className="w-8 h-8 rounded-md overflow-hidden shrink-0 border border-rose-100/40 bg-white">
                              <img
                                src={subcategoryBackgrounds?.[cat.id] || cat.img}
                                alt={t(cat.nameFa, cat.nameEn)}
                                className="w-full h-full object-cover"
                                loading="lazy" decoding="async" referrerPolicy="no-referrer"
                              />
                            </div>
                            <div className="min-w-0 flex-1">
                              <span className="block text-[9px] font-bold text-[#4A4A4A] truncate">
                                {cat.nameFa}
                              </span>
                              <span className="block text-[7px] text-gray-400 font-sans truncate leading-none">
                                {cat.nameEn}
                              </span>
                            </div>
                          </a>
                        ))}
                      </div>
                    </div>
                  )}
                </li>

                {/* 3. Sale Accordion */}
                <li className="border border-gray-100 rounded-2xl overflow-hidden bg-gray-50/50">
                  <button
                    onClick={() => setMobileExpandedSection(mobileExpandedSection === "sale" ? null : "sale")}
                    className="w-full flex justify-between items-center p-4 font-bold text-xs text-rose-600 hover:bg-rose-50/30 transition-colors cursor-pointer min-h-[44px]"
                    aria-expanded={mobileExpandedSection === "sale"}
                    title={t("فروش ویژه", "Clearance Sale")}
                  >
                    <span className="flex items-center gap-2">
                      <Percent className="w-4 h-4 text-rose-500 shrink-0 animate-bounce" />
                      {t("فروش ویژه", "Sale")}
                    </span>
                    <span className="text-xs text-gray-400 font-sans">{mobileExpandedSection === "sale" ? "▼" : "▲"}</span>
                  </button>

                  {mobileExpandedSection === "sale" && (
                    <div className="p-4 bg-white border-t border-gray-50 animate-fade-in space-y-3 text-xs text-right">
                      <h4 className="font-bold text-rose-700">{t("تخفیف‌های استثنایی", "Clearance Sales")}</h4>
                      <p className="text-[11px] text-gray-600 leading-relaxed">
                        {t("فرصت محدود برای تصاحب لوکس‌ترین کالاها با تخفیف‌های باورنکردنی تا ۵۰٪.", "Incredible seasonal clearance up to 50% off.")}
                      </p>
                      <button
                        onClick={() => {
                          onNavigateToTab("sale");
                          setIsMobileMenuOpen(false);
                        }}
                        title={t("مشاهده همه محصولات فروش ویژه و تخفیف‌دار", "Explore All Sale & Discounted Items")}
                        className="w-full bg-rose-500 hover:bg-rose-600 text-white py-2 rounded-xl text-[10px] font-bold transition-all text-center block cursor-pointer min-h-[44px]"
                      >
                        {t("مشاهده همه محصولات فروش ویژه", "Explore All Sale Items")}
                      </button>
                    </div>
                  )}
                </li>

                {/* 4. Virtual Try-On ("پرو مجازی") right after Sale */}
                {onOpenVirtualTryOn && (
                  <li>
                    <button
                      type="button"
                      onClick={() => {
                        setIsMobileMenuOpen(false);
                        onOpenVirtualTryOn();
                      }}
                      className="w-full flex items-center gap-2 p-4 border border-gray-100 hover:border-rose-100 rounded-2xl font-bold text-xs text-gray-800 bg-white hover:bg-rose-50/20 transition-all text-right cursor-pointer min-h-[44px]"
                      title={t("پرو مجازی", "Virtual Try-On")}
                    >
                      <Sparkles className="w-4 h-4 text-rose-500 shrink-0" />
                      {t("پرو مجازی", "Virtual Try-On")}
                    </button>
                  </li>
                )}

                {/* 5. User Panel Direct Link */}
                <li>
                  <button
                    onClick={() => {
                      onNavigateToTab("dashboard");
                      setIsMobileMenuOpen(false);
                    }}
                    className="w-full flex items-center gap-2 p-4 border border-gray-100 hover:border-rose-100 rounded-2xl font-bold text-xs text-gray-800 bg-white hover:bg-rose-50/20 transition-all text-right cursor-pointer min-h-[44px]"
                    title={t("پنل کاربری و تیکتینگ", "Customer Dashboard Panel")}
                  >
                    <UserCheck className="w-4 h-4 text-rose-500 shrink-0" />
                    {t("پنل کاربری و تیکتینگ", "User Panel & Tickets")}
                  </button>
                </li>

              </ul>
            </nav>

            {/* Quick footer shortcuts */}
            <div className="border-t border-gray-100 p-5 bg-gray-50 space-y-2 shrink-0">
              <button
                onClick={() => {
                  onNavigateToTab("dashboard");
                  setIsMobileMenuOpen(false);
                }}
                className="w-full bg-rose-500 hover:bg-rose-600 text-white text-xs font-bold py-2.5 rounded-xl transition-all cursor-pointer min-h-[44px]"
                title={t("ورود به حساب کاربری", "Log in to customer portal")}
              >
                {t("ورود به حساب کاربری", "Customer Dashboard")}
              </button>
            </div>
          </div>
        </div>
      )}
      {/* JSON-LD Structured Navigation Element Schema for SEO */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "SiteNavigationElement",
          "name": [
            "مد و پوشاک",
            "چاپ روی لباس",
            "هنر های دستی",
            "فروش ویژه",
            "پرو مجازی"
          ],
          "url": [
            "#women",
            "#printing",
            "#handcrafts",
            "#sale",
            "#virtual-try-on"
          ]
        })}
      </script>
    </header>
  );
}

import React, { useState, useEffect, useRef } from "react";
import Megamenu, { FASHION_SUBCATEGORIES, LINGERIE_SUBCATEGORIES, ACCESSORY_SUBCATEGORIES, JEWELRY_SUBCATEGORIES, HANDCRAFT_SUBCATEGORIES, PRINTING_SUBCATEGORIES } from "./components/Megamenu";
import SpatialTryOnHero, { VirtualFitItem } from "./components/SpatialTryOnHero";
import AmazingOffers from "./components/AmazingOffers";
import UserDashboard from "./components/UserDashboard";
import AnalyticsPanel from "./components/AnalyticsPanel";
import AIChatbot from "./components/AIChatbot";
import PaymentSimulator from "./components/PaymentSimulator";
import SubcategoryShowcase from "./components/SubcategoryShowcase";
import StyleDecisionCheck from "./components/StyleDecisionCheck";

import { Product, CartItem, Wallet, Order, BrandItem, RestockAlert, SimulatedNotification } from "./types";
import { PRODUCTS } from "./data/products";
import { ShoppingBag, Eye, Trash2, CheckCircle2, Phone, MapPin, Award, Shield, Sparkles, X, Star, Instagram, Search, SlidersHorizontal, ArrowUpDown, RefreshCw, Bell, Mail, ArrowRight } from "lucide-react";

export default function App() {
  // Virtual Try-On sub-page under All Clothes (defaults to frosted-glass storefront)
  const [isHeroMode, setIsHeroMode] = useState(false);
  const [tryOnProduct, setTryOnProduct] = useState<Product | null>(null);
  const roomRef = useRef<HTMLDivElement>(null);

  const openVirtualTryOn = (product: Product | null = null) => {
    setTryOnProduct(product);
    setSelectedProduct(null);
    setIsHeroMode(true);
  };
  // Locale States
  const [language, setLanguage] = useState<"fa" | "en">("fa");
  const isRtl = language === "fa";

  // Application currency
  const [currency, setCurrency] = useState<"IRT" | "USD">("IRT");

  // Full-site Light / Dark Theme (persisted in localStorage)
  const [theme, setTheme] = useState<"light" | "dark">(() => {
    try {
      const saved = window.localStorage.getItem("saghar-theme");
      return saved === "dark" ? "dark" : "light";
    } catch {
      return "light";
    }
  });

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    document.documentElement.classList.toggle("dark", theme === "dark");
    try {
      window.localStorage.setItem("saghar-theme", theme);
    } catch {
      // Ignore storage errors
    }
  }, [theme]);

  const toggleTheme = () => setTheme((prev) => (prev === "dark" ? "light" : "dark"));

  // App Navigation Tabs
  const [activeTab, setActiveTab] = useState<"home" | "women" | "printing" | "sale" | "dashboard" | "analytics" | "handcrafts">("home");

  // Core Data States (retained in storage or memory)
  const [products, setProducts] = useState<Product[]>(PRODUCTS);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [restockAlerts, setRestockAlerts] = useState<RestockAlert[]>([]);
  const [notifications, setNotifications] = useState<SimulatedNotification[]>([]);
  const [notifyProduct, setNotifyProduct] = useState<Product | null>(null);
  const [notifyEmail, setNotifyEmail] = useState("");
  const [notifyError, setNotifyError] = useState<string | null>(null);

  const [wallet, setWallet] = useState<Wallet>({
    balance: 5000000, // 5 Million IRT starting balance for a luxury shopping spree!
    currency: "IRT",
    transactions: [
      {
        id: "TX-1002",
        type: "cashback",
        amount: 500000,
        date: "1405/03/15",
        descriptionFa: "کش‌بک هدیه خوش‌آمدگویی کلاب اعضا LuxeAura",
        descriptionEn: "LuxeAura membership club welcome bonus cashback reward"
      }
    ]
  });

  const [orders, setOrders] = useState<Order[]>([
    {
      id: "LX-9012",
      date: "1405/03/15",
      total: 8750000,
      status: "delivered",
      trackingCode: "TRK-98310",
      items: [
        {
          productId: "prod_1",
          productNameFa: "پیراهن ابریشمی مجلسی رز پاستلی",
          productNameEn: "Pastel Rose Silk Evening Gown",
          quantity: 1,
          price: 8750000,
          color: "صورتی پاستلی",
          size: "S"
        }
      ]
    }
  ]);

  // Product Selection Details Modal
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [quickViewColor, setQuickViewColor] = useState("");
  const [quickViewSize, setQuickViewSize] = useState("");

  // Grid filter states
  const [selectedCategory, setSelectedCategory] = useState<"all" | "women" | "printing" | "brands" | "sale" | "handcrafts">("all");
  const [selectedSizeFilter, setSelectedSizeFilter] = useState<string>("all");
  const [selectedBrandFilter, setSelectedBrandFilter] = useState<string>("all");

  // Advanced AJAX filter states
  const [searchQuery, setSearchQuery] = useState("");
  const [priceRange, setPriceRange] = useState<number>(20000000); // 20M IRT default
  const [onlyInStock, setOnlyInStock] = useState(false);
  const [onlyAmazingOffers, setOnlyAmazingOffers] = useState(false);
  const [sortBy, setSortBy] = useState<"default" | "priceAsc" | "priceDesc" | "rating" | "stock">("default");
  const [isFiltering, setIsFiltering] = useState(false);

  // Shipping logistics states
  const [shippingMethod, setShippingMethod] = useState<"post" | "tipax">("post");
  const [shippingCosts, setShippingCosts] = useState({
    post: 450000, // default: 450,000 Rial
    tipax: 0, // default: 0 Rial (پس کرایه)
  });

  // Dedicated subcategory showcase page
  const [selectedSubcategory, setSelectedSubcategory] = useState<string | null>(null);

  // Customizable subcategory background images
  const [subcategoryBackgrounds, setSubcategoryBackgrounds] = useState<Record<string, string>>({
    shoumiz: "https://images.unsplash.com/photo-1548624149-f9b1859aa7d0?w=1200&auto=format&fit=crop&q=80",
    blouse: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=1200&auto=format&fit=crop&q=80",
    top: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=1200&auto=format&fit=crop&q=80",
    crop: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=1200&auto=format&fit=crop&q=80",
    tshirt: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=1200&auto=format&fit=crop&q=80",
    jacket: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=1200&auto=format&fit=crop&q=80",
    jeans: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=1200&auto=format&fit=crop&q=80",
    sweatshirt: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?w=1200&auto=format&fit=crop&q=80",
    hoodie: "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=1200&auto=format&fit=crop&q=80",
    knitwear: "https://images.unsplash.com/photo-1614975058789-41316d0e2e9c?w=1200&auto=format&fit=crop&q=80",
    shacket: "https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=1200&auto=format&fit=crop&q=80",
    overcoat: "https://images.unsplash.com/photo-1544022613-e87ca75a784a?w=1200&auto=format&fit=crop&q=80",
    puffer: "https://images.unsplash.com/photo-1551488831-00ddcb6c6bd3?w=1200&auto=format&fit=crop&q=80",
    raincoat: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=1200&auto=format&fit=crop&q=80",
    kaftan: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?w=1200&auto=format&fit=crop&q=80",
    beachdress: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=1200&auto=format&fit=crop&q=80",
    hoodieset: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=1200&auto=format&fit=crop&q=80",
    suitset: "https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=1200&auto=format&fit=crop&q=80",
    shawl: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=1200&auto=format&fit=crop&q=80",
    scarf: "https://images.unsplash.com/photo-1601924994987-69e26d50dc26?w=1200&auto=format&fit=crop&q=80",
    hijab: "https://images.unsplash.com/photo-1567538096630-e0c55bd6374c?w=1200&auto=format&fit=crop&q=80",
    pants: "https://images.unsplash.com/photo-1506629082925-03473bb646c0?w=1200&auto=format&fit=crop&q=80",
    skirt: "https://images.unsplash.com/photo-1582142306909-195724d33ab0?w=1200&auto=format&fit=crop&q=80",
    // Lingerie (البسه زیر بانوان)
    panties: "https://images.unsplash.com/photo-1616606103915-dea7be788566?w=1200&auto=format&fit=crop&q=80",
    bra: "https://images.unsplash.com/photo-1594223274512-ad4803739b7c?w=1200&auto=format&fit=crop&q=80",
    "lingerie-set": "https://images.unsplash.com/photo-1621184455862-c163dfb30e0f?w=1200&auto=format&fit=crop&q=80",
    sleepwear: "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?w=1200&auto=format&fit=crop&q=80",
    bralette: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=1200&auto=format&fit=crop&q=80",
    loungewear: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?w=1200&auto=format&fit=crop&q=80",
    // Accessories
    "mini-scarf": "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=1200&auto=format&fit=crop&q=80",
    earmuffs: "https://images.unsplash.com/photo-1611606103915-dea7be788566?w=1200&auto=format&fit=crop&q=80",
    hat: "https://images.unsplash.com/photo-1534215754734-18e55d13ce35?w=1200&auto=format&fit=crop&q=80",
    belt: "https://images.unsplash.com/photo-1624222247344-550fb8ecf78d?w=1200&auto=format&fit=crop&q=80",
    glasses: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=1200&auto=format&fit=crop&q=80",
    perfume: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=1200&auto=format&fit=crop&q=80",
    socks: "https://images.unsplash.com/photo-1582966772680-860e372bb558?w=1200&auto=format&fit=crop&q=80",
    keychain: "https://images.unsplash.com/photo-1582139329536-e7284fece509?w=1200&auto=format&fit=crop&q=80",
    bag: "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=1200&auto=format&fit=crop&q=80",
    lighter: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?w=1200&auto=format&fit=crop&q=80",
    // Jewelry
    "jewelry-set": "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=1200&auto=format&fit=crop&q=80",
    "half-set": "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=1200&auto=format&fit=crop&q=80",
    necklace: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=1200&auto=format&fit=crop&q=80",
    choker: "https://images.unsplash.com/photo-1602751584552-8ba73aad10e1?w=1200&auto=format&fit=crop&q=80",
    bracelet: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=1200&auto=format&fit=crop&q=80",
    earrings: "https://images.unsplash.com/photo-1635767798638-3e25273a8236?w=1200&auto=format&fit=crop&q=80",
    ring: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=1200&auto=format&fit=crop&q=80",
    anklet: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=1200&auto=format&fit=crop&q=80",
    watch: "https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=1200&auto=format&fit=crop&q=80",
    piercing: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=1200&auto=format&fit=crop&q=80",
    // Handcrafts
    "painted-apparel": "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=1200&auto=format&fit=crop&q=80",
    "embroidered-frames": "https://images.unsplash.com/photo-1614975058789-41316d0e2e9c?w=1200&auto=format&fit=crop&q=80",
    cushions: "https://images.unsplash.com/photo-1582142306909-195724d33ab0?w=1200&auto=format&fit=crop&q=80",
    "knitted-accessories": "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=1200&auto=format&fit=crop&q=80",
    // Printing
    "custom-tshirt": "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?w=1200&auto=format&fit=crop&q=80",
    "custom-hoodie": "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=1200&auto=format&fit=crop&q=80",
    "custom-shirt": "https://images.unsplash.com/photo-1548624149-f9b1859aa7d0?w=1200&auto=format&fit=crop&q=80",
    "custom-totebag": "https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=1200&auto=format&fit=crop&q=80",
  });

  // Dynamic elite brands list
  const [brandsList, setBrandsList] = useState<BrandItem[]>([
    {
      id: "zara",
      nameFa: "زارا",
      nameEn: "Zara",
      logoUrl: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=300",
      descFa: "کالکشن‌های زنانه لوکس روز",
      descEn: "Latest everyday elegance"
    },
    {
      id: "ck",
      nameFa: "سی کی",
      nameEn: "Calvin Klein",
      logoUrl: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=300",
      descFa: "طراحی‌های مینیمال و آوانگارد",
      descEn: "Avant-garde minimalism"
    },
    {
      id: "gucci",
      nameFa: "گوچی",
      nameEn: "Gucci",
      logoUrl: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=300",
      descFa: "نوآوری و مد کلاسیک ایتالیایی",
      descEn: "Modern innovative charm"
    },
    {
      id: "lcw",
      nameFa: "ال سی وایکیکی",
      nameEn: "LC Waikiki",
      logoUrl: "https://images.unsplash.com/photo-1479064555552-3ef4979f8908?w=300",
      descFa: "پوشاک راحتی و کاربردی روزمره",
      descEn: "Comfortable quality styling"
    },
    {
      id: "chanel",
      nameFa: "شنل",
      nameEn: "Chanel",
      logoUrl: "https://images.unsplash.com/photo-1524041255139-6446b4e2365d?w=300",
      descFa: "کلاسیک تکرارنشدنی فرانسوی",
      descEn: "Unmatched classic French elegance"
    },
    {
      id: "dior",
      nameFa: "دیور",
      nameEn: "Dior",
      logoUrl: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=300",
      descFa: "ظرافت و اصالت ملوکانه پاریس",
      descEn: "Regal Parisian grace"
    }
  ]);

  // Smooth rAF-throttled 3D tilt & glow tracking for product cards (respects prefers-reduced-motion)
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) return;

    let activeCard: HTMLElement | null = null;
    let rafId = 0;
    let pendingEvent: PointerEvent | null = null;
    const maxTilt = 6.5;

    const resetCard = (card: HTMLElement | null) => {
      if (!card) return;
      delete card.dataset.tilting;
      card.style.setProperty("--tilt-x", "0deg");
      card.style.setProperty("--tilt-y", "0deg");
      card.style.setProperty("--glow-x", "50%");
      card.style.setProperty("--glow-y", "12%");
    };

    const applyTilt = () => {
      rafId = 0;
      const e = pendingEvent;
      if (!e) return;
      const target = e.target as HTMLElement | null;
      const card = target ? (target.closest(".product-card-depth") as HTMLElement | null) : null;
      if (activeCard && activeCard !== card) {
        resetCard(activeCard);
        activeCard = null;
      }
      if (!card || mq.matches) return;

      const rect = card.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      const nx = Math.max(-1, Math.min(1, ((e.clientX - rect.left) / rect.width) * 2 - 1));
      const ny = Math.max(-1, Math.min(1, ((e.clientY - rect.top) / rect.height) * 2 - 1));

      card.dataset.tilting = "true";
      card.style.setProperty("--tilt-x", `${(-ny * maxTilt).toFixed(2)}deg`);
      card.style.setProperty("--tilt-y", `${(nx * maxTilt).toFixed(2)}deg`);
      card.style.setProperty("--glow-x", `${(((nx + 1) / 2) * 100).toFixed(1)}%`);
      card.style.setProperty("--glow-y", `${(((ny + 1) / 2) * 100).toFixed(1)}%`);
      activeCard = card;
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      pendingEvent = e;
      if (!rafId) rafId = window.requestAnimationFrame(applyTilt);
    };

    const onPointerOut = (e: PointerEvent) => {
      if (!activeCard) return;
      const related = e.relatedTarget as Node | null;
      if (!related || !activeCard.contains(related)) {
        resetCard(activeCard);
        activeCard = null;
      }
    };

    const onLeaveWindow = () => {
      resetCard(activeCard);
      activeCard = null;
    };

    document.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("pointerout", onPointerOut, { passive: true });
    document.addEventListener("pointerleave", onLeaveWindow, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      resetCard(activeCard);
      document.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("pointerout", onPointerOut);
      document.removeEventListener("pointerleave", onLeaveWindow);
    };
  }, []);

  // Automatically adjust price slider limit when currency changes
  useEffect(() => {
    setPriceRange(currency === "IRT" ? 20000000 : 400);
  }, [currency]);

  // Keep canonical and og:url synced dynamically with runtime origin & pathname
  useEffect(() => {
    const url = `${window.location.origin}${window.location.pathname}`;
    const canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (canonical) canonical.href = url;
    const ogUrl = document.querySelector<HTMLMetaElement>('meta[property="og:url"]');
    if (ogUrl) ogUrl.content = url;
  }, []);

  // Simulated instantaneous AJAX transition on change of filter parameters
  useEffect(() => {
    setIsFiltering(true);
    const timer = setTimeout(() => {
      setIsFiltering(false);
    }, 250);
    return () => clearTimeout(timer);
  }, [
    selectedCategory,
    selectedSizeFilter,
    selectedBrandFilter,
    searchQuery,
    priceRange,
    onlyInStock,
    onlyAmazingOffers,
    sortBy,
    activeTab
  ]);

  // Modals Visibility
  const [isCartModalOpen, setIsCartModalOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [isSuccessNotification, setIsSuccessNotification] = useState<string | null>(null);
  const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState(false);

  // Set HTML page direction and Dynamic SEO Meta & Schema Generator
  useEffect(() => {
    document.documentElement.dir = isRtl ? "rtl" : "ltr";
    document.documentElement.lang = language;

    // 1. Identify context & build SEO components
    let pageTitle = "";
    let pageDesc = "";
    let pageKeywords = "";
    let pageUrl = "https://saghar-boutique.online";
    let schemaJson: any = null;

    if (selectedProduct) {
      const prodName = isRtl ? selectedProduct.nameFa : selectedProduct.nameEn;
      const prodDesc = isRtl ? selectedProduct.descriptionFa : selectedProduct.descriptionEn;
      const prodBrand = isRtl ? selectedProduct.brandFa : selectedProduct.brandEn;
      
      pageTitle = isRtl 
        ? `خرید ${prodName} برند ${prodBrand} | بوتیک آنلاین ساغر کرج`
        : `${prodName} by ${prodBrand} | Boutique Saghar Karaj`;

      pageDesc = isRtl
        ? `خرید آنلاین ${prodName} ${prodBrand} با بالاترین کیفیت متریال. ${prodDesc.substring(0, 150)}... تحویل فوری در محل با گارانتی تعویض ساغر.`
        : `Buy ${prodName} online. ${prodDesc.substring(0, 150)}... Express worldwide courier with premium packaging.`;

      pageKeywords = isRtl
        ? `خرید ${prodName}, قیمت ${prodName}, برند ${prodBrand} اصل, بوتیک ساغر کرج, لباس مجلسی شیک کرج`
        : `${prodName} buy, online ${prodName}, luxury ${prodBrand}, boutique saghar`;

      pageUrl += `?product=${selectedProduct.id}`;

      // Rich Product Schema JSON-LD
      schemaJson = {
        "@context": "https://schema.org",
        "@type": "Product",
        "name": prodName,
        "image": selectedProduct.image,
        "description": prodDesc,
        "brand": {
          "@type": "Brand",
          "name": prodBrand
        },
        "offers": {
          "@type": "Offer",
          "priceCurrency": isRtl ? "IRR" : "USD",
          "price": isRtl ? (selectedProduct.priceIrt * 10) : selectedProduct.priceUsd,
          "url": pageUrl,
          "itemCondition": "https://schema.org/NewCondition",
          "availability": selectedProduct.stockCount > 0 ? "https://schema.org/InStock" : "https://schema.org/OutOfStock",
          "priceValidUntil": "2027-12-31"
        }
      };

    } else if (selectedSubcategory) {
      const sub = FASHION_SUBCATEGORIES.find(s => s.id === selectedSubcategory) || 
                  LINGERIE_SUBCATEGORIES.find(s => s.id === selectedSubcategory) ||
                  ACCESSORY_SUBCATEGORIES.find(s => s.id === selectedSubcategory) ||
                  JEWELRY_SUBCATEGORIES.find(s => s.id === selectedSubcategory) ||
                  HANDCRAFT_SUBCATEGORIES.find(s => s.id === selectedSubcategory) ||
                  PRINTING_SUBCATEGORIES.find(s => s.id === selectedSubcategory);
      const subName = sub ? (isRtl ? sub.nameFa : sub.nameEn) : "";

      pageTitle = isRtl
        ? `خرید پوشاک لوکس ${subName} زنانه | کالکشن جدید بوتیک ساغر کرج`
        : `Luxury ${subName} Collection | Premium Boutique Saghar`;

      pageDesc = isRtl
        ? `جدیدترین ژورنال مدل‌های ${subName} زنانه را آنلاین مشاهده کنید. دوخت باکیفیت و تن‌خور بین‌ظیر با ارسال مستقیم پیشتاز و تیپاکس به سراسر کشور.`
        : `Explore our gorgeous new range of elite ${subName}. Beautiful tailoring, hand-selected designer materials, and premium courier delivery.`;

      pageKeywords = isRtl
        ? `خرید ${subName} زنانه, مدل جدید ${subName}, ${subName} لوکس, بوتیک لباس کرج, مزون ساغر`
        : `buy women ${subName}, luxury ${subName} online, boutique clothing karaj`;

      pageUrl += `?subcategory=${selectedSubcategory}`;

      // Item List / Collection Page Schema
      schemaJson = {
        "@context": "https://schema.org",
        "@type": "CollectionPage",
        "name": isRtl ? `کالکشن لوکس ${subName}` : `Elite ${subName} Collection`,
        "description": pageDesc,
        "url": pageUrl,
        "provider": {
          "@type": "ClothingStore",
          "name": "Boutique Saghar",
          "url": "https://saghar-boutique.online"
        }
      };

    } else if (activeTab === "sale") {
      pageTitle = isRtl
        ? "تخفیف‌های طلایی و فروش ویژه پوشاک لوکس زنانه | حراجی بوتیک ساغر"
        : "Exclusive Luxury Women's Apparel Sale | Boutique Saghar Offers";

      pageDesc = isRtl
        ? "فرصت محدود خرید لوکس‌ترین لباس‌های مجلسی ابریشمی، ست‌های البسه زیر و کیف‌های چرمی برند با حراج و تخفیف‌های ویژه تا ۵۰ درصد."
        : "Incredible seasonal clearance up to 50% off on premium silk evening gowns, lingerie sets, monogram bags, and handpicked accessories.";

      pageKeywords = isRtl
        ? "تخفیف لباس زنانه کرج, حراج پیراهن مجلسی, البسه زیر تخفیف دار, خرید لباس زنانه ارزان مارک"
        : "clothing sale karaj, luxury dress discount, affordable designer clothes";

      pageUrl += "?tab=sale";

      schemaJson = {
        "@context": "https://schema.org",
        "@type": "SpecialAnnouncement",
        "name": isRtl ? "جشنواره فروش ویژه و حراجی ساغر" : "Saghar Elite Seasonal Clearance Sale",
        "description": pageDesc,
        "category": "Shopping",
        "url": pageUrl
      };

    } else if (activeTab === "dashboard") {
      pageTitle = isRtl ? "باشگاه مشتریان و پنل کاربری لوکس | بوتیک ساغر" : "Customer VIP Portal & Loyalty Club | Boutique Saghar";
      pageDesc = isRtl 
        ? "ورود به حساب کاربری، پیگیری فاکتورهای خرید، تیکتینگ آنلاین پشتیبانی، و کیف پول الکترونیک پاستلی ساغر با آفر ویژه کش‌بک ۱۰ درصدی."
        : "Access your premium VIP profile, view secure wallet cashback, track Tipax/IranPost packages, and open direct support tickets.";
      pageKeywords = "پنل کاربری بوتیک, پیگیری سفارش پستی, کیف پول لباس, کلاب اعضا ساغر";
      pageUrl += "?tab=dashboard";
    } else if (activeTab === "handcrafts") {
      pageTitle = isRtl
        ? "هنرهای دستی، البسه نقاشی با دست و دست‌سازه های لوکس | بوتیک ساغر"
        : "Luxury Handicrafts & Hand-painted Apparel | Boutique Saghar";
      pageDesc = isRtl
        ? "کلکسیون اختصاصی هنرهای دستی شامل البسه نقاشی با دست، تابلوهای گلدوزی، کوسن‌های هنری و اکسسوری‌های دست‌بافت اصیل ایرانی."
        : "Explore authentic Iranian handcrafted art including hand-painted garments, embroidered frames, artistic cushions, and hand-knitted accessories.";
      pageKeywords = isRtl
        ? "هنر های دستی, لباس نقاشی با دست, تابلو گلدوزی, کوسن دست دوز, اکسسوری دست بافت, بوتیک ساغر"
        : "handicrafts iran, hand-painted apparel, embroidered frames, boutique saghar";
      pageUrl += "?tab=handcrafts";
    } else if (activeTab === "printing") {
      pageTitle = isRtl ? "چاپ سفارشی روی لباس، تیشرت و هودی | بوتیک ساغر" : "Custom Apparel & T-Shirt Printing | Boutique Saghar";
      pageDesc = isRtl
        ? "خدمات تخصصی چاپ دیجیتال و سیلک روی تیشرت، هودی، شومیز و کیف پارچه‌ای با ماندگاری بالا در بوتیک ساغر."
        : "Premium custom printing services on t-shirts, hoodies, blouses, and canvas tote bags at Boutique Saghar.";
      pageKeywords = isRtl
        ? "چاپ روی لباس, چاپ تیشرت سفارشی, چاپ هودی, چاپ توت‌بگ, بوتیک ساغر"
        : "custom apparel printing, t-shirt printing, hoodie print, boutique saghar";
      pageUrl += "?tab=printing";
    } else if (activeTab === "analytics") {
      pageTitle = isRtl ? "نمودار تحلیل بازار و گزارش‌های هوش تجاری فروش | بوتیک ساغر" : "Business Intelligence & Retail Sales Reports | Boutique Saghar";
      pageDesc = isRtl
        ? "پنل مدیریت فروش، توزیع جغرافیایی مشتریان، تحلیل سبد خرید کاربران، و آمار لحظه‌ای با نمودارهای تحلیلی بازار مد و پوشاک."
        : "Interactive market analysis, customer demographical mapping, shopping pattern graphs, and live retail sales monitoring.";
      pageKeywords = "نمودار فروش لباس, تحلیل بازار پوشاک کرج, سیستم مدیریت فروشگاه, بیزینس مد";
      pageUrl += "?tab=analytics";
    } else {
      // Default Homepage State
      pageTitle = isRtl 
        ? "بوتیک آنلاین ساغر | پوشاک لوکس، لباس مجلسی ابریشمی و اکسسوری زنانه کرج" 
        : "Boutique Saghar | Luxury Women's Fashion & Fine Accessories";

      pageDesc = isRtl
        ? "بوتیک آنلاین ساغر کرج - خرید آنلاین شیک‌ترین مدل‌های لباس زنانه، پیراهن‌های مجلسی ابریشمی پاستلی، البسه زیر فانتزی و صندل‌های لوکس با ارسال پیشتاز رایگان."
        : "Boutique Saghar Karaj - Premier online retailer for premium silk gowns, monogrammed leather bags, elegant custom loungewear and couture accessories.";

      pageKeywords = "بوتیک ساغر کرج, بوتیک لباس زنانه کرج, خرید لباس مجلسی شیک کرج, لباس زیر فانتزی پاستلی, پیراهن لوکس زنانه";
    }

    // 2. Set Page title
    document.title = pageTitle;

    // 3. Dynamically inject Meta attributes
    const setMeta = (name: string, content: string) => {
      let element = document.querySelector(`meta[name="${name}"]`);
      if (!element) {
        element = document.createElement("meta");
        element.setAttribute("name", name);
        document.head.appendChild(element);
      }
      element.setAttribute("content", content);
    };

    const setMetaProperty = (property: string, content: string) => {
      let element = document.querySelector(`meta[property="${property}"]`);
      if (!element) {
        element = document.createElement("meta");
        element.setAttribute("property", property);
        document.head.appendChild(element);
      }
      element.setAttribute("content", content);
    };

    setMeta("description", pageDesc);
    setMeta("keywords", pageKeywords);
    
    // Open Graph SEO Meta
    setMetaProperty("og:title", pageTitle);
    setMetaProperty("og:description", pageDesc);
    setMetaProperty("og:url", pageUrl);
    if (selectedProduct) {
      setMetaProperty("og:image", selectedProduct.image);
    }

    // Twitter SEO Meta
    setMeta("twitter:title", pageTitle);
    setMeta("twitter:description", pageDesc);
    if (selectedProduct) {
      setMeta("twitter:image", selectedProduct.image);
    }

    // 4. Set Canonical Link
    let canonical = document.querySelector("link[rel='canonical']");
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.setAttribute("rel", "canonical");
      document.head.appendChild(canonical);
    }
    canonical.setAttribute("href", pageUrl);

    // 5. Dynamic JSON-LD Structured Schema
    let schemaScript = document.getElementById("dynamic-seo-schema") as HTMLScriptElement;
    if (schemaScript) {
      schemaScript.textContent = JSON_LD_Store;
    } else {
      schemaScript = document.createElement("script");
      schemaScript.id = "dynamic-seo-schema";
      schemaScript.type = "application/ld+json";
      document.head.appendChild(schemaScript);
    }

    const defaultLocalBusiness = {
      "@context": "https://schema.org",
      "@type": "ClothingStore",
      "name": "Boutique Saghar (بوتیک ساغر)",
      "image": "https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=1200&auto=format&fit=crop",
      "description": "Premium women's fashion boutique offering designer silk gowns, leather bags, luxury apparel and fine accessories.",
      "url": "https://saghar-boutique.online",
      "telephone": "+989213989191",
      "priceRange": "$$$",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "خیابان اصلی گوهردشت ، بین خیابان 10 و 11 شرقی ، بوتیک ساغر",
        "addressLocality": "کرج",
        "addressRegion": "البرز",
        "addressCountry": "IR"
      }
    };

    const finalSchema = schemaJson || defaultLocalBusiness;
    schemaScript.textContent = JSON.stringify(finalSchema, null, 2);

  }, [language, isRtl, activeTab, selectedSubcategory, selectedProduct]);

  // Keep JSON-LD String placeholder safe from render re-evaluation
  const JSON_LD_Store = "";

  const t = (fa: string, en: string) => (isRtl ? fa : en);

  // Add Item to Shopping Cart
  const handleAddToBag = (product: Product, colorHex: string, size: string) => {
    const existing = cart.find(
      (item) =>
        item.product.id === product.id &&
        item.selectedColor === colorHex &&
        item.selectedSize === size
    );

    if (existing) {
      setCart(
        cart.map((item) =>
          item.product.id === product.id &&
          item.selectedColor === colorHex &&
          item.selectedSize === size
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      );
    } else {
      setCart([...cart, { product, quantity: 1, selectedColor: colorHex, selectedSize: size }]);
    }

    // Trigger visual popups
    setIsSuccessNotification(isRtl ? `${product.nameFa} به سبد خرید اضافه شد!` : `${product.nameEn} added to bag!`);
    setTimeout(() => {
      setIsSuccessNotification(null);
    }, 4000);
  };

  // Register back-in-stock email alert
  const handleNotifySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!notifyProduct) return;
    const email = notifyEmail.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setNotifyError(isRtl ? "لطفاً یک آدرس ایمیل معتبر وارد کنید." : "Please enter a valid email address.");
      return;
    }

    const nowTime = new Date().toLocaleTimeString(isRtl ? "fa-IR" : "en-US", { hour: "2-digit", minute: "2-digit" });
    const newAlert: RestockAlert = {
      id: `ALT-${Math.floor(1000 + Math.random() * 9000)}`,
      productId: notifyProduct.id,
      productNameFa: notifyProduct.nameFa,
      productNameEn: notifyProduct.nameEn,
      email,
      createdAt: nowTime,
      notified: false,
    };

    const confirmNotification: SimulatedNotification = {
      id: `NTF-${Date.now()}`,
      type: "confirmation",
      titleFa: `ثبت درخواست اطلاع‌رسانی: ${notifyProduct.nameFa}`,
      titleEn: `Alert Registered: ${notifyProduct.nameEn}`,
      bodyFa: `ایمیل تأیید به ${email} ارسال شد. به محض بازگشت موجودی «${notifyProduct.nameFa}» در انبار، ایمیل اطلاع‌رسانی برای شما ارسال خواهد شد.`,
      bodyEn: `Confirmation email sent to ${email}. We will notify you as soon as "${notifyProduct.nameEn}" is back in stock.`,
      email,
      timestamp: nowTime,
      read: false,
    };

    setRestockAlerts(prev => [newAlert, ...prev]);
    setNotifications(prev => [confirmNotification, ...prev]);
    setIsSuccessNotification(
      isRtl
        ? `درخواست اطلاع‌رسانی برای ایمیل ${email} ثبت شد و در صندوق اعلانات قرار گرفت.`
        : `Restock alert registered for ${email}! Check Notifications in your dashboard.`
    );
    setTimeout(() => setIsSuccessNotification(null), 5000);
    setNotifyProduct(null);
    setNotifyEmail("");
    setNotifyError(null);
  };

  // Simulate restocking a product and dispatching simulated emails to all waiting subscribers
  const handleSimulateRestock = (productId: string) => {
    const targetProduct = products.find(p => p.id === productId);
    if (!targetProduct) return;

    const nowTime = new Date().toLocaleTimeString(isRtl ? "fa-IR" : "en-US", { hour: "2-digit", minute: "2-digit" });

    // Restock live product inventory
    setProducts(prev =>
      prev.map(p => (p.id === productId ? { ...p, stockCount: Math.max(5, p.stockCount + 5) } : p))
    );

    const waitingAlerts = restockAlerts.filter(a => a.productId === productId && !a.notified);
    if (waitingAlerts.length === 0) return;

    setRestockAlerts(prev =>
      prev.map(a =>
        a.productId === productId && !a.notified
          ? { ...a, notified: true, notifiedAt: nowTime }
          : a
      )
    );

    const restockEmails: SimulatedNotification[] = waitingAlerts.map((alert, idx) => ({
      id: `NTF-RST-${Date.now()}-${idx}`,
      type: "restock",
      titleFa: `موجود شد! ${alert.productNameFa}`,
      titleEn: `Back in Stock! ${alert.productNameEn}`,
      bodyFa: `خبر خوش! محصول «${alert.productNameFa}» هم‌اکنون مجدداً در بوتیک ساغر شارژ شده است (۵ عدد جدید). می‌توانید سفارش خود را ثبت کنید.`,
      bodyEn: `Good news! "${alert.productNameEn}" is now back in stock at Boutique Saghar (5 new units available).`,
      email: alert.email,
      timestamp: nowTime,
      read: false,
    }));

    setNotifications(prev => [...restockEmails, ...prev]);
    setIsSuccessNotification(
      isRtl
        ? `موجودی «${targetProduct.nameFa}» شارژ شد و ${waitingAlerts.length} ایمیل اطلاع‌رسانی (شبیه‌سازی‌شده) ارسال گردید!`
        : `"${targetProduct.nameEn}" restocked! ${waitingAlerts.length} simulated notification email(s) sent.`
    );
    setTimeout(() => setIsSuccessNotification(null), 5000);
  };

  const handleMarkNotificationsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const handleRemoveFromCart = (productId: string, color: string, size: string) => {
    setCart(cart.filter(item => !(item.product.id === productId && item.selectedColor === color && item.selectedSize === size)));
  };

  const cartTotalPrice = cart.reduce((sum, item) => sum + item.product.priceIrt * item.quantity, 0);

  // Handle successful payments
  const handlePaymentSuccess = (method: "card" | "wallet") => {
    setIsCheckoutOpen(false);
    setIsCartModalOpen(false);

    // Prepare order items and update remaining stock count immutably
    const orderItems = cart.map(item => ({
      productId: item.product.id,
      productNameFa: item.product.nameFa,
      productNameEn: item.product.nameEn,
      quantity: item.quantity,
      price: item.product.priceIrt,
      color: item.selectedColor,
      size: item.selectedSize
    }));

    setProducts(prev =>
      prev.map(p => {
        const bought = cart.reduce(
          (sum, item) => (item.product.id === p.id ? sum + item.quantity : sum),
          0
        );
        return bought > 0 ? { ...p, stockCount: Math.max(0, p.stockCount - bought) } : p;
      })
    );

    const orderId = `LX-${Math.floor(1000 + Math.random() * 9000)}`;
    const trackingCode = `TRK-${Math.floor(10000 + Math.random() * 90000)}`;

    const shippingCost = shippingMethod === "post" ? shippingCosts.post : shippingCosts.tipax;
    const finalTotal = cartTotalPrice + shippingCost;

    const newOrder: Order = {
      id: orderId,
      date: "1405/03/23",
      total: finalTotal,
      status: "processing",
      trackingCode,
      items: orderItems
    };

    setOrders([newOrder, ...orders]);

    // Update wallet with cashback and subtract balance if wallet was used
    let newBalance = wallet.balance;
    const cashbackAmount = Math.round(cartTotalPrice * 0.1); // 10% cash back!
    
    const transactionsToAdd = [];

    if (method === "wallet") {
      newBalance = wallet.balance - finalTotal;
      transactionsToAdd.push({
        id: `TX-${Math.floor(1000 + Math.random() * 9000)}`,
        type: "withdraw" as const,
        amount: finalTotal,
        date: "1405/03/23",
        descriptionFa: `خرید موفق سفارش شماره ${orderId} با اعتبار کیف پول (همراه هزینه ارسال)`,
        descriptionEn: `Successful order payout ${orderId} using store credit (including shipping)`
      });
    }

    // Add 10% cashback Transaction!
    newBalance += cashbackAmount;
    transactionsToAdd.push({
      id: `TX-${Math.floor(1000 + Math.random() * 9000)}`,
      type: "cashback" as const,
      amount: cashbackAmount,
      date: "1405/03/23",
      descriptionFa: `دریافت ۱۰٪ کش‌بک خرید سفارش شماره ${orderId}`,
      descriptionEn: `Earned 10% instant purchase cashback bonus for order ${orderId}`
    });

    setWallet(prev => ({
      ...prev,
      balance: newBalance,
      transactions: [...transactionsToAdd, ...prev.transactions]
    }));

    // Clear Cart
    setCart([]);

    // Show in-page frosted glass toast confirmation instead of browser alert
    setIsSuccessNotification(
      isRtl
        ? `🎉 پرداخت موفق! سفارش ${orderId} · رهگیری: ${trackingCode} · کش‌بک ${(cashbackAmount * 10).toLocaleString("fa-IR")} ریال واریز شد.`
        : `🎉 Order ${orderId} paid! Tracking: ${trackingCode} · Earned $${Math.round(cashbackAmount / 50000)} cashback!`
    );
    setTimeout(() => setIsSuccessNotification(null), 6000);
  };

  // Add a garment directly from the VirtualFit 3D try-on buy card to the shared Boutique Saghar cart
  const handleAddVirtualItem = (item: VirtualFitItem, colorLabel: string, colorHex: string, size: string) => {
    const mappedProduct: Product = {
      id: item.id,
      nameFa: item.nameFa,
      nameEn: item.n,
      brandFa: "VirtualFit × ساغر",
      brandEn: "VirtualFit × Saghar",
      category: "women",
      subCategoryFa: "پرو مجازی",
      subCategoryEn: "Spatial Try-On",
      descriptionFa: `آیتم انتخاب‌شده از پرو مجازی سه‌بعدی VirtualFit (${colorLabel})`,
      descriptionEn: `Selected from VirtualFit Spatial Try-On (${colorLabel})`,
      priceIrt: item.priceIrt,
      originalPriceIrt: Math.round(item.priceIrt * 1.15),
      priceUsd: item.p,
      originalPriceUsd: Math.round(item.p * 1.15),
      image: item.modelImg,
      colors: [{ nameFa: colorLabel, nameEn: colorLabel, hex: colorHex }],
      sizes: ["S", "M", "L", "XL"],
      stockCount: 8,
      initialStock: 12,
      rating: 4.9,
      isAmazingOffer: false,
    };
    handleAddToBag(mappedProduct, colorHex, size);
  };

  // Setup initial color and size for quickview
  useEffect(() => {
    if (selectedProduct) {
      setQuickViewColor(selectedProduct.colors[0]?.hex || "");
      setQuickViewSize(selectedProduct.sizes[0] || "M");
    }
  }, [selectedProduct]);

  // Filter grid products based on current tab selection & options
  const getFilteredProducts = () => {
    let list = products;

    // Filter by navigation category or grid selection
    const activeCat = selectedCategory === "all" ? activeTab : selectedCategory;
    if (activeCat !== "home" && activeCat !== "all" && activeCat !== "dashboard" && activeCat !== "analytics") {
      list = list.filter(p => p.category === activeCat);
    }

    // Live search query filter
    if (searchQuery.trim() !== "") {
      const q = searchQuery.toLowerCase().trim();
      list = list.filter(p => 
        p.nameFa.toLowerCase().includes(q) || 
        p.nameEn.toLowerCase().includes(q) || 
        p.brandFa.toLowerCase().includes(q) || 
        p.brandEn.toLowerCase().includes(q) || 
        p.subCategoryFa.toLowerCase().includes(q) ||
        p.subCategoryEn.toLowerCase().includes(q)
      );
    }

    // Size filter
    if (selectedSizeFilter !== "all") {
      list = list.filter(p => p.sizes.includes(selectedSizeFilter));
    }

    // Designer Brand filter
    if (selectedBrandFilter !== "all") {
      list = list.filter(p => p.brandEn.toLowerCase() === selectedBrandFilter.toLowerCase());
    }

    // Price range filter
    list = list.filter(p => {
      const price = currency === "IRT" ? p.priceIrt : p.priceUsd;
      return price <= priceRange;
    });

    // In Stock Only
    if (onlyInStock) {
      list = list.filter(p => p.stockCount > 0);
    }

    // Amazing Offers Only
    if (onlyAmazingOffers) {
      list = list.filter(p => p.isAmazingOffer);
    }

    // Sorting logic
    if (sortBy === "priceAsc") {
      list = [...list].sort((a, b) => {
        const pA = currency === "IRT" ? a.priceIrt : a.priceUsd;
        const pB = currency === "IRT" ? b.priceIrt : b.priceUsd;
        return pA - pB;
      });
    } else if (sortBy === "priceDesc") {
      list = [...list].sort((a, b) => {
        const pA = currency === "IRT" ? a.priceIrt : a.priceUsd;
        const pB = currency === "IRT" ? b.priceIrt : b.priceUsd;
        return pB - pA;
      });
    } else if (sortBy === "rating") {
      list = [...list].sort((a, b) => b.rating - a.rating);
    } else if (sortBy === "stock") {
      list = [...list].sort((a, b) => a.stockCount - b.stockCount); // Scarcest first
    }

    return list;
  };

  const filteredProducts = getFilteredProducts();
  const hasActiveFilters = searchQuery !== "" || selectedCategory !== "all" || selectedSizeFilter !== "all" || selectedBrandFilter !== "all" || onlyInStock || onlyAmazingOffers || (priceRange !== (currency === "IRT" ? 20000000 : 400));

  const unreadNotifCount = notifications.filter((n) => !n.read).length;
  const totalCartItemsCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="relative min-h-screen text-[#1f1e1c] font-sans selection:bg-stone-900/15 selection:text-stone-900 overflow-x-hidden">
      {/* FIXED VIRTUALFIT LIVING ROOM BACKDROP (ALWAYS PRESERVED ACROSS ENTIRE SITE) */}
      <div className="vf-room" ref={roomRef} aria-hidden="true" />

      {/* VIRTUAL TRY-ON SUB-PAGE (UNDER ALL CLOTHES) */}
      <SpatialTryOnHero
        isActive={isHeroMode}
        isRtl={isRtl}
        currency={currency}
        cartCount={totalCartItemsCount}
        unreadNotifications={unreadNotifCount}
        roomRef={roomRef}
        focusedProduct={tryOnProduct}
        onAddVirtualItem={handleAddVirtualItem}
        onAddBoutiqueProduct={handleAddToBag}
        onClearFocusedProduct={() => setTryOnProduct(null)}
        onOpenShopTab={(tab) => {
          setSelectedSubcategory(null);
          if (tab === "dashboard") {
            setActiveTab("dashboard");
            setSelectedCategory("all");
          } else if (tab === "all") {
            setActiveTab("home");
            setSelectedCategory("all");
          } else if (tab === "brands") {
            setActiveTab("women");
            setSelectedCategory("brands");
          } else {
            setActiveTab(tab);
            setSelectedCategory(tab);
          }
          setIsHeroMode(false);
        }}
        onOpenMenu={() => {
          setActiveTab("home");
          setSelectedCategory("all");
          setSelectedSubcategory(null);
          setIsHeroMode(false);
        }}
        onOpenCart={() => setIsCartModalOpen(true)}
        onOpenContact={() => setIsContactOpen(true)}
        onToggleLanguage={() => setLanguage(isRtl ? "en" : "fa")}
        onToggleCurrency={() => setCurrency(currency === "IRT" ? "USD" : "IRT")}
        theme={theme}
        onToggleTheme={toggleTheme}
      />

      {/* FLOATING FROSTED GLASS TOAST NOTIFICATION */}
      {isSuccessNotification && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 bg-stone-900/90 backdrop-blur-xl text-white text-xs px-6 py-3.5 rounded-full z-[150] shadow-2xl flex items-center gap-2 border border-white/25 animate-slide-down max-w-[92vw]">
          <CheckCircle2 className="w-4 h-4 text-emerald-300 shrink-0" />
          <span className="font-medium truncate">{isSuccessNotification}</span>
        </div>
      )}

      {/* BOUTIQUE SAGHAR FULL FROSTED-GLASS SHEET OVER THE LIVING ROOM BACKDROP */}
      {!isHeroMode && (
        <div id="boutique-scroll-shell" className="fixed inset-0 z-30 overflow-y-auto vf-sheet-glass animate-fade-in">
          <div className="mt-3 max-w-[1440px] mx-auto px-2 sm:px-4 pb-8">
            <div className="glass-surface rounded-[2rem] shadow-2xl">
              {/* MEGAMENU / RESPONSIVE HEADER (zero public sales report) */}
              <Megamenu
                isRtl={isRtl}
                currency={currency}
                setCurrency={setCurrency}
                setLanguage={setLanguage}
                cart={cart}
                setCart={setCart}
                onProductSelect={setSelectedProduct}
                onNavigateToTab={(tab) => {
                  setActiveTab(tab as any);
                  setSelectedCategory(tab === "home" ? "all" : (tab as any));
                  setSelectedSubcategory(null);
                  setSelectedProduct(null);
                  if (tab === "home") {
                    const scroller = document.getElementById("boutique-scroll-shell");
                    if (scroller) scroller.scrollTo({ top: 0, behavior: "smooth" });
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  } else {
                    const el = document.getElementById("main-shop-content");
                    if (el) el.scrollIntoView({ behavior: "smooth" });
                  }
                }}
                onSelectSubcategory={(subId) => {
                  setSelectedSubcategory(subId);
                  setActiveTab("women");
                  setTimeout(() => {
                    const el = document.getElementById("subcategory-showcase");
                    if (el) el.scrollIntoView({ behavior: "smooth" });
                  }, 100);
                }}
                onOpenVirtualTryOn={() => openVirtualTryOn(null)}
                onOpenCartModal={() => setIsCartModalOpen(true)}
                onOpenContactModal={() => setIsContactOpen(true)}
                brandsList={brandsList}
                subcategoryBackgrounds={subcategoryBackgrounds}
                theme={theme}
                onToggleTheme={toggleTheme}
              />

              {/* AMAZING OFFERS FLASH SALE (HOME & SALE VIEWS) */}
              {(activeTab === "home" || activeTab === "sale") && !selectedSubcategory && (
                <AmazingOffers
                  isRtl={isRtl}
                  currency={currency}
                  products={products}
                  onProductSelect={setSelectedProduct}
                  onAddToBag={handleAddToBag}
                  onNotifyMe={setNotifyProduct}
                />
              )}

      {/* MAIN CATALOG SHOP LAYOUT WITH SIDEBAR FILTERS */}
      <div id="main-shop-content" className="max-w-7xl mx-auto px-4 md:px-8 py-12 scroll-mt-20">
        
        {activeTab !== "dashboard" && activeTab !== "analytics" ? (
          selectedSubcategory ? (
            <div className="w-full animate-fade-in">
              <SubcategoryShowcase
                isRtl={isRtl}
                currency={currency}
                subCategoryId={selectedSubcategory}
                backgroundUrl={subcategoryBackgrounds[selectedSubcategory] || ""}
                baseProducts={products}
                onClose={() => setSelectedSubcategory(null)}
                onAddToBag={(p, col, sz) => handleAddToBag(p, col, sz)}
                onProductSelect={setSelectedProduct}
                onNotifyMe={setNotifyProduct}
              />
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            
            {/* LEFT SIDEBAR FILTERS (DESKTOP) */}
            <aside className="hidden lg:block lg:col-span-1 space-y-6 animate-fade-in">
              <div className="bg-white border border-rose-200 p-6 rounded-3xl shadow-sm space-y-6">
                
                {/* Advanced Live Search */}
                <div>
                  <h4 className="font-serif font-bold text-[#4A4A4A] text-sm border-b border-rose-200 pb-2 mb-3 flex items-center gap-1.5">
                    <Search className="w-4 h-4 text-rose-400" />
                    <span>{t("جستجوی هوشمند کالا", "Smart Live Search")}</span>
                  </h4>
                  <div className="relative">
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder={t("جستجوی نام، برند، دسته...", "Search name, brand, tag...")}
                      className="w-full text-xs py-2.5 pl-3 pr-9 border border-rose-200 rounded-xl focus:outline-none focus:border-rose-400 font-medium placeholder-gray-400 bg-rose-50/10 text-right"
                      style={{ direction: isRtl ? "rtl" : "ltr" }}
                    />
                    <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-rose-400 pointer-events-none" />
                    {searchQuery && (
                      <button
                        onClick={() => setSearchQuery("")}
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 font-bold text-xs"
                      >
                        ✕
                      </button>
                    )}
                  </div>
                </div>

                {/* Product Categories */}
                <div>
                  <h4 className="font-serif font-bold text-[#4A4A4A] text-sm border-b border-rose-200 pb-2 mb-3">
                    {t("دسته بندی محصولات", "Product Categories")}
                  </h4>
                  <div className="space-y-2">
                    {[
                      { id: "all", nameFa: "همه کالاها", nameEn: "All Masterpieces" },
                      { id: "women", nameFa: "مد و پوشاک", nameEn: "Fashion & Clothing" },
                      { id: "printing", nameFa: "چاپ روی لباس", nameEn: "Apparel Printing" },
                      { id: "handcrafts", nameFa: "هنر های دستی", nameEn: "Handicrafts" },
                      { id: "brands", nameFa: "کلکسیون برندهای برتر", nameEn: "Elite Brands" },
                      { id: "sale", nameFa: "حراج و آفرهای ویژه", nameEn: "Flash Outlet" }
                    ].map((cat) => (
                      <button
                        key={cat.id}
                        onClick={() => setSelectedCategory(cat.id as any)}
                        className={`w-full text-right py-2 px-3 rounded-xl transition-all font-medium text-xs flex justify-between items-center cursor-pointer ${
                          selectedCategory === cat.id
                            ? "bg-rose-500 text-white font-bold shadow-md"
                            : "text-[#8E767C] hover:bg-rose-100 hover:text-rose-700"
                        }`}
                        style={{ textAlign: isRtl ? "right" : "left" }}
                      >
                        <span>{t(cat.nameFa, cat.nameEn)}</span>
                        {selectedCategory === cat.id && <span className="w-1.5 h-1.5 bg-white rounded-full"></span>}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Price Limit slider */}
                <div className="border-t border-rose-200 pt-4">
                  <div className="flex justify-between items-center mb-2">
                    <h4 className="font-serif font-bold text-[#4A4A4A] text-sm">
                      {t("محدوده قیمت (حداکثر)", "Price Limit (Max)")}
                    </h4>
                    <span className="text-[10px] text-rose-600 font-extrabold bg-rose-50 px-2.5 py-1 rounded-lg border border-rose-100">
                      {currency === "IRT"
                        ? `${((priceRange * 10) / 1000000).toFixed(0)}M ${t("ریال", "Rial")}`
                        : `$${priceRange}`}
                    </span>
                  </div>
                  <input
                    type="range"
                    min={currency === "IRT" ? 1000000 : 10}
                    max={currency === "IRT" ? 20000000 : 400}
                    step={currency === "IRT" ? 500000 : 10}
                    value={priceRange}
                    onChange={(e) => setPriceRange(Number(e.target.value))}
                    className="w-full h-1 bg-rose-100 rounded-lg appearance-none cursor-pointer accent-rose-500"
                  />
                  <div className="flex justify-between text-[10px] text-gray-400 mt-1 font-mono">
                    <span>{currency === "IRT" ? "1M" : "$10"}</span>
                    <span>{currency === "IRT" ? "20M" : "$400"}</span>
                  </div>
                </div>

                {/* Sizing Attribute Filter */}
                <div className="border-t border-rose-200 pt-4">
                  <h4 className="font-serif font-bold text-[#4A4A4A] text-sm mb-3">
                    {t("فیلتر بر اساس سایز", "Filter by Sizing")}
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {["all", "XS", "S", "M", "L", "XL"].map((sz) => (
                      <button
                        key={sz}
                        onClick={() => setSelectedSizeFilter(sz)}
                        className={`text-xs px-3 py-1.5 rounded-lg border font-medium font-sans transition-all cursor-pointer ${
                          selectedSizeFilter === sz
                            ? "bg-rose-500 text-white border-rose-500 font-bold"
                            : "bg-white border-rose-200 text-[#8E767C] hover:bg-rose-100 hover:text-rose-700"
                        }`}
                      >
                        {sz.toUpperCase()}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Brand Selector */}
                <div className="border-t border-rose-200 pt-4">
                  <h4 className="font-serif font-bold text-[#4A4A4A] text-sm mb-3">
                    {t("انتخاب برند طراح", "Select Designer Brand")}
                  </h4>
                  <div className="space-y-2">
                    {[
                      { id: "all", nameFa: "همه برندها", nameEn: "All Designers" },
                      { id: "gucci", nameFa: "گوچی (Gucci)", nameEn: "Gucci" },
                      { id: "chanel", nameFa: "شنل (Chanel)", nameEn: "Chanel" },
                      { id: "dior", nameFa: "دیور (Dior)", nameEn: "Dior" }
                    ].map((b) => (
                      <button
                        key={b.id}
                        onClick={() => setSelectedBrandFilter(b.id)}
                        className={`w-full py-1.5 px-2 rounded-lg transition-all text-xs flex justify-between items-center cursor-pointer ${
                          selectedBrandFilter === b.id
                            ? "text-rose-600 font-bold bg-rose-50"
                            : "text-[#8E767C] hover:text-rose-500"
                        }`}
                        style={{ textAlign: isRtl ? "right" : "left" }}
                      >
                        <span>{t(b.nameFa, b.nameEn)}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Advanced Toggles */}
                <div className="border-t border-rose-200 pt-4 space-y-3">
                  <h4 className="font-serif font-bold text-[#4A4A4A] text-sm mb-1.5">
                    {t("وضعیت موجودی و پیشنهادها", "Availability & Special Deals")}
                  </h4>
                  <label className="flex items-center gap-2 cursor-pointer text-xs text-[#8E767C] hover:text-rose-700 transition-colors">
                    <input
                      type="checkbox"
                      checked={onlyInStock}
                      onChange={(e) => setOnlyInStock(e.target.checked)}
                      className="w-4 h-4 rounded border-rose-200 text-rose-500 focus:ring-rose-400 accent-rose-500 cursor-pointer"
                    />
                    <span className="font-medium">{t("فقط کالاهای موجود در انبار", "Only Available Items")}</span>
                  </label>
                  <label className="flex items-center gap-2 cursor-pointer text-xs text-[#8E767C] hover:text-rose-700 transition-colors">
                    <input
                      type="checkbox"
                      checked={onlyAmazingOffers}
                      onChange={(e) => setOnlyAmazingOffers(e.target.checked)}
                      className="w-4 h-4 rounded border-rose-200 text-rose-500 focus:ring-rose-400 accent-rose-500 cursor-pointer"
                    />
                    <span className="font-medium">{t("فقط حراج‌های شگفت‌انگیز", "Only Amazing Offers")}</span>
                  </label>
                </div>

                {/* Reset Button */}
                {(searchQuery !== "" || selectedCategory !== "all" || selectedSizeFilter !== "all" || selectedBrandFilter !== "all" || onlyInStock || onlyAmazingOffers || (priceRange !== (currency === "IRT" ? 20000000 : 400))) && (
                  <button
                    onClick={() => {
                      setSearchQuery("");
                      setSelectedCategory("all");
                      setSelectedSizeFilter("all");
                      setSelectedBrandFilter("all");
                      setOnlyInStock(false);
                      setOnlyAmazingOffers(false);
                      setPriceRange(currency === "IRT" ? 20000000 : 400);
                    }}
                    className="w-full py-2.5 px-4 rounded-xl text-xs bg-rose-50 hover:bg-rose-100/70 text-rose-600 transition-all font-extrabold border border-rose-100 hover:border-rose-200 cursor-pointer flex items-center justify-center gap-1.5 shadow-sm"
                  >
                    <span>🔄</span>
                    <span>{t("حذف تمام فیلترها", "Clear All Filters")}</span>
                  </button>
                )}
              </div>
            </aside>

            {/* PRODUCT CATALOG GRID */}
            <main className="lg:col-span-3 space-y-8" id="product-catalog-section">
              <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4 pb-4 border-b border-gray-100">
                <div>
                  <h3 className="font-serif text-xl font-bold text-gray-900">
                    {t("تمامی محصولات بانوان و کالکشن لوکس", "All Women's Products & Curated Catalog")}
                  </h3>
                  <span className="text-xs text-gray-400">
                    {filteredProducts.length} {t("محصول لاکچری موجود", "Luxury items matched")}
                  </span>
                </div>

                {/* Advanced AJAX Sorting & Mobile Filters Trigger */}
                <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 self-stretch sm:self-auto justify-between sm:justify-end">
                  {/* Mobile Filters trigger button (hidden on desktop) */}
                  <button
                    onClick={() => setIsMobileFiltersOpen(true)}
                    className="lg:hidden flex items-center gap-1.5 px-3 py-2 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-600 font-bold hover:bg-rose-100 transition-all cursor-pointer shadow-sm active:scale-95"
                    aria-label={t("فیلترهای پیشرفته محصولات", "Advanced Product Filters")}
                  >
                    <SlidersHorizontal className="w-3.5 h-3.5" />
                    <span>{t("فیلترهای پیشرفته", "Filters")}</span>
                    {hasActiveFilters && (
                      <span className="w-1.5 h-1.5 rounded-full bg-rose-600 animate-ping"></span>
                    )}
                  </button>

                  <div className="flex items-center gap-2 min-w-0">
                    <span className="text-xs text-gray-500 flex items-center gap-1 font-medium whitespace-nowrap">
                      <ArrowUpDown className="w-3.5 h-3.5 text-rose-400 shrink-0" />
                      {t("مرتب‌سازی:", "Sort by:")}
                    </span>
                    <select
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value as any)}
                      className="text-xs bg-white border border-rose-200 text-[#4A4A4A] rounded-xl px-2.5 py-2 focus:outline-none focus:ring-1 focus:ring-rose-300 font-bold cursor-pointer shadow-sm transition-all hover:border-rose-300 max-w-full"
                    >
                      <option value="default">{t("پیش‌فرض کلکسیون", "Default Masterworks")}</option>
                      <option value="priceAsc">{t("قیمت: صعودی (ارزان‌ترین)", "Price: Low to High")}</option>
                      <option value="priceDesc">{t("قیمت: نزولی (گران‌ترین)", "Price: High to Low")}</option>
                      <option value="rating">{t("محبوب‌ترین (امتیاز بالا)", "Popularity & Rating")}</option>
                      <option value="stock">{t("تعداد رو به اتمام (کمیاب)", "Scarcity & Low Stock")}</option>
                    </select>
                  </div>
                </div>
              </div>


              {/* Active Filter Badges */}
              {hasActiveFilters && (
                <div className="flex flex-wrap gap-2 items-center bg-white/60 p-3 rounded-2xl border border-rose-100/50 shadow-sm animate-fade-in">
                  <span className="text-xs text-[#8E767C] font-bold">{t("فیلترهای فعال:", "Active filters:")}</span>
                  {searchQuery && (
                    <span className="inline-flex items-center gap-1 bg-rose-50 text-rose-600 px-2.5 py-1 rounded-lg text-xs font-bold border border-rose-100 animate-scale-in">
                      <span>{t("جستجو:", "Search:")} "{searchQuery}"</span>
                      <button onClick={() => setSearchQuery("")} className="hover:text-rose-800 font-extrabold ml-1 cursor-pointer">✕</button>
                    </span>
                  )}
                  {selectedCategory !== "all" && (
                    <span className="inline-flex items-center gap-1 bg-rose-50 text-rose-600 px-2.5 py-1 rounded-lg text-xs font-bold border border-rose-100 animate-scale-in">
                      <span>{t("دسته:", "Category:")} {t(
                        selectedCategory === "women" ? "مد و پوشاک" : selectedCategory === "printing" ? "چاپ روی لباس" : selectedCategory === "handcrafts" ? "هنر های دستی" : selectedCategory === "brands" ? "برندها" : "حراج و تخفیف",
                        selectedCategory.toUpperCase()
                      )}</span>
                      <button onClick={() => setSelectedCategory("all")} className="hover:text-rose-800 font-extrabold ml-1 cursor-pointer">✕</button>
                    </span>
                  )}
                  {selectedSizeFilter !== "all" && (
                    <span className="inline-flex items-center gap-1 bg-rose-50 text-rose-600 px-2.5 py-1 rounded-lg text-xs font-bold border border-rose-100 animate-scale-in">
                      <span>{t("سایز:", "Size:")} {selectedSizeFilter}</span>
                      <button onClick={() => setSelectedSizeFilter("all")} className="hover:text-rose-800 font-extrabold ml-1 cursor-pointer">✕</button>
                    </span>
                  )}
                  {selectedBrandFilter !== "all" && (
                    <span className="inline-flex items-center gap-1 bg-rose-50 text-rose-600 px-2.5 py-1 rounded-lg text-xs font-bold border border-rose-100 animate-scale-in">
                      <span>{t("برند:", "Brand:")} {selectedBrandFilter.toUpperCase()}</span>
                      <button onClick={() => setSelectedBrandFilter("all")} className="hover:text-rose-800 font-extrabold ml-1 cursor-pointer">✕</button>
                    </span>
                  )}
                  {onlyInStock && (
                    <span className="inline-flex items-center gap-1 bg-rose-50 text-rose-600 px-2.5 py-1 rounded-lg text-xs font-bold border border-rose-100 animate-scale-in">
                      <span>{t("فقط کالاهای موجود", "In Stock Only")}</span>
                      <button onClick={() => setOnlyInStock(false)} className="hover:text-rose-800 font-extrabold ml-1 cursor-pointer">✕</button>
                    </span>
                  )}
                  {onlyAmazingOffers && (
                    <span className="inline-flex items-center gap-1 bg-rose-50 text-rose-600 px-2.5 py-1 rounded-lg text-xs font-bold border border-rose-100 animate-scale-in">
                      <span>{t("حراج شگفت‌انگیز", "Amazing Offer")}</span>
                      <button onClick={() => setOnlyAmazingOffers(false)} className="hover:text-rose-800 font-extrabold ml-1 cursor-pointer">✕</button>
                    </span>
                  )}
                  {(priceRange !== (currency === "IRT" ? 20000000 : 400)) && (
                    <span className="inline-flex items-center gap-1 bg-rose-50 text-rose-600 px-2.5 py-1 rounded-lg text-xs font-bold border border-rose-100 animate-scale-in">
                      <span>{t("حداکثر قیمت:", "Max Price:")} {currency === "IRT" ? `${((priceRange * 10) / 1000000).toFixed(0)}M ریال` : `$${priceRange}`}</span>
                      <button onClick={() => setPriceRange(currency === "IRT" ? 20000000 : 400)} className="hover:text-rose-800 font-extrabold ml-1 cursor-pointer">✕</button>
                    </span>
                  )}
                  <button
                    onClick={() => {
                      setSearchQuery("");
                      setSelectedCategory("all");
                      setSelectedSizeFilter("all");
                      setSelectedBrandFilter("all");
                      setOnlyInStock(false);
                      setOnlyAmazingOffers(false);
                      setPriceRange(currency === "IRT" ? 20000000 : 400);
                    }}
                    className="text-xs text-rose-500 hover:text-rose-700 font-extrabold underline underline-offset-2 ml-2 cursor-pointer transition-colors"
                  >
                    {t("حذف همه فیلترها", "Reset All")}
                  </button>
                </div>
              )}

              {/* Grid wrapper with simulated instantaneous AJAX updating states */}
              <div className="relative min-h-[300px]">
                {isFiltering && (
                  <div className="absolute inset-0 z-20 flex items-center justify-center bg-white/20 backdrop-blur-[1px] rounded-3xl transition-all duration-300">
                    <div className="bg-white/95 px-5 py-3 rounded-2xl border border-rose-200/60 shadow-xl flex items-center gap-3 animate-bounce">
                      <RefreshCw className="w-4 h-4 text-rose-500 animate-spin" />
                      <span className="text-xs font-extrabold text-rose-600 font-sans tracking-wide">
                        {t("در حال بروزرسانی محصولات...", "Updating catalog...")}
                      </span>
                    </div>
                  </div>
                )}

                <div className={`transition-all duration-300 ${isFiltering ? "opacity-40 blur-[2px] scale-[0.99] pointer-events-none" : "opacity-100 blur-0"}`}>
                  {filteredProducts.length === 0 ? (
                    <div className="text-center py-20 bg-gray-50 rounded-3xl border border-gray-100">
                      <ShoppingBag className="w-12 h-12 text-gray-300 mx-auto mb-3" />
                      <p className="text-gray-500 font-medium">
                        {t("محصولی با مشخصات فیلتر شده یافت نشد.", "No matching masterwork found for these filters.")}
                      </p>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                  {filteredProducts.map((p) => (
                    <div
                      key={p.id}
                      className="group product-card-depth p-4 flex flex-col justify-between"
                    >
                      <div>
                        {/* Image Frame */}
                        <div className="product-card-media aspect-[4/5] mb-4 cursor-pointer" onClick={() => setSelectedProduct(p)}>
                          <img
                            src={p.image}
                            alt={p.nameFa}
                            loading="lazy"
                            decoding="async"
                            className={`product-card-img w-full h-full object-cover ${p.stockCount === 0 ? "grayscale opacity-80" : ""}`}
                            referrerPolicy="no-referrer"
                          />
                          {p.stockCount === 0 && (
                            <div className="absolute inset-0 bg-black/35 backdrop-blur-[2px] flex items-center justify-center z-10">
                              <span className="bg-white/20 backdrop-blur-md text-white text-xs font-black px-4 py-2 rounded-[6px] border border-white/40 tracking-wide">
                                {t("اتمام موجودی", "SOLD OUT")}
                              </span>
                            </div>
                          )}
                          <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center z-10">
                            <button className="product-card-quickview bg-white/30 hover:bg-white/45 backdrop-blur-xl text-stone-900 text-xs font-bold py-2.5 px-4 border border-white/60 flex items-center gap-1.5 shadow-lg cursor-pointer">
                              <Eye className="w-4 h-4 text-stone-900" />
                              <span>{t("نمایش جزییات", "Quick View")}</span>
                            </button>
                          </div>
                          
                          {/* Rating Seal */}
                          <div className="product-card-float absolute bottom-2.5 left-2.5 z-10 bg-white/28 backdrop-blur-md px-2 py-0.5 border border-white/45 text-[9px] font-bold text-stone-900 flex items-center gap-0.5">
                            <Star className="w-3 h-3 fill-stone-800 stroke-stone-800" />
                            <span>{p.rating}</span>
                          </div>
                        </div>

                        {/* Brand */}
                        <span className="text-[10px] uppercase font-bold text-stone-500 tracking-wider">
                          {t(p.brandFa, p.brandEn)}
                        </span>

                        {/* Name */}
                        <h4 className="font-serif font-bold text-stone-900 mt-1 opacity-90 group-hover:opacity-100 transition-opacity cursor-pointer" onClick={() => setSelectedProduct(p)}>
                          {t(p.nameFa, p.nameEn)}
                        </h4>

                        {p.stockCount === 0 && (
                          <div className="out-of-stock-label mt-2 inline-flex items-center gap-1.5 text-[11px] font-extrabold text-red-600 bg-red-500/10 border border-red-500/40 px-2.5 py-1 rounded-[6px]">
                            <span className="w-1.5 h-1.5 rounded-full bg-red-500 inline-block" />
                            <span>{t("اتمام موجودی", "Out of Stock")}</span>
                          </div>
                        )}
                      </div>

                      {/* Pricing Footer */}
                      <div className="mt-4 pt-3 border-t border-white/35 flex flex-wrap justify-between items-center gap-2">
                        <div className="min-w-0">
                          <span className="text-xs text-stone-500 line-through block">
                            {currency === "IRT"
                              ? `${(p.originalPriceIrt * 10).toLocaleString("fa-IR")} ریال`
                              : `$${p.originalPriceUsd}`}
                          </span>
                          <span className="font-sans font-black text-sm text-stone-900 leading-none">
                            {currency === "IRT"
                              ? `${(p.priceIrt * 10).toLocaleString("fa-IR")} ریال`
                              : `$${p.priceUsd}`}
                          </span>
                        </div>

                        <div className="flex items-center gap-1.5 shrink-0">
                          {p.stockCount === 0 ? (
                            <button
                              onClick={() => setNotifyProduct(p)}
                              className="bg-red-600 hover:bg-red-700 text-white text-[11px] font-extrabold px-3 py-1.5 rounded-[6px] border border-red-500/60 transition-colors cursor-pointer flex items-center gap-1 whitespace-nowrap"
                            >
                              <Bell className="w-3.5 h-3.5 shrink-0" />
                              <span>{t("به من اطلاع بده", "Notify Me")}</span>
                            </button>
                          ) : (
                            <button
                              onClick={() => handleAddToBag(p, p.colors[0].hex, p.sizes[0] || "M")}
                              className="w-9 h-9 flex items-center justify-center bg-white/22 hover:bg-white/42 backdrop-blur-md text-stone-900 border border-white/45 rounded-[6px] transition-colors cursor-pointer shrink-0"
                              title={t("افزودن سریع", "Add to Bag")}
                              aria-label={t("افزودن سریع", "Add to Bag")}
                            >
                              <ShoppingBag className="w-4 h-4 shrink-0" />
                            </button>
                          )}
                        </div>
                      </div>

                    </div>
                  ))}
                </div>
              )}
                </div>
              </div>
            </main>

          </div>
          )
        ) : activeTab === "dashboard" ? (
          /* USER CONSOLE DASHBOARD VIEW */
          <UserDashboard
            isRtl={isRtl}
            currency={currency}
            wallet={wallet}
            setWallet={setWallet}
            orders={orders}
            setOrders={setOrders}
            shippingCosts={shippingCosts}
            setShippingCosts={setShippingCosts}
            subcategoryBackgrounds={subcategoryBackgrounds}
            setSubcategoryBackgrounds={setSubcategoryBackgrounds}
            brandsList={brandsList}
            setBrandsList={setBrandsList}
            restockAlerts={restockAlerts}
            notifications={notifications}
            onSimulateRestock={handleSimulateRestock}
            onMarkNotificationsRead={handleMarkNotificationsRead}
          />
        ) : (
          /* MARKET BI REPORT VIEW */
          <AnalyticsPanel
            isRtl={isRtl}
            currency={currency}
          />
        )}

      </div>

              {/* TRUST SEALS / FOOTER */}
              <footer className="rounded-b-[2rem] bg-white/60 text-stone-800 pt-10 sm:pt-14 pb-8 sm:pb-10 px-4 sm:px-6 md:px-8 border-t border-white/60 animate-fade-in">
                <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-8 sm:mb-10">
                  <div className="space-y-4">
                    <h4 className="font-serif text-xl font-black tracking-wider text-stone-900">BOUTIQUE SAGHAR</h4>
                    <p className="text-xs text-stone-600 leading-relaxed">
                      {t(
                        "بوتیک آنلاین ساغر با کالکشن‌های لوکس پوشاک، چاپ سفارشی، هنرهای دستی، پرداخت امن و کش‌بک ۱۰ درصدی.",
                        "Boutique Saghar featuring luxury fashion, custom printing, handcrafts, secure checkout, and 10% cashback."
                      )}
                    </p>
                  </div>
                  <div className="space-y-3">
                    <h5 className="font-bold text-sm text-stone-900">{t("خدمات مشتریان لوکس", "Boutique Services")}</h5>
                    <ul className="space-y-1.5 text-xs text-stone-600">
                      <li>
                        <button type="button" onClick={() => setActiveTab("dashboard")} className="hover:text-stone-900 transition-colors cursor-pointer">
                          {t("پیگیری و وضعیت سفارش", "Order Tracking")}
                        </button>
                      </li>
                      <li>
                        <button type="button" onClick={() => setIsContactOpen(true)} className="hover:text-stone-900 transition-colors cursor-pointer">
                          {t("شعب حضوری و گالری کرج", "Karaj Gallery Location")}
                        </button>
                      </li>
                    </ul>
                  </div>
                  <div className="space-y-3">
                    <h5 className="font-bold text-sm text-stone-900">{t("دسته‌بندی‌های ویژه", "Featured Collections")}</h5>
                    <ul className="space-y-1.5 text-xs text-stone-600">
                      <li><button type="button" onClick={() => { setActiveTab("women"); setSelectedCategory("women"); setSelectedSubcategory(null); }} className="hover:text-stone-900 cursor-pointer">{t("مد و پوشاک", "Women's Fashion")}</button></li>
                      <li><button type="button" onClick={() => { setActiveTab("printing"); setSelectedCategory("printing"); setSelectedSubcategory(null); }} className="hover:text-stone-900 cursor-pointer">{t("چاپ روی لباس", "Apparel Printing")}</button></li>
                      <li><button type="button" onClick={() => { setActiveTab("handcrafts"); setSelectedCategory("handcrafts"); setSelectedSubcategory(null); }} className="hover:text-stone-900 cursor-pointer">{t("هنر های دستی", "Handicrafts")}</button></li>
                      <li><button type="button" onClick={() => { setActiveTab("sale"); setSelectedCategory("sale"); setSelectedSubcategory(null); }} className="hover:text-stone-900 cursor-pointer">{t("فروش ویژه", "Flash Sale")}</button></li>
                    </ul>
                  </div>
                  <div className="space-y-4">
                    <h5 className="font-bold text-sm text-stone-900">{t("نمادهای اعتماد الکترونیکی", "Trust Seals")}</h5>
                    <div className="flex gap-3">
                      <div className="glass rounded-2xl p-3 flex flex-col items-center justify-center text-center w-24 h-24">
                        <span className="text-2xl">🛡️</span>
                        <span className="text-[8px] text-stone-700 font-bold block mt-1.5 uppercase tracking-wide">E-NAMAD</span>
                        <span className="text-[7px] text-emerald-700 font-bold mt-0.5 uppercase">★★★★★</span>
                      </div>
                      <div className="glass rounded-2xl p-3 flex flex-col items-center justify-center text-center w-24 h-24">
                        <span className="text-2xl">📝</span>
                        <span className="text-[8px] text-stone-700 font-bold block mt-1.5 uppercase tracking-wide">SAMANDEHI</span>
                        <span className="text-[7px] text-emerald-700 font-bold mt-0.5 uppercase">APPROVED</span>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="max-w-7xl mx-auto pt-6 border-t border-white/50 text-center sm:text-start flex flex-col sm:flex-row justify-between items-center text-[10px] sm:text-[11px] text-stone-500 gap-2">
                  <p>© {new Date().getFullYear()} Boutique Saghar · VirtualFit. {t("تمامی حقوق محفوظ است.", "All rights reserved.")}</p>
                  <p>{t("خیابان اصلی گوهردشت ، بین خیابان 10 و 11 شرقی ، بوتیک ساغر", "Gohardasht Main St, between 10th & 11th East, Boutique Saghar, Karaj")}</p>
                </div>
              </footer>
            </div>
          </div>
        </div>
      )}

      {/* QUICK VIEW DETAILS MODAL */}
      {selectedProduct && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[110] flex items-center justify-center p-4 animate-fade-in text-xs text-gray-800">
          <div className="bg-white rounded-3xl shadow-2xl max-w-2xl w-full overflow-hidden border border-gray-100 flex flex-col md:flex-row relative">
            
            {/* Close trigger */}
            <button
              onClick={() => setSelectedProduct(null)}
              className="absolute top-4 right-4 p-2 bg-white/80 hover:bg-rose-500 hover:text-white text-gray-500 rounded-full transition-all z-20 cursor-pointer shadow-sm"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Product image side */}
            <div className="w-full md:w-1/2 bg-gray-50 relative aspect-[4/5] md:aspect-auto">
              <img
                src={selectedProduct.image}
                alt={selectedProduct.nameFa}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* Information side */}
            <div className="w-full md:w-1/2 p-6 md:p-8 flex flex-col justify-between">
              <div className="space-y-4">
                <div>
                  <span className="text-[10px] uppercase font-bold text-rose-500 tracking-wider block">
                    {t(selectedProduct.brandFa, selectedProduct.brandEn)}
                  </span>
                  <h3 className="font-serif text-xl font-bold text-gray-900 mt-1">
                    {t(selectedProduct.nameFa, selectedProduct.nameEn)}
                  </h3>
                </div>

                <div className="flex items-baseline gap-2">
                  <span className="text-base font-black text-gray-900">
                    {currency === "IRT"
                      ? `${(selectedProduct.priceIrt * 10).toLocaleString("fa-IR")} ریال`
                      : `$${selectedProduct.priceUsd}`}
                  </span>
                  <span className="text-xs text-gray-400 line-through">
                    {currency === "IRT"
                      ? `${(selectedProduct.originalPriceIrt * 10).toLocaleString("fa-IR")} ریال`
                      : `$${selectedProduct.originalPriceUsd}`}
                  </span>
                </div>

                <p className="text-gray-500 leading-relaxed font-light">
                  {t(selectedProduct.descriptionFa, selectedProduct.descriptionEn)}
                </p>

                {/* Sizing Attribute choose */}
                <div>
                  <span className="text-[10px] text-gray-400 block mb-1.5 font-bold uppercase">{t("سایزبندی (Size):", "Select Sizing:")}</span>
                  <div className="flex gap-2">
                    {selectedProduct.sizes.map((sz) => (
                      <button
                        key={sz}
                        onClick={() => setQuickViewSize(sz)}
                        className={`font-sans font-medium text-xs px-3 py-1.5 rounded-lg border transition-all cursor-pointer ${
                          quickViewSize === sz
                            ? "bg-rose-500 text-white border-rose-500 font-bold"
                            : "bg-gray-50 border-gray-100 text-gray-600 hover:bg-rose-50"
                        }`}
                      >
                        {sz}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Color choose */}
                <div>
                  <span className="text-[10px] text-gray-400 block mb-1.5 font-bold uppercase">{t("رنگ بندی (Colors):", "Select Color:")}</span>
                  <div className="flex gap-2">
                    {selectedProduct.colors.map((c) => (
                      <button
                        key={c.hex}
                        onClick={() => setQuickViewColor(c.hex)}
                        className={`w-7 h-7 rounded-full border shadow-sm transition-transform cursor-pointer relative ${
                          quickViewColor === c.hex ? "scale-110 ring-2 ring-rose-400" : "hover:scale-105"
                        }`}
                        style={{ backgroundColor: c.hex }}
                        title={t(c.nameFa, c.nameEn)}
                      />
                    ))}
                  </div>
                </div>

                {/* Scarcity alert */}
                <div className="p-3 bg-rose-50/50 rounded-xl border border-rose-100/50 flex justify-between items-center">
                  <span className="text-[10px] text-rose-700 font-bold">
                    {selectedProduct.stockCount === 0 ? (
                      <span className="text-red-600 font-black">⚠️ {t("اتمام موجودی در انبار", "Out of Stock")}</span>
                    ) : (
                      `⚠️ ${t(`فقط ${selectedProduct.stockCount} عدد در انبار باقی مانده!`, `Only ${selectedProduct.stockCount} items left in store!`)}`
                    )}
                  </span>
                  <span className="text-[10px] text-gray-400">{t("ارسال فوری اکسپرس", "Express Courier dispatch ready")}</span>
                </div>

                {/* Calibrated Smart Style Check (Gemini Decision 2) */}
                <StyleDecisionCheck product={selectedProduct} isRtl={isRtl} />
              </div>

              {/* Add to bag / Notify Me actions */}
              <div className="mt-6 flex flex-col gap-2">
                {selectedProduct.stockCount === 0 ? (
                  <button
                    onClick={() => {
                      const target = selectedProduct;
                      setSelectedProduct(null);
                      setNotifyProduct(target);
                    }}
                    className="w-full font-bold py-3 rounded-xl transition-all cursor-pointer bg-rose-500 hover:bg-rose-600 text-white flex items-center justify-center gap-2 shadow-md shadow-rose-200"
                  >
                    <Bell className="w-4 h-4" />
                    <span>{t("به من اطلاع بده (در صورت موجود شدن)", "Notify Me When Available")}</span>
                  </button>
                ) : (
                  <button
                    onClick={() => {
                      handleAddToBag(selectedProduct, quickViewColor, quickViewSize);
                      setSelectedProduct(null);
                    }}
                    className="w-full font-bold py-3 rounded-xl transition-all cursor-pointer bg-rose-500 hover:bg-rose-600 text-white"
                  >
                    {t("افزودن به سبد خرید", "Add to Bag")}
                  </button>
                )}
              </div>

            </div>

          </div>
        </div>
      )}

      {/* BACK-IN-STOCK "NOTIFY ME" EMAIL MODAL */}
      {notifyProduct && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[120] flex items-center justify-center p-4 animate-fade-in text-xs text-gray-800">
          <div className="bg-white/95 backdrop-blur-xl rounded-3xl shadow-2xl max-w-md w-full overflow-hidden border border-rose-200/70 p-6 space-y-5 relative">
            <button
              onClick={() => {
                setNotifyProduct(null);
                setNotifyEmail("");
                setNotifyError(null);
              }}
              className="absolute top-4 left-4 p-2 bg-rose-50 hover:bg-rose-500 hover:text-white text-rose-500 rounded-full transition-all cursor-pointer"
              aria-label={t("بستن", "Close")}
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-2xl bg-rose-100/80 border border-rose-200 flex items-center justify-center text-rose-600 shrink-0 backdrop-blur-md">
                <Bell className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-serif font-bold text-base text-gray-900">
                  {t("اطلاع از بازگشت موجودی", "Back-in-Stock Alert")}
                </h4>
                <p className="text-[11px] text-gray-500">
                  {t("ایمیل شما ثبت شده و پس از شارژ انبار اطلاع‌رسانی می‌شود.", "We'll simulate an email notification once restocked.")}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 p-3 bg-rose-50/60 rounded-2xl border border-rose-100">
              <img
                src={notifyProduct.image}
                alt={t(notifyProduct.nameFa, notifyProduct.nameEn)}
                loading="lazy"
                decoding="async"
                className="w-14 h-14 object-cover rounded-xl shrink-0"
                referrerPolicy="no-referrer"
              />
              <div className="min-w-0">
                <span className="text-[10px] font-bold text-rose-500 block">
                  {t(notifyProduct.brandFa, notifyProduct.brandEn)}
                </span>
                <h5 className="font-bold text-gray-900 text-xs truncate">
                  {t(notifyProduct.nameFa, notifyProduct.nameEn)}
                </h5>
                <span className="text-[10px] text-red-600 font-bold">
                  {t("در حال حاضر ناموجود", "Currently Sold Out")}
                </span>
              </div>
            </div>

            <form onSubmit={handleNotifySubmit} className="space-y-3">
              <div>
                <label className="block text-[11px] font-bold text-gray-700 mb-1.5">
                  {t("آدرس ایمیل شما:", "Your Email Address:")}
                </label>
                <div className="relative">
                  <input
                    type="email"
                    required
                    value={notifyEmail}
                    onChange={(e) => {
                      setNotifyEmail(e.target.value);
                      setNotifyError(null);
                    }}
                    placeholder="example@email.com"
                    dir="ltr"
                    className="w-full bg-white border border-rose-200 rounded-xl py-2.5 pl-9 pr-3 text-xs focus:outline-none focus:ring-2 focus:ring-rose-300 focus:border-rose-400 font-sans"
                  />
                  <Mail className="w-4 h-4 text-rose-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>
                {notifyError && (
                  <p className="text-[10px] text-red-600 mt-1 font-bold">{notifyError}</p>
                )}
              </div>

              <button
                type="submit"
                className="w-full bg-rose-500 hover:bg-rose-600 text-white font-bold py-3 rounded-xl transition-all cursor-pointer flex items-center justify-center gap-2 shadow-md shadow-rose-200"
              >
                <Bell className="w-4 h-4" />
                <span>{t("ثبت درخواست و دریافت ایمیل", "Notify Me When Restocked")}</span>
              </button>
            </form>
          </div>
        </div>
      )}

      {/* SHOPPING CART VIEW MODAL */}
      {isCartModalOpen && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[110] flex items-center justify-center p-4 animate-fade-in text-xs text-gray-800">
          <div className="bg-white rounded-3xl shadow-2xl max-w-md w-full overflow-hidden border border-gray-100 flex flex-col justify-between h-[500px]">
            
            {/* Header */}
            <div className="p-4 bg-gray-50 border-b border-gray-100 flex justify-between items-center">
              <div className="flex items-center gap-1.5">
                <ShoppingBag className="w-5 h-5 text-rose-500" />
                <h4 className="font-serif font-bold text-sm text-gray-900">{t("سبد خرید شما", "Shopping Bag")}</h4>
              </div>
              <button onClick={() => setIsCartModalOpen(false)} className="text-gray-400 hover:text-gray-600 font-bold cursor-pointer">✕</button>
            </div>

            {/* Content Thread list */}
            <div className="flex-1 overflow-y-auto p-5 space-y-4">
              {cart.length === 0 ? (
                <div className="text-center py-20 text-gray-400 space-y-2">
                  <ShoppingBag className="w-12 h-12 text-gray-200 mx-auto animate-bounce" />
                  <p>{t("سبد خرید شما در حال حاضر خالی است.", "Your luxury bag is empty.")}</p>
                </div>
              ) : (
                cart.map((item, idx) => (
                  <div key={idx} className="flex gap-3 pb-3 border-b border-gray-100 last:border-none">
                    <img
                      src={item.product.image}
                      alt={item.product.nameFa}
                      loading="lazy"
                      decoding="async"
                      className="w-14 h-14 object-cover rounded-xl"
                      referrerPolicy="no-referrer"
                    />
                    <div className="flex-1 min-w-0 space-y-1">
                      <h5 className="font-bold text-gray-900 text-xs truncate">
                        {t(item.product.nameFa, item.product.nameEn)}
                      </h5>
                      <div className="flex flex-wrap gap-2 text-[10px] text-gray-400">
                        <span>{t("سایز:", "Size:")} <strong className="font-sans font-medium text-gray-700">{item.selectedSize}</strong></span>
                        <span>•</span>
                        <span className="flex items-center gap-1">
                          {t("رنگ:", "Color:")}
                          <span className="w-2.5 h-2.5 rounded-full border border-gray-200 block" style={{ backgroundColor: item.selectedColor }} />
                        </span>
                        <span>•</span>
                        <span>{t("تعداد:", "Qty:")} <strong className="font-sans font-medium text-gray-700">{item.quantity}</strong></span>
                      </div>
                      
                      <span className="text-rose-500 font-sans font-bold block">
                        {currency === "IRT"
                          ? `${((item.product.priceIrt * item.quantity) * 10).toLocaleString("fa-IR")} ریال`
                          : `$${Math.round(item.product.priceUsd * item.quantity)}`}
                      </span>
                    </div>

                    <button
                      onClick={() => handleRemoveFromCart(item.product.id, item.selectedColor, item.selectedSize)}
                      className="p-1.5 text-gray-300 hover:text-rose-500 rounded-lg hover:bg-rose-50 transition-colors self-center cursor-pointer"
                      title={t("حذف کالا", "Delete")}
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                ))
              )}
            </div>

            {/* Summary Payout Trigger */}
            {cart.length > 0 && (
              <div className="p-5 bg-gray-50 border-t border-gray-100 space-y-4">
                {/* SHIPPING SELECTION DESIGN */}
                <div className="bg-white border border-rose-200/60 rounded-2xl p-3 space-y-2.5 shadow-sm">
                  <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider block">{t("روش ارسال مرسوله:", "Shipping Method:")}</span>
                  <div className="grid grid-cols-2 gap-2">
                    {/* Post option */}
                    <button
                      onClick={() => setShippingMethod("post")}
                      className={`p-2.5 rounded-xl border flex flex-col items-center gap-1.5 transition-all text-center cursor-pointer ${
                        shippingMethod === "post"
                          ? "border-rose-500 bg-rose-50/40 text-rose-700 shadow-xs"
                          : "border-gray-100 bg-gray-50/50 hover:bg-gray-100/50 text-gray-500"
                      }`}
                    >
                      <div className="flex items-center gap-1.5">
                        <svg className="w-6 h-6 shrink-0 rounded-xl overflow-hidden" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <defs>
                            <linearGradient id="postGlassBg" x1="0%" y1="0%" x2="100%" y2="100%">
                              <stop offset="0%" stopColor="#FFF1F2" stopOpacity="0.85" />
                              <stop offset="100%" stopColor="#FFE4E6" stopOpacity="0.45" />
                            </linearGradient>
                            <linearGradient id="postLogoGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                              <stop offset="0%" stopColor="#F43F5E" />
                              <stop offset="100%" stopColor="#BE123C" />
                            </linearGradient>
                          </defs>
                          <rect width="64" height="64" rx="16" fill="url(#postGlassBg)" stroke="#FDA4AF" strokeWidth="1.2" />
                          <circle cx="32" cy="32" r="26" stroke="#FECDD3" strokeWidth="0.8" fill="rgba(255, 241, 242, 0.2)" />
                          <circle cx="32" cy="32" r="22" stroke="url(#postLogoGrad)" strokeWidth="1.2" fill="none" />
                          <path d="M22 26 L42 26 L36 34 L28 34 Z" fill="url(#postLogoGrad)" />
                          <path d="M20 38 L44 38 L38 46 L26 46 Z" fill="url(#postLogoGrad)" />
                          <circle cx="32" cy="18" r="3" fill="url(#postLogoGrad)" />
                          <path d="M26 18 H38" stroke="url(#postLogoGrad)" strokeWidth="2.2" strokeLinecap="round" />
                          <path d="M4 4 Q32 14 60 4" stroke="#FFFFFF" strokeWidth="1.2" strokeLinecap="round" opacity="0.55" />
                        </svg>
                        <span className="font-bold text-[10px]">{t("پست پیشتاز ایران", "Iran Post")}</span>
                      </div>
                      <span className="text-[9px] font-sans font-extrabold text-rose-600">
                        {currency === "IRT"
                          ? `${(shippingCosts.post * 10).toLocaleString("fa-IR")} ریال`
                          : `$${Math.round(shippingCosts.post / 50000)}`}
                      </span>
                    </button>

                    {/* Tipax option */}
                    <button
                      onClick={() => setShippingMethod("tipax")}
                      className={`p-2.5 rounded-xl border flex flex-col items-center gap-1.5 transition-all text-center cursor-pointer ${
                        shippingMethod === "tipax"
                          ? "border-amber-500 bg-amber-50/20 text-amber-800 shadow-xs"
                          : "border-gray-100 bg-gray-50/50 hover:bg-gray-100/50 text-gray-500"
                      }`}
                    >
                      <div className="flex items-center gap-1.5">
                        <svg className="w-6 h-6 shrink-0 rounded-xl overflow-hidden" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <defs>
                            <linearGradient id="tipaxGlassBg" x1="0%" y1="0%" x2="100%" y2="100%">
                              <stop offset="0%" stopColor="#FFF1F2" stopOpacity="0.85" />
                              <stop offset="100%" stopColor="#FFE4E6" stopOpacity="0.45" />
                            </linearGradient>
                            <linearGradient id="tipaxLogoGradGreen" x1="0%" y1="0%" x2="100%" y2="100%">
                              <stop offset="0%" stopColor="#FB7185" />
                              <stop offset="100%" stopColor="#E11D48" />
                            </linearGradient>
                            <linearGradient id="tipaxLogoGradOrange" x1="0%" y1="0%" x2="100%" y2="100%">
                              <stop offset="0%" stopColor="#F43F5E" />
                              <stop offset="100%" stopColor="#9F1239" />
                            </linearGradient>
                          </defs>
                          <rect width="64" height="64" rx="16" fill="url(#tipaxGlassBg)" stroke="#FDA4AF" strokeWidth="1.2" />
                          <g transform="translate(4, 4)">
                            <path d="M12 16 L24 16 L36 28 L24 40 L12 40 L24 28 Z" fill="url(#tipaxLogoGradGreen)" opacity="0.85" />
                            <path d="M24 16 L36 16 L48 28 L36 40 L24 40 L36 28 Z" fill="url(#tipaxLogoGradOrange)" />
                          </g>
                          <path d="M4 4 Q32 14 60 4" stroke="#FFFFFF" strokeWidth="1.2" strokeLinecap="round" opacity="0.55" />
                        </svg>
                        <span className="font-bold text-[10px]">{t("تیپاکس اکسپرس ایران", "Tipax Iran")}</span>
                      </div>
                      <span className="text-[9px] font-sans font-bold text-amber-700">
                        {currency === "IRT" ? "پس کرایه" : "COD"}
                        {shippingCosts.tipax > 0 && (
                          <span className="text-[8px] block font-normal text-gray-400">
                            (+ {currency === "IRT" ? `${(shippingCosts.tipax * 10).toLocaleString("fa-IR")} ریال` : `$${Math.round(shippingCosts.tipax / 50000)}`})
                          </span>
                        )}
                      </span>
                    </button>
                  </div>
                </div>

                <div className="space-y-1.5 border-t border-gray-100 pt-3">
                  <div className="flex justify-between items-center text-[11px] text-gray-500">
                    <span>{t("جمع کالاها:", "Cart Subtotal:")}</span>
                    <span className="font-sans font-bold">
                      {currency === "IRT"
                        ? `${(cartTotalPrice * 10).toLocaleString("fa-IR")} ریال`
                        : `$${Math.round(cartTotalPrice/50000)}`}
                    </span>
                  </div>
                  <div className="flex justify-between items-center text-[11px] text-gray-500">
                    <span>{t("هزینه ارسال:", "Shipping Fee:")}</span>
                    <span className="font-sans font-bold text-rose-500">
                      {shippingMethod === "tipax" ? (
                        <>
                          <span>{t("پس کرایه", "COD")}</span>
                          {shippingCosts.tipax > 0 && (
                            <span className="text-[9px] font-normal text-gray-400">
                              {" "}(+ {currency === "IRT" ? `${(shippingCosts.tipax * 10).toLocaleString("fa-IR")} ریال` : `$${Math.round(shippingCosts.tipax / 50000)}`})
                            </span>
                          )}
                        </>
                      ) : (
                        currency === "IRT"
                          ? `${(shippingCosts.post * 10).toLocaleString("fa-IR")} ریال`
                          : `$${Math.round(shippingCosts.post/50000)}`
                      )}
                    </span>
                  </div>
                  <div className="flex justify-between items-center border-t border-gray-200/60 pt-2 text-xs">
                    <span className="text-gray-900 font-bold">{t("مبلغ کل نهایی مرسوله:", "Grand Total:")}</span>
                    <span className="text-sm font-black text-rose-600 font-sans">
                      {currency === "IRT"
                        ? `${((cartTotalPrice + (shippingMethod === "post" ? shippingCosts.post : shippingCosts.tipax)) * 10).toLocaleString("fa-IR")} ریال`
                        : `$${Math.round((cartTotalPrice + (shippingMethod === "post" ? shippingCosts.post : shippingCosts.tipax))/50000)}`}
                    </span>
                  </div>
                </div>

                <button
                  onClick={() => setIsCheckoutOpen(true)}
                  className="w-full bg-rose-500 hover:bg-rose-600 text-white font-bold py-3 rounded-xl transition-all text-center flex justify-center items-center gap-1.5 cursor-pointer shadow-md shadow-rose-100"
                >
                  <span>{t("اقدام به پرداخت امن مرسوله", "Proceed to Secure Payout")}</span>
                </button>
              </div>
            )}

          </div>
        </div>
      )}

      {/* CHECKOUT PAYMENT GATEWAY MODAL */}
      {isCheckoutOpen && (
        <PaymentSimulator
          isRtl={isRtl}
          currency={currency}
          totalPrice={cartTotalPrice + (shippingMethod === "post" ? shippingCosts.post : shippingCosts.tipax)}
          onPaymentSuccess={handlePaymentSuccess}
          onClose={() => setIsCheckoutOpen(false)}
          walletBalance={wallet.balance}
        />
      )}

      {/* CONTACT US DETAIL POPUP MODAL */}
      {isContactOpen && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[110] flex items-center justify-center p-4 animate-fade-in text-xs text-gray-800">
          <div className="bg-white rounded-3xl shadow-2xl max-w-md w-full overflow-hidden border border-gray-100 flex flex-col justify-between">
            
            <div className="p-5 bg-gray-50 border-b border-gray-100 flex justify-between items-center">
              <h4 className="font-serif font-bold text-sm text-gray-900 flex items-center gap-1.5">
                <Phone className="w-4 h-4 text-[#F48FB1] animate-bounce" />
                <span>{t("تماس با ما", "Contact Us")}</span>
              </h4>
              <button onClick={() => setIsContactOpen(false)} className="text-gray-400 hover:text-gray-600 font-bold cursor-pointer">✕</button>
            </div>

            <div className="p-6 space-y-4">
              <div className="space-y-4">
                <div className="flex gap-2 items-start">
                  <MapPin className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-gray-900 block">{t("آدرس فروشگاه :", "Store Address:")}</span>
                    <p className="text-gray-500 mt-0.5 leading-relaxed">
                      {t("خیابان اصلی گوهردشت ، بین خیابان 10 و 11 شرقی ، بوتیک ساغر", "Gohardasht Main St, between 10th & 11th East, Boutique Saghar, Karaj")}
                    </p>
                  </div>
                </div>

                <div className="flex gap-2 items-start border-t border-gray-50 pt-3">
                  <Phone className="w-5 h-5 text-[#F48FB1] shrink-0 mt-0.5" />
                  <div className="w-full">
                    <span className="font-bold text-gray-900 block mb-1.5">{t("شماره‌های ارتباط با ما :", "Contact Numbers:")}</span>
                    <div className="flex flex-col gap-2">
                      <a 
                        href="tel:09213989191" 
                        className="flex items-center justify-between bg-rose-50/50 hover:bg-rose-100/50 text-[#F48FB1] px-3 py-2 rounded-xl transition-all duration-200 border border-rose-100/40 text-center font-bold"
                      >
                        <span className="font-mono text-xs">09213989191</span>
                        <span className="text-[10px] text-gray-400 font-normal">{t("تماس مستقیم", "Call Now")}</span>
                      </a>
                      <a 
                        href="tel:09336565601" 
                        className="flex items-center justify-between bg-rose-50/50 hover:bg-rose-100/50 text-[#F48FB1] px-3 py-2 rounded-xl transition-all duration-200 border border-rose-100/40 text-center font-bold"
                      >
                        <span className="font-mono text-xs">09336565601</span>
                        <span className="text-[10px] text-gray-400 font-normal">{t("تماس مستقیم", "Call Now")}</span>
                      </a>
                      <a 
                        href="tel:09336565602" 
                        className="flex items-center justify-between bg-rose-50/50 hover:bg-rose-100/50 text-[#F48FB1] px-3 py-2 rounded-xl transition-all duration-200 border border-rose-100/40 text-center font-bold"
                      >
                        <span className="font-mono text-xs">09336565602</span>
                        <span className="text-[10px] text-gray-400 font-normal">{t("تماس مستقیم", "Call Now")}</span>
                      </a>
                    </div>
                  </div>
                </div>

                <div className="flex gap-2 items-start border-t border-gray-50 pt-3">
                  <div className="flex gap-1.5 shrink-0 mt-0.5">
                    {/* Pink Logo */}
                    <Instagram className="w-5 h-5 text-[#F48FB1]" />
                    {/* Original Instagram Logo colors */}
                    <span className="inline-flex items-center justify-center w-5 h-5 rounded-md bg-gradient-to-tr from-[#f9ce34] via-[#ee2a7b] to-[#6228d7] text-white">
                      <Instagram className="w-3.5 h-3.5" />
                    </span>
                  </div>
                  <div className="w-full">
                    <span className="font-bold text-gray-900 block mb-1.5">{t("صفحه اینستاگرام :", "Instagram Page:")}</span>
                    <a 
                      href="https://instagram.com/saghar.online.shop" 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="flex items-center justify-between bg-gradient-to-r from-rose-50/50 to-pink-50/50 hover:from-rose-100/50 hover:to-pink-100/50 text-[#F48FB1] px-3 py-2 rounded-xl transition-all duration-200 border border-rose-100/40 font-bold"
                    >
                      <span className="font-mono text-xs">@saghar.online.shop</span>
                      <span className="text-[10px] text-gray-400 font-normal">{t("مشاهده پیج", "Visit Page")}</span>
                    </a>
                  </div>
                </div>
              </div>

              {/* Map view of Karaj location */}
              <div className="space-y-3 pt-2">
                <span className="font-bold text-gray-900 text-xs block">{t("موقعیت روی نقشه:", "Location on Map:")}</span>
                <div className="h-44 w-full bg-gray-100 rounded-xl overflow-hidden relative border border-gray-200 shadow-inner">
                  <iframe
                    title="Boutique Saghar Map"
                    src="https://maps.google.com/maps?q=%DA%A9%D8%B1%D8%AC%20%D8%AE%DB%8C%D8%A7%D8%A8%D8%A7%D9%86%20%D8%A7%D8%B5%D9%84%DB%8C%20%DA%AF%D9%88%D9%87%D8%B1%D8%AF%D8%B4%D8%AA%20%D8%A8%DB%8C%D9%86%20%D8%AE%DB%8C%D8%A7%D8%A8%D8%A7%D9%86%2010%20%D9%88%2011%20%D8%B4%D8%B1%D9%82%DB%8C%20%D8%A8%D9%88%D8%AA%DB%8C%DA%A9%20%D8%B3%D8%A7%D8%BA%D8%B1&t=&z=16&ie=UTF8&iwloc=&output=embed"
                    className="w-full h-full border-0 grayscale hover:grayscale-0 transition-all duration-300"
                    allowFullScreen
                    loading="lazy"
                  ></iframe>
                </div>
                
                {/* Routing buttons */}
                <div className="grid grid-cols-3 gap-2">
                  <a
                    href="https://maps.google.com/?q=%DA%A9%D8%B1%D8%AC%20%D8%AE%DB%8C%D8%A7%D8%A8%D8%A7%D9%86%20%D8%A7%D8%B5%D9%84%DB%8C%20%DA%AF%D9%88%D9%87%D8%B1%D8%AF%D8%B4%D8%AA%20%D8%A8%DB%8C%D9%86%20%D8%AE%DB%8C%D8%A7%D8%A8%D8%A7%D9%86%2010%20%D9%88%2011%20%D8%B4%D8%B1%D9%82%DB%8C%20%D8%A8%D9%88%D8%AA%DB%8C%DA%A9%20%D8%B3%D8%A7%D8%BA%D8%B1"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-col items-center justify-center py-2 px-1 rounded-xl bg-slate-50 hover:bg-rose-50 border border-gray-100 text-center hover:border-rose-100 transition-colors text-[10px] text-gray-700 hover:text-rose-500 font-bold"
                  >
                    <span>🧭</span>
                    <span className="mt-1">{t("گوگل مپ", "Google Maps")}</span>
                  </a>
                  <a
                    href="https://neshan.org/maps?q=%DA%A9%D8%B1%D8%AC%20%D8%AE%DB%8C%D8%A7%D8%A8%D8%A7%D9%86%20%D8%A7%D8%B5%D9%84%DB%8C%20%DA%AF%D9%88%D9%87%D8%B1%D8%AF%D8%B4%D8%AA%20%D8%A8%DB%8C%D9%86%20%D8%AE%DB%8C%D8%A7%D8%A8%D8%A7%D9%86%2010%20%D9%88%2011%20%D8%B4%D8%B1%D9%82%DB%8C%20%D8%A8%D9%88%D8%AA%DB%8C%DA%A9%20%D8%B3%D8%A7%D8%BA%D8%B1"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-col items-center justify-center py-2 px-1 rounded-xl bg-slate-50 hover:bg-rose-50 border border-gray-100 text-center hover:border-rose-100 transition-colors text-[10px] text-gray-700 hover:text-rose-500 font-bold"
                  >
                    <span>📍</span>
                    <span className="mt-1">{t("نقشه نشان", "Neshan Map")}</span>
                  </a>
                  <a
                    href="https://balad.ir/search?q=%DA%A9%D8%B1%D8%AC%20%D8%AE%DB%8C%D8%A7%D8%A8%D8%A7%D9%86%20%D8%A7%D8%B5%D9%84%DB%8C%20%DA%AF%D9%88%D9%87%D8%B1%D8%AF%D8%B4%D8%AA%20%D8%A8%DB%8C%D9%86%20%D8%AE%DB%8C%D8%A7%D8%A8%D8%A7%D9%86%2010%20%D9%88%2011%20%D8%B4%D8%B1%D9%82%DB%8C%20%D8%A8%D9%88%D8%AA%DB%8C%DA%A9%20%D8%B3%D8%A7%D8%BA%D8%B1"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex flex-col items-center justify-center py-2 px-1 rounded-xl bg-slate-50 hover:bg-rose-50 border border-gray-100 text-center hover:border-rose-100 transition-colors text-[10px] text-gray-700 hover:text-rose-500 font-bold"
                  >
                    <span>🗺️</span>
                    <span className="mt-1">{t("نقشه بلد", "Balad Map")}</span>
                  </a>
                </div>
              </div>
            </div>

            <div className="p-4 bg-gray-50 text-center text-gray-400 text-[10px] border-t border-gray-100">
              {t("ساعات کاری گالری: همه‌روزه از ساعت ۱۰:۰۰ صبح الی ۲۲:۰۰ شب", "Gallery Hours: Daily 10:00 AM - 10:00 PM")}
            </div>

          </div>
        </div>
      )}

      {/* MOBILE FILTERS DRAWER / BOTTOM SHEET */}
      {isMobileFiltersOpen && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[110] flex items-end justify-center p-0 animate-fade-in lg:hidden">
          {/* Backdrop click */}
          <div className="absolute inset-0" onClick={() => setIsMobileFiltersOpen(false)} />
          
          <div className="bg-white rounded-t-[2.5rem] shadow-2xl max-w-md w-full overflow-hidden border-t border-rose-200 flex flex-col justify-between max-h-[85vh] relative z-10 animate-slide-up">
            
            {/* Header */}
            <div className="p-5 bg-gray-50 border-b border-gray-100 flex justify-between items-center shrink-0">
              <h4 className="font-serif font-bold text-sm text-gray-900 flex items-center gap-1.5">
                <SlidersHorizontal className="w-4 h-4 text-rose-500 animate-pulse" />
                <span>{t("فیلترهای پیشرفته محصولات", "Advanced Filters")}</span>
              </h4>
              <button 
                onClick={() => setIsMobileFiltersOpen(false)} 
                className="text-gray-400 hover:text-gray-600 font-bold cursor-pointer text-base p-2 hover:bg-gray-100 rounded-full transition-all"
                aria-label={t("بستن فیلترها", "Close Filters")}
              >
                ✕
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="p-6 overflow-y-auto space-y-6 text-xs text-gray-800 scrollbar-thin">
              
              {/* Sizing Attribute Filter */}
              <div className="space-y-3">
                <h4 className="font-serif font-bold text-[#4A4A4A] text-sm flex items-center gap-1.5">
                  <span>📏</span>
                  <span>{t("فیلتر بر اساس سایز", "Filter by Sizing")}</span>
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {["all", "36", "38", "40", "42", "44", "46"].map((sz) => (
                    <button
                      key={sz}
                      onClick={() => setSelectedSizeFilter(sz)}
                      className={`px-3 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer shadow-sm active:scale-95 border ${
                        selectedSizeFilter === sz
                          ? "bg-rose-500 text-white border-rose-500"
                          : "bg-white border-rose-100 text-gray-700 hover:bg-rose-50/50"
                      }`}
                    >
                      {sz === "all" ? t("همه سایزها", "All Sizes") : sz}
                    </button>
                  ))}
                </div>
              </div>

              {/* Brand Selector */}
              <div className="space-y-3">
                <h4 className="font-serif font-bold text-[#4A4A4A] text-sm flex items-center gap-1.5">
                  <span>✨</span>
                  <span>{t("انتخاب برند طراح", "Select Designer Brand")}</span>
                </h4>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { id: "all", nameFa: "همه برندها", nameEn: "All Designers" },
                    { id: "gucci", nameFa: "گوچی (Gucci)", nameEn: "Gucci" },
                    { id: "chanel", nameFa: "شنل (Chanel)", nameEn: "Chanel" },
                    { id: "dior", nameFa: "دیور (Dior)", nameEn: "Dior" }
                  ].map((b) => (
                    <button
                      key={b.id}
                      onClick={() => setSelectedBrandFilter(b.id)}
                      className={`py-2.5 px-3 rounded-xl transition-all text-xs font-bold flex justify-center items-center cursor-pointer border ${
                        selectedBrandFilter === b.id
                          ? "bg-rose-50 border-rose-300 text-rose-600"
                          : "bg-white border-rose-100 text-gray-600 hover:bg-rose-50/50"
                      }`}
                    >
                      <span>{t(b.nameFa, b.nameEn)}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Advanced Availability & Special Deals Toggles */}
              <div className="space-y-3">
                <h4 className="font-serif font-bold text-[#4A4A4A] text-sm flex items-center gap-1.5">
                  <span>🛍️</span>
                  <span>{t("وضعیت موجودی و پیشنهادها", "Availability & Special Deals")}</span>
                </h4>
                <div className="space-y-3 bg-gray-50/50 p-4 rounded-2xl border border-rose-100/30">
                  <label className="flex items-center gap-2.5 cursor-pointer text-xs text-[#8E767C] hover:text-rose-700 transition-colors">
                    <input
                      type="checkbox"
                      checked={onlyInStock}
                      onChange={(e) => setOnlyInStock(e.target.checked)}
                      className="w-4 h-4 rounded border-rose-200 text-rose-500 focus:ring-rose-400 accent-rose-500 cursor-pointer"
                    />
                    <span className="font-bold">{t("فقط کالاهای موجود در انبار", "Only Available Items")}</span>
                  </label>
                  <label className="flex items-center gap-2.5 cursor-pointer text-xs text-[#8E767C] hover:text-rose-700 transition-colors">
                    <input
                      type="checkbox"
                      checked={onlyAmazingOffers}
                      onChange={(e) => setOnlyAmazingOffers(e.target.checked)}
                      className="w-4 h-4 rounded border-rose-200 text-rose-500 focus:ring-rose-400 accent-rose-500 cursor-pointer"
                    />
                    <span className="font-bold">{t("فقط حراج‌های شگفت‌انگیز", "Only Amazing Offers")}</span>
                  </label>
                </div>
              </div>

              {/* Dynamic Price Range */}
              <div className="space-y-3">
                <h4 className="font-serif font-bold text-[#4A4A4A] text-sm flex items-center gap-1.5">
                  <span>💵</span>
                  <span>{t("فیلتر بر اساس قیمت", "Filter by Price Range")}</span>
                </h4>
                <div className="space-y-3 px-1">
                  <input
                    type="range"
                    min="0"
                    max={currency === "IRT" ? "20000000" : "400"}
                    step={currency === "IRT" ? "500000" : "10"}
                    value={priceRange}
                    onChange={(e) => setPriceRange(Number(e.target.value))}
                    className="w-full accent-rose-500 cursor-pointer h-1.5 bg-rose-100 rounded-lg appearance-none"
                  />
                  <div className="flex justify-between text-[11px] text-gray-500 font-bold">
                    <span>{t("تا :", "Up to:")} {currency === "IRT" ? `${(priceRange * 10).toLocaleString()} ریال` : `$${priceRange}`}</span>
                    <span>0</span>
                  </div>
                </div>
              </div>

            </div>

            {/* Bottom action button */}
            <div className="p-4 bg-gray-50 border-t border-gray-100 flex gap-3 shrink-0">
              <button
                onClick={() => setIsMobileFiltersOpen(false)}
                className="flex-1 py-3 px-4 rounded-2xl text-xs bg-rose-500 hover:bg-rose-600 text-white font-extrabold transition-all duration-300 shadow-md hover:shadow-lg hover:shadow-rose-100 active:scale-95 text-center cursor-pointer"
              >
                {t("اعمال فیلترها", "Apply Filters")}
              </button>
              
              {(searchQuery !== "" || selectedCategory !== "all" || selectedSizeFilter !== "all" || selectedBrandFilter !== "all" || onlyInStock || onlyAmazingOffers || (priceRange !== (currency === "IRT" ? 20000000 : 400))) && (
                <button
                  onClick={() => {
                    setSearchQuery("");
                    setSelectedCategory("all");
                    setSelectedSizeFilter("all");
                    setSelectedBrandFilter("all");
                    setOnlyInStock(false);
                    setOnlyAmazingOffers(false);
                    setPriceRange(currency === "IRT" ? 20000000 : 400);
                  }}
                  className="px-4 py-3 rounded-2xl bg-rose-50 border border-rose-100 text-rose-500 hover:bg-rose-100 transition-all text-xs font-bold active:scale-95"
                  title={t("حذف تمام فیلترها", "Clear All")}
                >
                  🔄
                </button>
              )}
            </div>

          </div>
        </div>
      )}

      {/* FLOATING CHATBOT FOR SECURE AI SESSIONS */}
      <AIChatbot
        isRtl={isRtl}
        currency={currency}
        products={products}
        orders={orders}
        restockAlerts={restockAlerts}
        cart={cart}
        shippingCosts={shippingCosts}
        walletBalance={wallet.balance}
        theme={theme}
      />

    </div>
  );
}

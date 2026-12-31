import React, { useState, useEffect } from "react";
import { Settings, Image, Edit3, ChevronRight, ChevronLeft, Check, Sparkles } from "lucide-react";

interface SlideData {
  id: string;
  titleFa: string;
  titleEn: string;
  tagFa: string;
  tagEn: string;
  descFa: string;
  descEn: string;
  imageUrl: string;
  buttonTextFa: string;
  buttonTextEn: string;
}

interface HeroBannerProps {
  isRtl: boolean;
  onNavigateToTab: (tab: string) => void;
  onOpenContactModal: () => void;
}

export default function HeroBanner({ isRtl, onNavigateToTab, onOpenContactModal }: HeroBannerProps) {
  // 4 Core Slides as requested: فروشگاه, فروش ویژه, تخفیف‌های شگفت‌انگیز, تماس با ما
  const [slides, setSlides] = useState<SlideData[]>([
    {
      id: "slide_1",
      titleFa: "بوتیک بزرگ زنانه لوکس",
      titleEn: "Luxury Women's Boutique",
      tagFa: "فروشگاه",
      tagEn: "Boutique Shop",
      descFa: "کالکشن اختصاصی طراحان برتر مد فرانسه و ایتالیا با پارچه‌های لوکس و مرغوب ابریشمی.",
      descEn: "Exclusive collection of elite Parisian & Italian designers, tailored from the finest natural silk fabrics.",
      imageUrl: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1600&auto=format&fit=crop&q=80",
      buttonTextFa: "ورود به فروشگاه",
      buttonTextEn: "Explore Boutique"
    },
    {
      id: "slide_2",
      titleFa: "کالکشن ویژه فصل با تخفیف طلایی",
      titleEn: "Seasonal Special Private Sale",
      tagFa: "فروش ویژه",
      tagEn: "Special Sale",
      descFa: "فرصتی استثنایی برای تصاحب شاهکارهای طراحی زنانه با آفرهای شگفت‌انگیز تا ۴۰٪ تخفیف.",
      descEn: "Exceptional private seasonal sale with premium discounts up to 40% off on all selected gowns.",
      imageUrl: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1600&auto=format&fit=crop&q=80",
      buttonTextFa: "مشاهده فروش ویژه",
      buttonTextEn: "View Special Sale"
    },
    {
      id: "slide_3",
      titleFa: "آفرهای فستیوال تابستانه لوکس",
      titleEn: "Dazzling Summer Festival Offers",
      tagFa: "تخفیف‌های شگفت‌انگیز",
      tagEn: "Amazing Discounts",
      descFa: "پک‌های تخفیفی هدیه و کش‌بک‌های اعتباری فوق العاده برای مشتریان وفادار کلاب Boutiquesaghar.",
      descEn: "Elite loyalty gifts, exclusive bundles, and premium cashbacks for VIP club members.",
      imageUrl: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=1600&auto=format&fit=crop&q=80",
      buttonTextFa: "دریافت تخفیف‌های شگفت‌انگیز",
      buttonTextEn: "Claim Amazing Offers"
    },
    {
      id: "slide_4",
      titleFa: "پشتیبانی اختصاصی و مشاوره استایل شخصی",
      titleEn: "Private Styling & Concierge Support",
      tagFa: "تماس با ما",
      tagEn: "Contact Us",
      descFa: "مشاوران مجرب استایل ما آماده راهنمایی ۲۴ ساعته شما برای ست کردن بهترین لباس‌ها هستند.",
      descEn: "Our team of luxury fashion curators is available 24/7 to design your perfect outfit portfolio.",
      imageUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=1600&auto=format&fit=crop&q=80",
      buttonTextFa: "برقراری تماس مستقیم",
      buttonTextEn: "Connect with Curators"
    }
  ]);

  const [activeSlide, setActiveSlide] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [isCustomizerOpen, setIsCustomizerOpen] = useState(false);
  
  // Customizer fields for WordPress-like simulation
  const [editingIndex, setEditingIndex] = useState<number>(0);
  const [inputTitleFa, setInputTitleFa] = useState("");
  const [inputTitleEn, setInputTitleEn] = useState("");
  const [inputImageUrl, setInputImageUrl] = useState("");

  useEffect(() => {
    // Synchronize input fields with active slide for customizer
    setInputTitleFa(slides[editingIndex].titleFa);
    setInputTitleEn(slides[editingIndex].titleEn);
    setInputImageUrl(slides[editingIndex].imageUrl);
  }, [editingIndex, slides]);

  // Handle Automatic Slide Rotation
  useEffect(() => {
    const timer = setInterval(() => {
      goToNext();
    }, 8000);
    return () => clearInterval(timer);
  }, [activeSlide]);

  const handleSlideChange = (index: number) => {
    setIsTransitioning(true);
    // Smooth transition timeout representing "فید و مات" (fade and blur out)
    setTimeout(() => {
      setActiveSlide(index);
      setIsTransitioning(false);
    }, 650);
  };

  const goToNext = () => {
    const nextIdx = (activeSlide + 1) % slides.length;
    handleSlideChange(nextIdx);
  };

  const goToPrev = () => {
    const prevIdx = (activeSlide - 1 + slides.length) % slides.length;
    handleSlideChange(prevIdx);
  };

  const applyCustomizations = () => {
    const updated = [...slides];
    updated[editingIndex] = {
      ...updated[editingIndex],
      titleFa: inputTitleFa,
      titleEn: inputTitleEn,
      imageUrl: inputImageUrl
    };
    setSlides(updated);
    // Alert or visual feedback
    const toast = document.createElement("div");
    toast.className = "fixed bottom-5 left-5 bg-emerald-600 text-white text-xs px-4 py-3 rounded-xl z-[150] shadow-xl font-medium animate-bounce";
    toast.innerText = isRtl ? "تغییرات با موفقیت ذخیره شد (شبیه‌ساز ووردپرس)" : "Changes saved successfully! (WordPress customizer simulation)";
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 2500);
  };

  const currentSlide = slides[activeSlide];
  const t = (fa: string, en: string) => (isRtl ? fa : en);

  // Quick action on clicking banner CTA
  const handleCtaClick = () => {
    if (activeSlide === 0) onNavigateToTab("women");
    else if (activeSlide === 1) onNavigateToTab("sale");
    else if (activeSlide === 2) onNavigateToTab("sale");
    else if (activeSlide === 3) onOpenContactModal();
  };

  return (
    <div className="relative w-full overflow-hidden bg-gray-950 min-h-[440px] sm:h-[520px] lg:h-[600px] border-b border-gray-100 flex items-center">
      
      {/* BACKGROUND IMAGE W/ STUNNING FADE + BLUR (فید و مات) TRANSITION */}
      <div 
        id="hero-slider-stage"
        className={`absolute inset-0 transition-all duration-1000 ${
          isTransitioning ? "opacity-30 blur-xl scale-105" : "opacity-100 blur-0 scale-100"
        }`}
      >
        <img
          src={currentSlide.imageUrl}
          alt={isRtl ? currentSlide.tagFa : currentSlide.tagEn}
          className="w-full h-full object-cover select-none"
          decoding="async"
          fetchPriority="high"
          referrerPolicy="no-referrer"
        />
        {/* Elite Matte/Satin Gradient Overlays */}
        <div className="absolute inset-0 bg-gradient-to-r from-gray-950/90 via-gray-950/55 to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-gray-950/70 to-transparent"></div>
      </div>

      {/* INNER CONTENT FOR HERO SLIDE */}
      <div className={`relative z-10 max-w-7xl mx-auto px-4 sm:px-6 md:px-14 lg:px-16 pt-16 pb-16 sm:py-0 w-full ${isRtl ? "font-iransans" : ""}`}>
        <div className="max-w-2xl text-white space-y-5 sm:space-y-6">
          {/* Tag Category */}
          <div className="inline-flex items-center gap-2 bg-rose-500/20 border border-rose-400/40 px-3.5 py-1.5 rounded-full text-rose-300 font-sans font-medium text-[11px] sm:text-xs tracking-wider uppercase animate-pulse">
            <Sparkles className="w-3.5 h-3.5 text-rose-300 shrink-0" />
            <span>{t(currentSlide.tagFa, currentSlide.tagEn)}</span>
          </div>

          {/* Large display Heading */}
          <h1 className={`text-2xl sm:text-4xl lg:text-6xl ${isRtl ? "font-iransans" : "font-serif"} font-bold tracking-tight text-white leading-snug sm:leading-tight md:leading-snug animate-fade-in`}>
            {t(currentSlide.titleFa, currentSlide.titleEn)}
          </h1>

          {/* Description */}
          <p className="text-xs sm:text-sm md:text-base text-gray-200 font-light leading-relaxed max-w-xl">
            {t(currentSlide.descFa, currentSlide.descEn)}
          </p>

          {/* CTA Actions */}
          <div className="flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4 pt-2">
            <button
              onClick={handleCtaClick}
              className="w-full sm:w-auto justify-center inline-flex items-center bg-rose-500 hover:bg-rose-600 text-white font-medium text-xs md:text-sm px-6 py-3.5 rounded-xl transition-all shadow-lg shadow-rose-950/30 active:scale-95 cursor-pointer"
            >
              {t(currentSlide.buttonTextFa, currentSlide.buttonTextEn)}
            </button>
            
            <button
              onClick={() => onNavigateToTab("women")}
              className="w-full sm:w-auto justify-center inline-flex items-center bg-white/10 hover:bg-white/20 text-white border border-white/20 font-medium text-xs md:text-sm px-6 py-3.5 rounded-xl transition-all cursor-pointer"
            >
              {t("بررسی کالکشن‌ها", "View All Collections")}
            </button>
          </div>
        </div>
      </div>

      {/* MANUAL NAVIGATION DOTS */}
      <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex items-center gap-2 z-20">
        {slides.map((slide, idx) => (
          <button
            key={slide.id}
            onClick={() => handleSlideChange(idx)}
            className="p-1.5 flex items-center justify-center cursor-pointer"
            title={t(slide.tagFa, slide.tagEn)}
            aria-label={t(slide.tagFa, slide.tagEn)}
          >
            <span
              className={`block transition-all duration-300 rounded-full ${
                activeSlide === idx
                  ? "w-8 h-2 bg-rose-400"
                  : "w-2.5 h-2.5 bg-white/45 hover:bg-white/75"
              }`}
            />
          </button>
        ))}
      </div>

      {/* ARROWS FOR MANUAL TRANSITION (Hidden on extra-small phones so text stays clear) */}
      <button
        onClick={goToPrev}
        aria-label={t("اسلاید قبلی", "Previous Slide")}
        className="hidden sm:flex items-center justify-center absolute left-3 md:left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-black/25 hover:bg-rose-500/80 text-white rounded-full transition-all cursor-pointer backdrop-blur-sm z-20"
      >
        <ChevronLeft className="w-5 h-5 shrink-0" />
      </button>
      <button
        onClick={goToNext}
        aria-label={t("اسلاید بعدی", "Next Slide")}
        className="hidden sm:flex items-center justify-center absolute right-3 md:right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-black/25 hover:bg-rose-500/80 text-white rounded-full transition-all cursor-pointer backdrop-blur-sm z-20"
      >
        <ChevronRight className="w-5 h-5 shrink-0" />
      </button>

      {/* SIMULATED WORDPRESS / CUSTOMIZER LIVE CONTROL TRIGGER */}
      <button
        onClick={() => setIsCustomizerOpen(!isCustomizerOpen)}
        className="absolute top-3 right-3 sm:top-4 sm:right-4 bg-gray-900/80 hover:bg-rose-500 text-white p-2.5 rounded-full shadow-lg border border-gray-800 transition-all z-30 flex items-center gap-1.5 text-xs cursor-pointer"
        title={t("تغییر عکس‌ها در وردپرس", "WordPress Customizer Simulator")}
      >
        <Settings className="w-4 h-4 animate-spin-slow shrink-0" />
        <span className="hidden sm:inline font-sans">{t("سفارشی‌سازی", "Customizer")}</span>
      </button>

      {/* WORDPRESS CUSTOMIZER SIMULATION DRAWER */}
      {isCustomizerOpen && (
        <div className="absolute top-14 sm:top-16 right-3 sm:right-4 bg-white/95 backdrop-blur-md rounded-2xl shadow-2xl border border-gray-100 p-4 sm:p-5 w-[min(92vw,20rem)] text-gray-800 z-40 animate-fade-in text-xs">
          <div className="flex justify-between items-center pb-3 border-b border-rose-100 mb-4">
            <div className="flex items-center gap-1.5 text-rose-600">
              <Settings className="w-4 h-4" />
              <h4 className="font-bold">{t("تنظیمات اسلایدر وردپرس", "WordPress Live Customizer")}</h4>
            </div>
            <button
              onClick={() => setIsCustomizerOpen(false)}
              className="text-gray-400 hover:text-gray-600 font-bold"
            >
              ✕
            </button>
          </div>

          <p className="text-gray-500 mb-4 leading-relaxed">
            {t("در این بخش شبیه‌ساز ویرایشگر بلوک گوتنبرگ، شما می‌توانید عنوان و تصویر هر یک از ۴ موضوع هدر را تغییر دهید:", 
            "In this Gutenberg editor simulator, customize titles and background images for the 4 header slider topics:")}
          </p>

          <div className="space-y-4">
            {/* Select active slide to customize */}
            <div>
              <label className="block text-gray-600 font-bold mb-1">{t("انتخاب موضوع جهت ویرایش:", "Select Slide to Edit:")}</label>
              <div className="grid grid-cols-2 gap-1.5">
                {slides.map((s, idx) => (
                  <button
                    key={s.id}
                    onClick={() => {
                      setEditingIndex(idx);
                      handleSlideChange(idx);
                    }}
                    className={`py-1.5 px-1 rounded-lg border text-center transition-all truncate font-medium ${
                      editingIndex === idx 
                        ? "bg-rose-50 border-rose-400 text-rose-700 font-bold" 
                        : "bg-gray-50 border-gray-200 text-gray-600 hover:bg-gray-100"
                    }`}
                  >
                    {t(s.tagFa, s.tagEn)}
                  </button>
                ))}
              </div>
            </div>

            {/* Title Editing Farsi */}
            <div>
              <label className="block text-gray-600 font-bold mb-1">{t("عنوان فارسی اسلاید:", "Farsi Slide Title:")}</label>
              <input
                type="text"
                value={inputTitleFa}
                onChange={(e) => setInputTitleFa(e.target.value)}
                className="w-full bg-gray-50 border border-gray-200 rounded-lg p-2 focus:ring-1 focus:ring-rose-400 focus:outline-none"
              />
            </div>

            {/* Title Editing English */}
            <div>
              <label className="block text-gray-600 font-bold mb-1">{t("عنوان انگلیسی اسلاید:", "English Slide Title:")}</label>
              <input
                type="text"
                value={inputTitleEn}
                onChange={(e) => setInputTitleEn(e.target.value)}
                className="w-full bg-gray-50 border border-gray-200 rounded-lg p-2 focus:ring-1 focus:ring-rose-400 focus:outline-none font-sans"
              />
            </div>

            {/* Image Editing */}
            <div>
              <label className="block text-gray-600 font-bold mb-1">{t("آدرس عکس اسلاید:", "Slide Image URL:")}</label>
              <input
                type="text"
                value={inputImageUrl}
                onChange={(e) => setInputImageUrl(e.target.value)}
                className="w-full bg-gray-50 border border-gray-200 rounded-lg p-2 focus:ring-1 focus:ring-rose-400 focus:outline-none font-mono text-[10px]"
              />
              <span className="text-[10px] text-gray-400 mt-1 block">
                {t("آدرس عکس‌های معتبر Unsplash پیشنهاد می‌شود", "Valid Unsplash photo link recommended")}
              </span>
            </div>

            {/* Apply Button */}
            <button
              onClick={applyCustomizations}
              className="w-full bg-rose-500 hover:bg-rose-600 text-white font-bold py-2.5 rounded-xl transition-all flex items-center justify-center gap-1.5"
            >
              <Check className="w-4 h-4" />
              <span>{t("ذخیره و اعمال تغییرات", "Apply & Update Live Preview")}</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

import React, { useState, useEffect, useRef } from "react";
import { Send, Sparkles, X, Bot, RotateCcw, AlertCircle } from "lucide-react";
import { CartItem, Order, Product, RestockAlert } from "../types";

interface Message {
  sender: "user" | "bot";
  text: string;
  timestamp: string;
  isError?: boolean;
}

interface AIChatbotProps {
  isRtl: boolean;
  currency: "IRT" | "USD";
  products: Product[];
  orders: Order[];
  restockAlerts: RestockAlert[];
  cart: CartItem[];
  shippingCosts: { post: number; tipax: number };
  walletBalance: number;
  theme: "light" | "dark";
}

function getInitialMessage(isRtl: boolean): Message {
  return {
    sender: "bot",
    text: isRtl
      ? "سلام و خوش آمدید به بوتیک ساغر. من مشاور هوشمند سایت هستم و با دسترسی به موجودی لحظه‌ای، سایزبندی، رنگ‌بندی، سبد خرید، سفارش‌ها و درخواست‌های اطلاع‌رسانی موجودی در خدمت شما هستم. چطور می‌توانم راهنمایی‌تان کنم؟"
      : "Welcome to Boutique Saghar. I am your smart advisor with live access to inventory, sizing, colors, cart, orders, and restock alerts. How can I help you today?",
    timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
  };
}

export default function AIChatbot({
  isRtl,
  currency,
  products,
  orders,
  restockAlerts,
  cart,
  shippingCosts,
  walletBalance,
  theme,
}: AIChatbotProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>(() => [getInitialMessage(isRtl)]);
  const [inputVal, setInputVal] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  const threadEndRef = useRef<HTMLDivElement>(null);
  const isDark = theme === "dark";

  useEffect(() => {
    if (threadEndRef.current) {
      threadEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isTyping, isOpen]);

  const t = (fa: string, en: string) => (isRtl ? fa : en);

  const buildStoreContext = () => ({
    currency,
    isRtl,
    walletBalanceRial: walletBalance * 10,
    shipping: {
      postRial: shippingCosts.post * 10,
      tipaxRial: shippingCosts.tipax * 10,
    },
    products: products.map((p) => ({
      id: p.id,
      nameFa: p.nameFa,
      nameEn: p.nameEn,
      brandFa: p.brandFa,
      brandEn: p.brandEn,
      category: p.category,
      subCategoryFa: p.subCategoryFa,
      priceRial: p.priceIrt * 10,
      originalPriceRial: p.originalPriceIrt * 10,
      priceUsd: p.priceUsd,
      stockCount: p.stockCount,
      sizes: p.sizes,
      colors: p.colors.map((c) => c.nameFa),
      isAmazingOffer: Boolean(p.isAmazingOffer),
      rating: p.rating,
    })),
    orders: orders.map((o) => ({
      id: o.id,
      date: o.date,
      status: o.status,
      trackingCode: o.trackingCode,
      totalRial: o.total * 10,
      items: o.items.map((it) => ({
        nameFa: it.productNameFa,
        quantity: it.quantity,
        size: it.size,
        color: it.color,
      })),
    })),
    restockAlerts: restockAlerts.map((a) => ({
      productNameFa: a.productNameFa,
      notified: a.notified,
      createdAt: a.createdAt,
    })),
    cartItems: cart.map((c) => ({
      nameFa: c.product.nameFa,
      quantity: c.quantity,
      size: c.selectedSize,
      color: c.selectedColor,
      unitPriceRial: c.product.priceIrt * 10,
    })),
  });

  const handleSendMessage = async (customText?: string) => {
    const textToSend = (customText ?? inputVal).trim();
    if (!textToSend || isTyping) return;

    const userMsg: Message = {
      sender: "user",
      text: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };

    const chatHistory = messages
      .filter((m) => !m.isError)
      .slice(-10)
      .map((m) => ({ sender: m.sender, text: m.text }));

    setMessages((prev) => [...prev, userMsg]);
    if (!customText) setInputVal("");
    setIsTyping(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: textToSend,
          history: chatHistory,
          storeContext: buildStoreContext(),
        }),
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        const serverError =
          typeof data?.error === "string" && data.error.trim()
            ? data.error
            : t(
                "خطا در برقراری ارتباط با سرور هوش مصنوعی. لطفاً دوباره تلاش کنید.",
                "Unable to reach the AI advisor server. Please try again."
              );
        setMessages((prev) => [
          ...prev,
          {
            sender: "bot",
            text: serverError,
            timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
            isError: true,
          },
        ]);
        return;
      }

      setMessages((prev) => [
        ...prev,
        {
          sender: "bot",
          text: typeof data?.text === "string" ? data.text : "",
          timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        },
      ]);
    } catch (err) {
      console.error("AI Assistant connection error:", err);
      setMessages((prev) => [
        ...prev,
        {
          sender: "bot",
          text: t(
            "ارتباط با سرور هوش مصنوعی برقرار نشد. لطفاً اتصال اینترنت را بررسی کنید یا لحظاتی دیگر تلاش فرمایید.",
            "Could not connect to the AI advisor server. Please check your connection and try again."
          ),
          timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
          isError: true,
        },
      ]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleResetChat = () => {
    if (isTyping) return;
    setMessages([getInitialMessage(isRtl)]);
  };

  const quickPrompts = [
    t("موجودی و سایز پیراهن ابریشمی چقدره؟", "Silk gown stock & sizes?"),
    t("وضعیت سفارش‌های من چیست؟", "Check my order status"),
    t("کدام کالاها ناموجود یا رو به اتمام هستند؟", "Low or out-of-stock items?"),
    t("آدرس فروشگاه و شرایط ارسال", "Store address & shipping"),
  ];

  return (
    <div
      className={`fixed bottom-4 z-[80] flex flex-col ${
        isRtl ? "right-4 items-end" : "left-4 items-start"
      }`}
      dir={isRtl ? "rtl" : "ltr"}
    >
      {/* FLOATING CHAT TRIGGER */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className={`rounded-full px-4 py-3 shadow-2xl flex items-center gap-2 hover:scale-105 active:scale-95 transition-all cursor-pointer border backdrop-blur-xl ${
            isDark
              ? "bg-stone-900/85 hover:bg-stone-800/90 text-white border-white/15"
              : "bg-stone-900/82 hover:bg-stone-900/92 text-white border-white/25"
          }`}
          id="chat-trigger-btn"
          title={t("مشاور هوش مصنوعی بوتیک ساغر", "Boutique Saghar AI Advisor")}
        >
          <Sparkles className="w-4 h-4 text-amber-300" />
          <span className="text-xs font-bold tracking-wide hidden md:inline">
            {t("مشاور هوش مصنوعی", "AI Advisor")}
          </span>
        </button>
      )}

      {/* CHAT PANEL */}
      {isOpen && (
        <div
          className={`w-[370px] max-w-[92vw] h-[520px] max-h-[82vh] rounded-3xl shadow-2xl flex flex-col justify-between overflow-hidden border backdrop-blur-2xl ${
            isDark
              ? "bg-[#111318]/95 border-white/12 text-stone-100"
              : "bg-white/92 border-stone-900/12 text-stone-900"
          }`}
        >
          {/* HEADER */}
          <div className="px-4 py-3.5 bg-stone-900/92 backdrop-blur-xl text-white flex justify-between items-center border-b border-white/10">
            <div className="flex items-center gap-2.5">
              <div className="p-2 bg-white/12 rounded-xl border border-white/15">
                <Bot className="w-4 h-4 text-amber-200" />
              </div>
              <div>
                <h4 className="font-bold text-xs leading-none">
                  {t("مشاور هوشمند بوتیک ساغر", "Boutique Saghar AI Advisor")}
                </h4>
                <span className="text-[10px] text-white/70 mt-1 block">
                  {t("پاسخگویی بر اساس موجودی، سایزبندی و استعلامات", "Live inventory, sizing & inquiries")}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                onClick={handleResetChat}
                className="p-1.5 rounded-lg text-white/75 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                title={t("شروع گفتگوی جدید", "Clear conversation")}
                aria-label={t("شروع گفتگوی جدید", "Clear conversation")}
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1.5 rounded-lg text-white/75 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                title={t("بستن", "Close")}
                aria-label={t("بستن", "Close")}
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* CHAT MESSAGES */}
          <div
            className={`flex-1 overflow-y-auto p-3.5 space-y-3 ${
              isDark ? "bg-black/25" : "bg-stone-50/70"
            }`}
          >
            {messages.map((m, idx) => {
              const isBot = m.sender === "bot";
              return (
                <div
                  key={idx}
                  className={`flex ${isBot ? "justify-start" : "justify-end"}`}
                >
                  <div
                    className={`max-w-[86%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed shadow-sm whitespace-pre-line ${
                      isBot
                        ? m.isError
                          ? isDark
                            ? "bg-red-950/60 text-red-100 border border-red-400/30 rounded-bs-sm"
                            : "bg-red-50 text-red-800 border border-red-200 rounded-bs-sm"
                          : isDark
                          ? "bg-white/10 text-stone-100 border border-white/12 rounded-bs-sm"
                          : "bg-white text-stone-800 border border-stone-200/80 rounded-bs-sm"
                        : "bg-stone-900 text-white border border-white/10 rounded-be-sm"
                    }`}
                  >
                    {m.isError && (
                      <div className="flex items-center gap-1.5 text-[10px] font-bold mb-1 opacity-90">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{t("خطای ارتباط با سرور", "Server Error")}</span>
                      </div>
                    )}
                    <p>{m.text}</p>
                    <span
                      className={`text-[9px] opacity-60 block mt-1 ${
                        isRtl ? "text-left" : "text-right"
                      }`}
                    >
                      {m.timestamp}
                    </span>
                  </div>
                </div>
              );
            })}

            {isTyping && (
              <div className="flex justify-start">
                <div
                  className={`rounded-2xl px-3.5 py-2.5 rounded-bs-sm text-xs flex items-center gap-1.5 border ${
                    isDark
                      ? "bg-white/10 border-white/12"
                      : "bg-white border-stone-200/80"
                  }`}
                >
                  <span className="w-1.5 h-1.5 bg-stone-400 rounded-full animate-bounce" />
                  <span className="w-1.5 h-1.5 bg-stone-400 rounded-full animate-bounce [animation-delay:0.2s]" />
                  <span className="w-1.5 h-1.5 bg-stone-400 rounded-full animate-bounce [animation-delay:0.4s]" />
                </div>
              </div>
            )}

            <div ref={threadEndRef} />
          </div>

          {/* QUICK PROMPTS */}
          <div
            className={`px-3 py-2 border-t flex flex-wrap gap-1.5 ${
              isDark
                ? "bg-[#151820]/90 border-white/10"
                : "bg-white/95 border-stone-200/70"
            }`}
          >
            {quickPrompts.map((q) => (
              <button
                key={q}
                onClick={() => handleSendMessage(q)}
                disabled={isTyping}
                className={`text-[10px] px-2.5 py-1 rounded-full transition-colors cursor-pointer border disabled:opacity-50 ${
                  isDark
                    ? "bg-white/8 hover:bg-white/15 text-stone-200 border-white/15"
                    : "bg-stone-100 hover:bg-stone-200/80 text-stone-700 border-stone-200"
                }`}
              >
                {q}
              </button>
            ))}
          </div>

          {/* INPUT BAR */}
          <div
            className={`p-3 border-t flex gap-2 ${
              isDark
                ? "bg-[#111318] border-white/10"
                : "bg-white border-stone-200/70"
            }`}
          >
            <input
              type="text"
              placeholder={t(
                "سوال درباره موجودی، سایز یا پیگیری سفارش...",
                "Ask about stock, sizes, or order status..."
              )}
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSendMessage()}
              disabled={isTyping}
              className={`flex-1 text-xs rounded-xl px-3 py-2.5 border focus:outline-none focus:ring-1 transition-colors disabled:opacity-60 ${
                isDark
                  ? "bg-white/8 border-white/15 text-white placeholder:text-stone-400 focus:ring-white/35"
                  : "bg-stone-50 border-stone-200 text-stone-900 placeholder:text-stone-400 focus:ring-stone-400"
              }`}
            />
            <button
              onClick={() => handleSendMessage()}
              disabled={isTyping || !inputVal.trim()}
              className="px-3.5 py-2.5 bg-stone-900 hover:bg-stone-800 disabled:opacity-45 text-white rounded-xl transition-all cursor-pointer border border-white/15 flex items-center justify-center"
              aria-label={t("ارسال پیام", "Send message")}
            >
              <Send className={`w-4 h-4 ${isRtl ? "-scale-x-100" : ""}`} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}


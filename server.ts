import express from "express";
import path from "path";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
app.use(express.json({ limit: "1mb" }));

const PORT = Number(process.env.PORT) || 3000;

// Initialize Google GenAI client lazily; returns null when API key is missing/placeholder
let ai: GoogleGenAI | null = null;

function getGenAI(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
    return null;
  }
  if (!ai) {
    ai = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return ai;
}

const BOUTIQUE_SAGHAR_INFO = `
نام فروشگاه: بوتیک ساغر (Boutique Saghar)
آدرس شعبه مرکزی: خیابان اصلی گوهردشت ، بین خیابان 10 و 11 شرقی ، بوتیک ساغر (کرج)
شماره‌های تماس و پشتیبانی: 09213989191 | 09336565601 | 09336565602
اینستاگرام: @saghar.online.shop
ساعات پاسخگویی و بازدید حضوری: ۱۰:۰۰ صبح الی ۲۲:۰۰ شب
بخش‌های اصلی سایت: مد و پوشاک (تمامی محصولات بانوان)، چاپ روی لباس، هنرهای دستی، فروش ویژه و پرو مجازی (Virtual Try-On)
قوانین فروشگاه:
- ضمانت اصالت کالا و امکان تعویض سایز یا مرجوعی تا ۷ روز پس از تحویل.
- ارسال از طریق پست پیشتاز یا تیپاکس (پس‌کرایه)؛ هزینه دقیق طبق اطلاعات ارسال لحظه‌ای سایت محاسبه می‌شود.
- دریافت ۱۰٪ کش‌بک آنی در کیف پول کاربری پس از ثبت سفارش.
- برای کالاهای ناموجود (stockCount === 0)، مشتری می‌تواند روی دکمه «به من اطلاع بده» بزند تا در صورت شارژ مجدد مطلع شود.
`;

function sanitizeText(value: unknown, maxLen: number): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, maxLen);
}

function sanitizeStoreContext(raw: unknown) {
  const ctx = raw && typeof raw === "object" ? (raw as Record<string, unknown>) : {};

  const products = Array.isArray(ctx.products)
    ? ctx.products.slice(0, 100).map((item: any) => ({
        id: sanitizeText(item?.id, 40),
        nameFa: sanitizeText(item?.nameFa, 140),
        nameEn: sanitizeText(item?.nameEn, 140),
        brandFa: sanitizeText(item?.brandFa, 80),
        brandEn: sanitizeText(item?.brandEn, 80),
        category: sanitizeText(item?.category, 40),
        subCategoryFa: sanitizeText(item?.subCategoryFa, 80),
        priceRial: Number.isFinite(Number(item?.priceRial)) ? Number(item.priceRial) : 0,
        originalPriceRial: Number.isFinite(Number(item?.originalPriceRial))
          ? Number(item.originalPriceRial)
          : 0,
        priceUsd: Number.isFinite(Number(item?.priceUsd)) ? Number(item.priceUsd) : 0,
        stockCount: Number.isFinite(Number(item?.stockCount)) ? Number(item.stockCount) : 0,
        inStock: Number(item?.stockCount) > 0,
        sizes: Array.isArray(item?.sizes)
          ? item.sizes.slice(0, 12).map((s: unknown) => sanitizeText(s, 24)).filter(Boolean)
          : [],
        colors: Array.isArray(item?.colors)
          ? item.colors.slice(0, 12).map((c: unknown) => sanitizeText(c, 40)).filter(Boolean)
          : [],
        isAmazingOffer: Boolean(item?.isAmazingOffer),
        rating: Number.isFinite(Number(item?.rating)) ? Number(item.rating) : 0,
      }))
    : [];

  const orders = Array.isArray(ctx.orders)
    ? ctx.orders.slice(0, 30).map((order: any) => ({
        id: sanitizeText(order?.id, 40),
        date: sanitizeText(order?.date, 30),
        status: sanitizeText(order?.status, 30),
        trackingCode: sanitizeText(order?.trackingCode, 40),
        totalRial: Number.isFinite(Number(order?.totalRial)) ? Number(order.totalRial) : 0,
        items: Array.isArray(order?.items)
          ? order.items.slice(0, 20).map((it: any) => ({
              nameFa: sanitizeText(it?.nameFa, 120),
              quantity: Number.isFinite(Number(it?.quantity)) ? Number(it.quantity) : 1,
              size: sanitizeText(it?.size, 24),
              color: sanitizeText(it?.color, 40),
            }))
          : [],
      }))
    : [];

  const restockAlerts = Array.isArray(ctx.restockAlerts)
    ? ctx.restockAlerts.slice(0, 30).map((alert: any) => ({
        productNameFa: sanitizeText(alert?.productNameFa, 140),
        notified: Boolean(alert?.notified),
        createdAt: sanitizeText(alert?.createdAt, 40),
      }))
    : [];

  const cartItems = Array.isArray(ctx.cartItems)
    ? ctx.cartItems.slice(0, 30).map((it: any) => ({
        nameFa: sanitizeText(it?.nameFa, 120),
        quantity: Number.isFinite(Number(it?.quantity)) ? Number(it.quantity) : 1,
        size: sanitizeText(it?.size, 24),
        color: sanitizeText(it?.color, 40),
        unitPriceRial: Number.isFinite(Number(it?.unitPriceRial)) ? Number(it.unitPriceRial) : 0,
      }))
    : [];

  const shippingRaw =
    ctx.shipping && typeof ctx.shipping === "object"
      ? (ctx.shipping as Record<string, unknown>)
      : {};

  return {
    currency: ctx.currency === "USD" ? "USD" : "IRT",
    preferredLanguage: ctx.isRtl === false ? "en" : "fa",
    walletBalanceRial: Number.isFinite(Number(ctx.walletBalanceRial))
      ? Number(ctx.walletBalanceRial)
      : 0,
    shipping: {
      postRial: Number.isFinite(Number(shippingRaw.postRial)) ? Number(shippingRaw.postRial) : 0,
      tipaxRial: Number.isFinite(Number(shippingRaw.tipaxRial)) ? Number(shippingRaw.tipaxRial) : 0,
    },
    products,
    orders,
    restockAlerts,
    cartItems,
  };
}

// API routes FIRST
app.post("/api/chat", async (req, res) => {
  const { message, history, storeContext } = req.body ?? {};
  const trimmedMessage = sanitizeText(message, 2000);

  if (!trimmedMessage) {
    return res.status(400).json({ error: "لطفاً پیام یا سوال خود را وارد کنید." });
  }

  const client = getGenAI();
  if (!client) {
    return res.status(503).json({
      error: "سرور هوش مصنوعی در حال حاضر فعال نیست (کلید API تنظیم نشده است).",
    });
  }

  const liveStore = sanitizeStoreContext(storeContext);

  const safeHistory = Array.isArray(history)
    ? history
        .slice(-12)
        .filter(
          (item: any) =>
            item &&
            (item.sender === "user" || item.sender === "bot") &&
            typeof item.text === "string" &&
            item.text.trim().length > 0
        )
        .map((item: any) => ({
          role: item.sender === "user" ? "مشتری" : "مشاور ساغر",
          text: sanitizeText(item.text, 1000),
        }))
    : [];

  const systemInstruction = `
شما «مشاور هوشمند بوتیک ساغر» (Boutique Saghar AI Advisor) هستید؛ مشاور رسمی، دقیق، مودب و متخصص استایل، موجودی، سایزبندی و استعلامات سایت بوتیک ساغر.

اطلاعات رسمی فروشگاه:
${BOUTIQUE_SAGHAR_INFO}

داده‌های زنده و لحظه‌ای سایت (منبع انحصاری و معتبر پاسخ‌های شما):
${JSON.stringify(liveStore)}

قوانین اکید و الزامی پاسخ‌دهی:
1. زبان پاسخ: اگر مشتری فارسی نوشت فارسی (و اگر انگلیسی نوشت انگلیسی) پاسخ دهید. لحن حرفه‌ای، صمیمی، محترمانه و مختصر باشد.
2. موجودی و تعداد (Inventory): فقط بر اساس آرایه products در داده‌های زنده پاسخ دهید. برای هر محصول که معرفی یا استعلام می‌شود، وضعیت موجودی دقیق (موجود با ذکر تعداد دقیق stockCount یا ناموجود در صورت stockCount === 0)، قیمت دقیق به ریال (و در صورت درخواست دلار) و درصد/قیمت قبل تخفیف در صورت وجود را ذکر کنید.
3. سایزبندی و رنگ‌بندی: دقیقاً همان سایزها (sizes) و رنگ‌ها (colors) که در داده محصول آمده را اعلام کنید. هیچ سایز یا رنگی را از خود اضافه یا حدس نزنید.
4. استعلام سفارش‌ها و رهگیری (Orders): در پاسخ به استعلام سفارش یا کد رهگیری، دقیقاً آرایه orders مشتری (شامل شناسه id، وضعیت status، کد رهگیری trackingCode، تاریخ و اقلام) را بررسی کنید. معادل فارسی وضعیت‌ها: pending = در انتظار پردازش، processing = در حال آماده‌سازی، shipped = ارسال شده، delivered = تحویل داده شده. اگر کد سفارش در لیست نبود، صریحاً بگویید در سوابق این نشست یافت نشد و شماره‌های پشتیبانی (09213989191 | 09336565601 | 09336565602) را اعلام کنید.
5. استعلام اطلاع‌رسانی شارژ مجدد (Restock Alerts): در پاسخ به درخواست‌های اطلاع‌رسانی موجودی، آرایه restockAlerts را بررسی کنید و اگر محصولی ناموجود است پیشنهاد دهید مشتری روی دکمه «به من اطلاع بده» کلیک کند.
6. سبد خرید، کیف پول و ارسال: از cartItems، walletBalanceRial و shipping (تیپاکس اگر ۰ باشد پس‌کرایه است) استفاده کنید.
7. عدم توهم (Zero Hallucination): هرگز محصول، تخفیف، کد تخفیف، سایز، موجودی یا کد رهگیری ساختگی ارائه ندهید.
8. قالب متن: پاسخ‌ها را منظم، خوانا، با خطوط کوتاه و بدون نمایش JSON خام یا علامت‌های شلوغ مارک‌داون (مثل ستاره‌های متعدد **) بنویسید.
`.trim();

  const conversationInput =
    safeHistory.length > 0
      ? `تاریخچه کوتاه گفتگو:\n${safeHistory
          .map((turn) => `${turn.role}: ${turn.text}`)
          .join("\n")}\n\nپیام جدید مشتری:\n${trimmedMessage}`
      : trimmedMessage;

  try {
    const interaction = await client.interactions.create({
      model: "gemini-helium",
      system_instruction: systemInstruction,
      input: conversationInput,
      generation_config: {
        thinking_level: "low",
      },
      store: false,
    });

    const replyText = interaction.output_text?.trim();
    if (!replyText) {
      return res.status(502).json({
        error: "پاسخ معتبری از سرور هوش مصنوعی دریافت نشد. لطفاً دوباره تلاش کنید.",
      });
    }

    return res.json({ text: replyText });
  } catch (err: any) {
    const status = Number(err?.status || err?.statusCode || 502);
    console.error("Gemini Interactions API error in /api/chat:", err?.message || err);
    return res.status(status >= 400 && status < 600 ? status : 502).json({
      error: "خطا در برقراری ارتباط با سرور هوش مصنوعی. لطفاً لحظاتی دیگر دوباره تلاش کنید.",
    });
  }
});

// Dedicated Gemini Decisions API client (v1beta required for gemini-decision-2)
let decisionsAi: GoogleGenAI | null = null;

function getDecisionsAI(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
    return null;
  }
  if (!decisionsAi) {
    decisionsAi = new GoogleGenAI({
      apiKey,
      apiVersion: "v1beta",
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return decisionsAi;
}

// Calibrated product fit & styling check using Gemini Decision 2 (zero output tokens)
app.post("/api/decisions/style-check", async (req, res) => {
  const { product, note } = req.body ?? {};
  if (!product || typeof product !== "object" || typeof product.nameFa !== "string") {
    return res.status(400).json({ error: "اطلاعات محصول برای بررسی ارسال نشده است." });
  }

  const trimmedNote = typeof note === "string" ? note.trim().slice(0, 500) : "";
  const client = getDecisionsAI();
  if (!client) {
    return res.status(503).json({
      error: "سرویس بررسی هوشمند در حال حاضر فعال نیست (کلید API تنظیم نشده است).",
    });
  }

  const safeProduct = {
    name_fa: String(product.nameFa).slice(0, 140),
    name_en: String(product.nameEn || "").slice(0, 140),
    brand: String(product.brandFa || product.brandEn || "").slice(0, 80),
    category: String(product.subCategoryFa || product.category || "").slice(0, 80),
    description: String(product.descriptionFa || product.descriptionEn || "").slice(0, 600),
    sizes: Array.isArray(product.sizes) ? product.sizes.slice(0, 10).map(String) : [],
    price_irr: Number(product.priceIrt || 0) * 10,
  };

  try {
    const scoreCriteria = [
      "نامناسب برای نیاز یا موقعیت ذکرشده توسط مشتری.",
      "قابل استفاده با هماهنگی و اکسسوری‌های اضافه.",
      "تناسب خوب و شیک برای بیشتر سلیقه‌ها و موقعیت‌های مشابه.",
      "انتخاب ایده‌آل، لوکس و کاملاً منطبق با درخواست مشتری.",
    ];

    const result = await client.decisions.create({
      model: "gemini-decision-2",
      input: [
        { type: "text", text: `PRODUCT=${JSON.stringify(safeProduct)}\n` },
        {
          type: "text",
          text: `CUSTOMER_NOTE=${JSON.stringify(
            trimmedNote || "ارزیابی کلی این محصول برای استایل مجلسی و روزمره شیک"
          )}`,
        },
      ],
      questions: {
        suitable_for_request: {
          type: "noul",
          instructions:
            "Is the garment/item in PRODUCT suitable for the occasion, preference, and styling described in CUSTOMER_NOTE?",
          criteria: {
            true_description: "The product matches the style, formality, season, or occasion requested.",
            false_description: "The product conflicts with the formality, season, or preference requested.",
          },
        },
        best_styling_lane: {
          type: "choice",
          instructions: "Which single styling lane best fits PRODUCT given CUSTOMER_NOTE?",
          criteria: {
            formal_evening: "Evening parties, weddings, gala dinners, and luxury formal wear.",
            daily_casual: "Everyday chic, office, cafe outings, and comfortable daytime wear.",
            gift_ready: "Premium accessories, jewelry, or handcrafted pieces ideal as a gift.",
            custom_print_match: "Apparel suited for personalized graphic or silk-screen printing.",
          },
        },
        match_score: {
          type: "score",
          instructions:
            "Rate how strongly PRODUCT matches CUSTOMER_NOTE as a boutique styling choice on an ordered rubric from lowest to highest.",
          criteria: scoreCriteria,
        },
      },
    });

    if (!result.answers) {
      return res.status(400).json({
        error: "پاسخی برای این ورودی برگردانده نشد. لطفاً توضیح دیگری وارد کنید.",
        prompt_feedback: result.prompt_feedback ?? null,
      });
    }

    const suitable = result.answers.suitable_for_request;
    const lane = result.answers.best_styling_lane;
    const score = result.answers.match_score;

    return res.json({
      suitable_for_request:
        suitable?.type === "noul"
          ? { noul: suitable.noul, confidence: suitable.confidence }
          : null,
      best_styling_lane:
        lane?.type === "choice"
          ? {
              choice: lane.choice,
              confidence: lane.confidence,
              probabilities: lane.probabilities,
            }
          : null,
      match_score:
        score?.type === "score"
          ? {
              score: score.score,
              normalized: score.score / (scoreCriteria.length - 1),
              confidence: score.confidence,
              probabilities: score.probabilities,
              legend: score.legend,
              max_index: scoreCriteria.length - 1,
            }
          : null,
    });
  } catch (err: any) {
    const status = Number(err?.status || err?.statusCode || 502);
    console.error("Gemini Decisions API error:", err?.message || err);
    return res.status(status >= 400 && status < 600 ? status : 502).json({
      error: "خطا در ارزیابی هوشمند محصول. لطفاً دوباره تلاش کنید.",
    });
  }
});

// Mock Report Export Endpoints
app.post("/api/reports/export", (req, res) => {
  const { data, format } = req.body;
  
  if (format === "excel") {
    res.setHeader("Content-Type", "text/csv; charset=utf-8");
    res.setHeader("Content-Disposition", "attachment; filename=luxeaura-sales-report.csv");
    
    // Simple CSV content creation
    let csv = "\uFEFF"; // UTF-8 BOM for Excel Farsi characters support
    csv += "کد سفارش,تاریخ,مشتری,مبلغ کل (تومان),وضعیت پرداخت,کد رهگیری\n";
    csv += "LX-9012,1405/03/15,سارا کریمی,8750000,موفق,TRK-98310\n";
    csv += "LX-8834,1405/03/18,نگین رضایی,14200000,موفق,TRK-44109\n";
    csv += "LX-7611,1405/03/20,آزاده محمدی,5600000,موفق,TRK-22019\n";
    csv += "LX-6623,1405/03/22,دنیا احمدی,4200000,موفق,TRK-77112\n";
    csv += "LX-5510,1405/03/23,رویا حسینی,18500000,موفق,TRK-88123\n";
    
    return res.send(csv);
  }
  
  return res.status(400).json({ error: "Unsupported format" });
});

// Vite middleware configuration for development
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Luxury Women Boutique Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();

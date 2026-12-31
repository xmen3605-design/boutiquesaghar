import React, { useState } from "react";
import { CheckCircle2, Loader2, Sparkles, AlertCircle, Tag } from "lucide-react";
import { Product } from "../types";

interface StyleDecisionResponse {
  suitable_for_request: {
    noul: number;
    confidence: number;
  } | null;
  best_styling_lane: {
    choice: string;
    confidence: number;
    probabilities: Record<string, number>;
  } | null;
  match_score: {
    score: number;
    normalized: number;
    confidence: number;
    probabilities: Record<string, number>;
    legend: Record<string, string>;
    max_index: number;
  } | null;
}

interface StyleDecisionCheckProps {
  product: Product;
  isRtl: boolean;
}

const LANE_LABELS: Record<string, { fa: string; en: string }> = {
  formal_evening: { fa: "مجلسی و شب", en: "Formal / Evening" },
  daily_casual: { fa: "روزمره شیک", en: "Daily Chic" },
  gift_ready: { fa: "مناسب هدیه", en: "Gift Ready" },
  custom_print_match: { fa: "مناسب چاپ سفارشی", en: "Custom Print Match" },
};

export default function StyleDecisionCheck({ product, isRtl }: StyleDecisionCheckProps) {
  const [note, setNote] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<StyleDecisionResponse | null>(null);

  const t = (fa: string, en: string) => (isRtl ? fa : en);

  const handleEvaluate = async () => {
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const res = await fetch("/api/decisions/style-check", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          product: {
            nameFa: product.nameFa,
            nameEn: product.nameEn,
            brandFa: product.brandFa,
            brandEn: product.brandEn,
            subCategoryFa: product.subCategoryFa,
            category: product.category,
            descriptionFa: product.descriptionFa,
            descriptionEn: product.descriptionEn,
            sizes: product.sizes,
            priceIrt: product.priceIrt,
          },
          note,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data?.error || t("خطا در ارزیابی محصول.", "Failed to evaluate product."));
        return;
      }
      setResult(data as StyleDecisionResponse);
    } catch {
      setError(t("ارتباط با سرور برقرار نشد.", "Could not reach server."));
    } finally {
      setLoading(false);
    }
  };

  const pct = (val: number) => `${Math.round(Math.max(0, Math.min(1, val)) * 100)}%`;

  return (
    <div className="rounded-2xl border border-stone-200/70 bg-stone-50/70 p-3 space-y-2.5">
      <div className="flex items-center justify-between gap-2">
        <span className="text-[11px] font-bold text-stone-800 flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5 text-amber-600 shrink-0" />
          {t("بررسی هوشمند تناسب استایل", "Smart Style Fit Check")}
        </span>
      </div>

      <div className="flex items-center gap-2">
        <input
          type="text"
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder={t("مثلاً: مهمانی عصر تابستانه، هدیه تولد...", "e.g., summer evening party, birthday gift...")}
          className="flex-1 min-w-0 rounded-xl border border-stone-200 bg-white/80 px-3 py-1.5 text-[11px] text-stone-800 placeholder:text-stone-400 focus:outline-none focus:ring-1 focus:ring-stone-400"
          maxLength={300}
        />
        <button
          type="button"
          onClick={handleEvaluate}
          disabled={loading}
          className="shrink-0 rounded-xl bg-stone-900 hover:bg-stone-800 disabled:opacity-60 text-white px-3 py-1.5 text-[11px] font-bold transition-colors flex items-center gap-1.5 cursor-pointer"
        >
          {loading ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <CheckCircle2 className="w-3.5 h-3.5" />}
          <span>{t("ارزیابی", "Check")}</span>
        </button>
      </div>

      {error && (
        <div className="flex items-start gap-1.5 rounded-xl bg-red-50/90 border border-red-200/80 px-2.5 py-2 text-[10px] text-red-700">
          <AlertCircle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
          <span>{error}</span>
        </div>
      )}

      {result && (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 pt-1 text-[10px]">
          {result.suitable_for_request && (
            <div className="rounded-xl bg-white/85 border border-stone-200/60 p-2">
              <span className="text-stone-500 block">{t("احتمال تناسب", "Suitability")}</span>
              <strong className="text-xs font-bold text-stone-900 mt-0.5 block">
                {pct(result.suitable_for_request.noul)}
              </strong>
            </div>
          )}

          {result.best_styling_lane && (
            <div className="rounded-xl bg-white/85 border border-stone-200/60 p-2">
              <span className="text-stone-500 flex items-center gap-1">
                <Tag className="w-3 h-3" />
                {t("بهترین کاربرد", "Best Lane")}
              </span>
              <strong className="text-[11px] font-bold text-stone-900 mt-0.5 block truncate">
                {LANE_LABELS[result.best_styling_lane.choice]
                  ? t(
                      LANE_LABELS[result.best_styling_lane.choice].fa,
                      LANE_LABELS[result.best_styling_lane.choice].en
                    )
                  : result.best_styling_lane.choice}
              </strong>
            </div>
          )}

          {result.match_score && (
            <div className="rounded-xl bg-white/85 border border-stone-200/60 p-2">
              <span className="text-stone-500 block">{t("امتیاز تطابق", "Match Score")}</span>
              <strong className="text-xs font-bold text-stone-900 mt-0.5 block">
                {pct(result.match_score.normalized)} ({result.match_score.score.toFixed(1)}/{result.match_score.max_index})
              </strong>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

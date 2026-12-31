import React, { useState } from "react";
import { AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";
import { Download, Printer, TrendingUp, DollarSign, Calendar, Sparkles, ShoppingBag, FileSpreadsheet, Eye } from "lucide-react";

interface AnalyticsPanelProps {
  isRtl: boolean;
  currency: "IRT" | "USD";
}

export default function AnalyticsPanel({ isRtl, currency }: AnalyticsPanelProps) {
  const [selectedMonth, setSelectedMonth] = useState("all");
  const [isExporting, setIsExporting] = useState(false);
  const [exportError, setExportError] = useState<string | null>(null);

  const t = (fa: string, en: string) => (isRtl ? fa : en);

  // High-fidelity Mock monthly analytics data
  const monthlyData = [
    { name: t("فروردین", "Apr"), sales: 245000000, marketAvg: 195000000, customers: 310 },
    { name: t("اردیبهشت", "May"), sales: 310000000, marketAvg: 220000000, customers: 420 },
    { name: t("خرداد", "Jun"), sales: 480000000, marketAvg: 280000000, customers: 590 },
    { name: t("تیر", "Jul"), sales: 410000000, marketAvg: 260000000, customers: 510 },
    { name: t("مرداد", "Aug"), sales: 530000000, marketAvg: 310000000, customers: 680 },
    { name: t("شهریور", "Sep"), sales: 620000000, marketAvg: 340000000, customers: 750 }
  ];

  // Raw transaction ledger records
  const ledgerRecords = [
    { id: "LX-9012", client: "سارا کریمی", date: "1405/03/15", total: 8750000, status: "successful", code: "TRK-98310" },
    { id: "LX-8834", client: "نگین رضایی", date: "1405/03/18", total: 14200000, status: "successful", code: "TRK-44109" },
    { id: "LX-7611", client: "آزاده محمدی", date: "1405/03/20", total: 5600000, status: "successful", code: "TRK-22019" },
    { id: "LX-6623", client: "دنیا احمدی", date: "1405/03/22", total: 4200000, status: "successful", code: "TRK-77112" },
    { id: "LX-5510", client: "رویا حسینی", date: "1405/03/23", total: 18500000, status: "successful", code: "TRK-88123" }
  ];

  // Convert IRT prices to USD on the fly
  const formatValue = (val: number) => {
    if (currency === "USD") {
      return `$${Math.round(val / 50000)}`;
    }
    return `${(val / 1000000).toFixed(1)}M`;
  };

  // Excel CSV Export trigger
  const handleExportExcel = async () => {
    setIsExporting(true);
    setExportError(null);
    try {
      const response = await fetch("/api/reports/export", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ format: "excel", data: ledgerRecords })
      });

      if (!response.ok) throw new Error("Export failed");

      const csvContent = await response.text();
      
      // Trigger browser file download
      const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
      const link = document.createElement("a");
      const url = URL.createObjectURL(blob);
      link.setAttribute("href", url);
      link.setAttribute("download", `luxeaura-sales-report-${Date.now()}.csv`);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

    } catch (err) {
      console.error("Failed to export Excel:", err);
      setExportError(isRtl ? "خطا در استخراج فایل اکسل" : "Failed to export Excel file");
    } finally {
      setIsExporting(false);
    }
  };

  // Print PDF Simulated Receipt
  const handlePrintPDF = () => {
    window.print();
  };

  return (
    <div className="w-full bg-white py-14 px-4 md:px-8 border-b border-gray-100">
      <div className="max-w-7xl mx-auto">
        
        {/* SECTION HEADER */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 bg-rose-50 text-rose-700 text-xs px-2.5 py-1 rounded-full font-bold uppercase mb-2">
              <TrendingUp className="w-3.5 h-3.5" />
              <span>{t("سامانه هوش تجاری و تحلیل بازار", "Prestige Business Intelligence Console")}</span>
            </div>
            <h2 className="text-2xl md:text-3xl font-serif font-bold text-gray-900 leading-tight">
              {t("گزارش‌گیری پیشرفته و مقایسه بازار", "Market Performance Analytics & Exports")}
            </h2>
          </div>

          <div className="flex flex-wrap gap-2.5">
            {/* Excel download btn */}
            <button
              onClick={handleExportExcel}
              disabled={isExporting}
              className="bg-emerald-600 hover:bg-emerald-700 text-white font-medium text-xs px-4 py-2.5 rounded-xl transition-all flex items-center gap-2 cursor-pointer shadow-sm disabled:opacity-50"
              id="export-excel-btn"
            >
              <FileSpreadsheet className="w-4 h-4" />
              <span>{isExporting ? t("در حال خروجی...", "Exporting...") : t("خروجی اکسل (Excel / CSV)", "Export to Excel")}</span>
            </button>

            {/* PDF print btn */}
            <button
              onClick={handlePrintPDF}
              className="bg-gray-900 hover:bg-gray-800 text-white font-medium text-xs px-4 py-2.5 rounded-xl transition-all flex items-center gap-2 cursor-pointer shadow-sm"
              id="print-pdf-btn"
            >
              <Printer className="w-4 h-4" />
              <span>{t("چاپ گزارش / خروجی PDF", "Print / Export PDF")}</span>
            </button>
          </div>
        </div>

        {exportError && (
          <div className="mb-6 p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-bold">
            {exportError}
          </div>
        )}

        {/* METRICS SUMMARY STATS */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          <div className="bg-rose-50/40 border border-rose-100 rounded-2xl p-6 flex justify-between items-center">
            <div className="space-y-1">
              <span className="text-gray-500 text-xs font-medium block">{t("فروش کل فصل جاری", "Total Season Revenue")}</span>
              <span className="text-2xl font-black text-gray-900 tracking-tight font-sans">
                {currency === "IRT" ? "۲۵,۹۰۰,۰۰۰,۰۰۰ ریال" : "$۵۱,۸۰۰"}
              </span>
              <span className="text-[10px] text-emerald-600 font-bold block">↑ ۲۴.۳٪ نسبت به فصل قبل</span>
            </div>
            <div className="p-3.5 bg-rose-500 text-white rounded-2xl">
              <DollarSign className="w-5 h-5" />
            </div>
          </div>

          <div className="bg-slate-50/50 border border-gray-100 rounded-2xl p-6 flex justify-between items-center">
            <div className="space-y-1">
              <span className="text-gray-500 text-xs font-medium block">{t("تعداد تراکنش‌های نهایی شده", "Successful Orders")}</span>
              <span className="text-2xl font-black text-gray-900 tracking-tight font-sans">۳,۲۶۰ {t("سفارش", "Orders")}</span>
              <span className="text-[10px] text-emerald-600 font-bold block">↑ ۱۲٪ جذب مشتریان بین‌المللی</span>
            </div>
            <div className="p-3.5 bg-gray-900 text-white rounded-2xl">
              <ShoppingBag className="w-5 h-5" />
            </div>
          </div>

          <div className="bg-amber-50/30 border border-amber-100 rounded-2xl p-6 flex justify-between items-center">
            <div className="space-y-1">
              <span className="text-gray-500 text-xs font-medium block">{t("نرخ بازگشت مشتری (LTV)", "Customer LTV Rate")}</span>
              <span className="text-2xl font-black text-gray-900 tracking-tight font-sans">۴۸.۵٪</span>
              <span className="text-[10px] text-amber-700 font-bold block">★ ممتاز در رده فروشگاه‌های لوکس</span>
            </div>
            <div className="p-3.5 bg-amber-500 text-white rounded-2xl">
              <Calendar className="w-5 h-5" />
            </div>
          </div>
        </div>

        {/* CHARTS CONTAINER GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-10">
          
          {/* CHART 1: MONTHLY SALES AREA CHART */}
          <div className="border border-gray-100 rounded-3xl p-6 shadow-sm bg-gray-50/50">
            <div className="flex justify-between items-center mb-6 border-b border-gray-200 pb-3">
              <h4 className="font-bold text-gray-800 text-sm">{t("تحلیل فروش ماهانه بوتیک", "Monthly Boutique Revenue Trend")}</h4>
              <span className="text-[10px] text-rose-500 font-sans uppercase font-bold tracking-widest">{t("مبالغ به ده میلیون ریال", "Values in Ten Million Rials")}</span>
            </div>

            <div className="h-72 w-full font-sans">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={monthlyData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#f43f5e" stopOpacity={0.25}/>
                      <stop offset="95%" stopColor="#f43f5e" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                  <XAxis dataKey="name" stroke="#9CA3AF" fontSize={11} tickLine={false} />
                  <YAxis tickFormatter={formatValue} stroke="#9CA3AF" fontSize={11} tickLine={false} />
                  <Tooltip formatter={(value: any) => [currency === "IRT" ? `${((value * 10)/1000000).toFixed(0)}M ریال` : `$${Math.round(value/50000)}`, t("فروش ما", "Our Revenue")]} />
                  <Area type="monotone" dataKey="sales" stroke="#f43f5e" strokeWidth={3} fillOpacity={1} fill="url(#colorSales)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* CHART 2: LUXEAURA VS LOCAL MARKET AVERAGE */}
          <div className="border border-gray-100 rounded-3xl p-6 shadow-sm bg-gray-50/50">
            <div className="flex justify-between items-center mb-6 border-b border-gray-200 pb-3">
              <h4 className="font-bold text-gray-800 text-sm">{t("نمودار مقایسه‌ای LuxeAura با میانگین بازار لوکس", "LuxeAura vs Industry Luxury Benchmark")}</h4>
              <span className="text-[10px] text-amber-500 font-sans uppercase font-bold tracking-widest">{t("تحلیل رقابت", "Market Index")}</span>
            </div>

            <div className="h-72 w-full font-sans">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={monthlyData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E5E7EB" />
                  <XAxis dataKey="name" stroke="#9CA3AF" fontSize={11} tickLine={false} />
                  <YAxis tickFormatter={formatValue} stroke="#9CA3AF" fontSize={11} tickLine={false} />
                  <Tooltip formatter={(value: any) => [currency === "IRT" ? `${((value * 10)/1000000).toFixed(0)}M ریال` : `$${Math.round(value/50000)}`]} />
                  <Legend verticalAlign="top" height={36} iconSize={10} fontSize={11} />
                  <Bar dataKey="sales" name={t("بوتیک لوکس LuxeAura", "LuxeAura Boutique")} fill="#f43f5e" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="marketAvg" name={t("میانگین بازار مد لوکس", "Industry Average")} fill="#94a3b8" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

        </div>

        {/* LEDGER TABLE */}
        <div className="border border-gray-100 rounded-3xl shadow-sm overflow-hidden text-xs">
          <div className="p-5 bg-gray-50 border-b border-gray-100 flex justify-between items-center">
            <h4 className="font-bold text-gray-800 text-sm">{t("آخرین فاکتورهای ثبت شده", "Active Sales Ledger / Invoices")}</h4>
            <span className="text-[10px] font-sans font-bold text-rose-500 uppercase">Live Audit Vault</span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-right border-collapse">
              <thead>
                <tr className="bg-gray-100/50 text-gray-500 border-b border-gray-200">
                  <th className="p-3 font-bold">{t("کد سفارش", "Invoice ID")}</th>
                  <th className="p-3 font-bold">{t("نام مشتری", "Customer Name")}</th>
                  <th className="p-3 font-bold">{t("تاریخ ثبت فاکتور", "Transaction Date")}</th>
                  <th className="p-3 font-bold">{t("مبلغ کل تراکنش", "Amount Paid")}</th>
                  <th className="p-3 font-bold">{t("وضعیت درگاه پرداخت", "Gateway Status")}</th>
                  <th className="p-3 font-bold">{t("کد رهگیری پست", "Postal Tracking Code")}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 text-gray-700">
                {ledgerRecords.map((r) => (
                  <tr key={r.id} className="hover:bg-rose-50/20 transition-colors">
                    <td className="p-3 font-mono font-bold text-rose-600">{r.id}</td>
                    <td className="p-3 font-bold">{r.client}</td>
                    <td className="p-3 text-gray-500">{r.date}</td>
                    <td className="p-3 font-sans font-black">
                      {currency === "IRT"
                        ? `${(r.total * 10).toLocaleString("fa-IR")} ریال`
                        : `$${Math.round(r.total / 50000)}`}
                    </td>
                    <td className="p-3">
                      <span className="text-[10px] bg-emerald-50 text-emerald-800 px-2 py-0.5 rounded-full font-bold uppercase border border-emerald-100">
                        {t("موفق (سامان)", "Paid")}
                      </span>
                    </td>
                    <td className="p-3 font-mono text-gray-400">{r.code}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </div>
  );
}

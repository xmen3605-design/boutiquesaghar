import React, { useState } from "react";
import { CreditCard, ShieldCheck, Check, Info, Lock } from "lucide-react";

interface PaymentSimulatorProps {
  isRtl: boolean;
  currency: "IRT" | "USD";
  totalPrice: number;
  onPaymentSuccess: (method: "card" | "wallet") => void;
  onClose: () => void;
  walletBalance: number;
}

export default function PaymentSimulator({
  isRtl,
  currency,
  totalPrice,
  onPaymentSuccess,
  onClose,
  walletBalance,
}: PaymentSimulatorProps) {
  const [cardNumber, setCardNumber] = useState("");
  const [cardHolder, setCardHolder] = useState("");
  const [cardExpiry, setCardExpiry] = useState("");
  const [cardCvv, setCardCvv] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [activeMethod, setActiveMethod] = useState<"card" | "wallet">("card");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const t = (fa: string, en: string) => (isRtl ? fa : en);

  const handlePay = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    
    if (activeMethod === "wallet" && walletBalance < totalPrice) {
      setErrorMsg(isRtl ? "موجودی کیف پول شما کافی نیست! لطفاً آن را شارژ کنید." : "Insufficient wallet balance!");
      return;
    }

    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      onPaymentSuccess(activeMethod);
    }, 2000);
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[110] flex items-center justify-center p-4 animate-fade-in text-xs text-gray-800">
      <div className="bg-white rounded-3xl shadow-2xl max-w-md w-full overflow-hidden border border-gray-100 flex flex-col justify-between">
        
        {/* HEADER */}
        <div className="p-5 bg-gradient-to-r from-rose-500 to-rose-400 text-white flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Lock className="w-4 h-4 text-rose-100" />
            <h3 className="font-bold text-sm">{t("درگاه پرداخت امن الکترونیک", "Secure Payment Gateway")}</h3>
          </div>
          <span className="text-[10px] uppercase font-bold tracking-widest text-rose-100 font-sans">Saman Bank SSL</span>
        </div>

        {/* METHOD TOGGLE */}
        <div className="p-5 pb-0">
          <div className="flex bg-gray-50 p-1 rounded-xl border border-gray-100 mb-4">
            <button
              onClick={() => setActiveMethod("card")}
              className={`flex-1 py-2 text-center rounded-lg transition-all font-bold cursor-pointer ${
                activeMethod === "card" ? "bg-white text-gray-900 shadow-sm" : "text-gray-500"
              }`}
            >
              {t("کارت‌های شتاب بانک سامان", "Saman Debit/Credit Card")}
            </button>
            <button
              onClick={() => setActiveMethod("wallet")}
              className={`flex-1 py-2 text-center rounded-lg transition-all font-bold cursor-pointer ${
                activeMethod === "wallet" ? "bg-white text-gray-900 shadow-sm" : "text-gray-500"
              }`}
            >
              {t("کیف پول الکترونیک (Electronic Wallet)", "Electronic Wallet")}
            </button>
          </div>
        </div>

        {/* BODY FORM */}
        <form onSubmit={handlePay} className="p-5 space-y-4">
          {errorMsg && (
            <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-[11px] font-bold">
              {errorMsg}
            </div>
          )}
          
          {activeMethod === "card" ? (
            <div className="space-y-3">
              {/* Card visual representation */}
              <div className="bg-gradient-to-tr from-slate-900 to-slate-800 text-white rounded-xl p-4 flex flex-col justify-between h-36 relative overflow-hidden font-mono shadow-md">
                <div className="absolute -right-12 -bottom-12 w-32 h-32 bg-rose-500/10 rounded-full blur-2xl"></div>
                
                <div className="flex justify-between items-start z-10">
                  <span className="text-[10px] tracking-widest font-sans font-bold text-rose-300">SHETAB INTEGRATION</span>
                  <span className="text-sm font-bold text-gray-300">Saman bank</span>
                </div>

                <div className="text-sm tracking-widest font-sans font-bold z-10 py-1">
                  {cardNumber || "••••  ••••  ••••  ••••"}
                </div>

                <div className="flex justify-between items-end z-10 text-[9px] text-gray-400">
                  <div>
                    <span className="block text-[8px] uppercase">{t("دارنده کارت", "CARD HOLDER")}</span>
                    <span className="text-white font-medium">{cardHolder || "SARAH KARIMI"}</span>
                  </div>
                  <div>
                    <span className="block text-[8px] uppercase">{t("انقضا", "EXPIRY")}</span>
                    <span className="text-white font-medium">{cardExpiry || "08/29"}</span>
                  </div>
                </div>
              </div>

              {/* Input Fields */}
              <div className="space-y-2.5">
                <div>
                  <label className="block text-gray-500 font-bold mb-1">{t("شماره کارت ۱۶ رقمی شتاب:", "Card Number:")}</label>
                  <input
                    type="text"
                    maxLength={19}
                    placeholder="6219 8610 4423 9012"
                    value={cardNumber}
                    onChange={(e) => setCardNumber(e.target.value)}
                    required
                    className="w-full bg-gray-50 border border-gray-200 p-2.5 rounded-lg focus:ring-1 focus:ring-rose-400 focus:outline-none font-mono"
                  />
                </div>

                <div>
                  <label className="block text-gray-500 font-bold mb-1">{t("نام دارنده کارت:", "Cardholder Name:")}</label>
                  <input
                    type="text"
                    placeholder="سارا کریمی"
                    value={cardHolder}
                    onChange={(e) => setCardHolder(e.target.value)}
                    required
                    className="w-full bg-gray-50 border border-gray-200 p-2.5 rounded-lg focus:ring-1 focus:ring-rose-400 focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-gray-500 font-bold mb-1">{t("تاریخ انقضا:", "Expiry Date:")}</label>
                    <input
                      type="text"
                      placeholder="05/30"
                      maxLength={5}
                      value={cardExpiry}
                      onChange={(e) => setCardExpiry(e.target.value)}
                      required
                      className="w-full bg-gray-50 border border-gray-200 p-2.5 rounded-lg focus:ring-1 focus:ring-rose-400 focus:outline-none font-mono text-center"
                    />
                  </div>
                  <div>
                    <label className="block text-gray-500 font-bold mb-1">{t("کد امنیتی CVV2:", "CVV2 Code:")}</label>
                    <input
                      type="password"
                      placeholder="•••"
                      maxLength={4}
                      value={cardCvv}
                      onChange={(e) => setCardCvv(e.target.value)}
                      required
                      className="w-full bg-gray-50 border border-gray-200 p-2.5 rounded-lg focus:ring-1 focus:ring-rose-400 focus:outline-none font-mono text-center"
                    />
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="p-4 bg-rose-50/40 rounded-2xl border border-rose-100 text-center space-y-3">
              <span className="text-xl">🌸</span>
              <h4 className="font-bold text-rose-800">{t("پرداخت مستقیم با اعتبار کیف پول الکترونیک", "Pay directly using your Electronic Wallet balance")}</h4>
              
              <div className="py-2.5 bg-white border border-rose-100 rounded-xl max-w-xs mx-auto">
                <span className="text-[10px] text-gray-400 block mb-1">{t("موجودی کیف پول شما:", "Your Available Balance:")}</span>
                <span className="text-base font-black text-rose-600 font-sans">
                   {currency === "IRT" ? `${(walletBalance * 10).toLocaleString("fa-IR")} ریال` : `$${(walletBalance/50000).toLocaleString()}`}
                </span>
              </div>

              <p className="text-[10px] text-rose-600">
                {t("⚡ پرداخت فوری با کلیک روی دکمه پرداخت انجام خواهد شد و ۱۰٪ کش‌بک خرید بلافاصله بازخواهد گشت.", 
                "Instant payout. 10% cash back rebate is credited instantly back to your profile upon completion.")}
              </p>
            </div>
          )}

          {/* Pricing breakdown */}
          <div className="p-3 bg-gray-50 rounded-xl border border-gray-100 space-y-1 text-[11px]">
            <div className="flex justify-between text-gray-500">
              <span>{t("جمع کل سبد خرید:", "Subtotal:")}</span>
              <span className="font-sans">
                {currency === "IRT" ? `${(totalPrice * 10).toLocaleString("fa-IR")} ریال` : `$${Math.round(totalPrice/50000)}`}
              </span>
            </div>
            <div className="flex justify-between text-emerald-600 font-bold">
              <span>{t("کش‌بک هدیه (۱۰٪ پس از پرداخت):", "Gift Cashback (10% back):")}</span>
              <span className="font-sans">
                +{currency === "IRT" ? `${(Math.round(totalPrice*0.1) * 10).toLocaleString("fa-IR")} ریال` : `$${Math.round(totalPrice*0.1/50000)}`}
              </span>
            </div>
          </div>

          {/* Submit Action and Cancel options */}
          <div className="grid grid-cols-2 gap-3 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="bg-gray-100 hover:bg-gray-200 text-gray-700 font-bold py-3 rounded-xl transition-all cursor-pointer text-center"
            >
              {t("انصراف و بازگشت", "Cancel")}
            </button>
            <button
              type="submit"
              disabled={isProcessing}
              className="bg-rose-500 hover:bg-rose-600 text-white font-bold py-3 rounded-xl transition-all cursor-pointer flex justify-center items-center gap-1.5"
            >
              {isProcessing ? (
                <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
              ) : (
                <>
                  <ShieldCheck className="w-4 h-4" />
                  <span>{t("تایید و پرداخت نهایی", "Confirm Payout")}</span>
                </>
              )}
            </button>
          </div>

        </form>

      </div>
    </div>
  );
}

import React, { useState, useEffect } from "react";
import { Wallet as WalletIcon, ArrowUpRight, ArrowDownLeft, ShieldCheck, RefreshCw, MessageSquare, Plus, Bell, Smartphone, Send, SendHorizontal, Ticket as TicketIcon, Check, Settings, Eye, Instagram, MessageCircle, AlertTriangle, Users, BarChart3, Mail, PackageCheck, Download, FileCode, Layers, CheckCircle2 } from "lucide-react";
import { Ticket, TicketMessage, Wallet, WalletTransaction, Order, SmsCampaign, BrandItem, RestockAlert, SimulatedNotification } from "../types";
import AnalyticsPanel from "./AnalyticsPanel";

interface UserDashboardProps {
  isRtl: boolean;
  currency: "IRT" | "USD";
  wallet: Wallet;
  setWallet: React.Dispatch<React.SetStateAction<Wallet>>;
  orders: Order[];
  setOrders: React.Dispatch<React.SetStateAction<Order[]>>;
  shippingCosts: { post: number; tipax: number };
  setShippingCosts: React.Dispatch<React.SetStateAction<{ post: number; tipax: number }>>;
  subcategoryBackgrounds: Record<string, string>;
  setSubcategoryBackgrounds: React.Dispatch<React.SetStateAction<Record<string, string>>>;
  brandsList: BrandItem[];
  setBrandsList: React.Dispatch<React.SetStateAction<BrandItem[]>>;
  restockAlerts?: RestockAlert[];
  notifications?: SimulatedNotification[];
  onSimulateRestock?: (productId: string) => void;
  onMarkNotificationsRead?: () => void;
}

export default function UserDashboard({
  isRtl,
  currency,
  wallet,
  setWallet,
  orders,
  setOrders,
  shippingCosts,
  setShippingCosts,
  subcategoryBackgrounds,
  setSubcategoryBackgrounds,
  brandsList,
  setBrandsList,
  restockAlerts = [],
  notifications = [],
  onSimulateRestock,
  onMarkNotificationsRead,
}: UserDashboardProps) {
  const [activeTab, setActiveTab] = useState<"wallet" | "tickets" | "notifications" | "sync" | "campaigns" | "admin" | "analytics" | "wordpress">("wallet");
  const unreadNotificationsCount = notifications.filter((n) => !n.read).length;
  
  // Ticketing States
  const [tickets, setTickets] = useState<Ticket[]>([
    {
      id: "TCK-1092",
      title: "درخواست تعویض سایز پیراهن ابریشمی",
      departmentFa: "مرجوعی و تعویض کالا",
      departmentEn: "Returns & Exchanges",
      status: "pending",
      createdAt: "1405/03/20",
      messages: [
        {
          id: "m1",
          sender: "user",
          text: "سلام خسته نباشید. من پیراهن ابریشمی را در سایز S سفارش داده بودم ولی کمی برایم تنگ است. چطور می‌توانم آن را با سایز M تعویض کنم؟",
          timestamp: "11:20"
        },
        {
          id: "m2",
          sender: "support",
          text: "سلام سارا کاربری عزیز. مشکلی نیست، پیک اختصاصی فردا ساعت ۱۲ ظهر برای تحویل کار سایز S و تقدیم سایز M خدمت شما می‌رسد. هزینه ارسال نیز کاملاً رایگان است.",
          timestamp: "12:05"
        }
      ]
    },
    {
      id: "TCK-0841",
      title: "راهنمایی خرید عطر نیش لومیر",
      departmentFa: "مشاوره استایل و فروش",
      departmentEn: "Sales & Styling",
      status: "closed",
      createdAt: "1405/03/18",
      messages: [
        {
          id: "m3",
          sender: "user",
          text: "آیا رایحه عطر لومیر برای فصل تابستان مناسب و خنک است؟",
          timestamp: "09:30"
        },
        {
          id: "m4",
          sender: "ai",
          text: "بله مشتری گرامی. عطر Lumière حاوی نت‌های یاسمن صورتی و چوب صندل ملایم است که با حس تازگی و طراوت به عنوان یکی از عطرهای بسیار محبوب تابستانی شناخته می‌شود.",
          timestamp: "09:32"
        }
      ]
    }
  ]);
  const [selectedTicketId, setSelectedTicketId] = useState<string | null>("TCK-1092");
  const [newTicketTitle, setNewTicketTitle] = useState("");
  const [newTicketDept, setNewTicketDept] = useState("Sales & Styling");
  const [newTicketMsg, setNewTicketMsg] = useState("");
  const [replyText, setReplyText] = useState("");

  // Social Inventory Sync Simulation States
  const [syncLogs, setSyncLogs] = useState<string[]>(["سیستم همگام‌ساز آنلاین بارگذاری شد."]);
  const [isSyncing, setIsSyncing] = useState(false);
  const [syncStatus, setSyncStatus] = useState<"connected" | "idle" | "error">("connected");

  // SMS Marketing Campaigns States
  const [campaigns, setCampaigns] = useState<SmsCampaign[]>([
    {
      id: "CMP-881",
      title: "کمپین فستیوال تخفیف‌های پاستلی",
      messageFa: "بانوی گرامی، کالکشن جدید پیراهن‌های ابریشمی صورتی پاستلی با ۱۰٪ کش‌بک آنی رسید! خرید در: LuxeAura.ir",
      messageEn: "Dear Lady, the new Pink Pastel silk collection is here with 10% instant cashback! Shop at: LuxeAura.ir",
      targetAudience: "مشتریان VIP وفادار",
      status: "sent",
      recipientCount: 2450,
      sentDate: "1405/03/22"
    },
    {
      id: "CMP-902",
      title: "اطلاع‌رسانی فروش شگفت‌انگیز آخر هفته",
      messageFa: "فقط تا ساعت ۱۲ امشب! شاهکارهای طراحی گوچی و شنل را با ۴۰٪ تخفیف ویژه تصاحب کنید. LuxeAura.ir",
      messageEn: "Only until midnight! Claim Gucci & Chanel masterpieces with 40% VIP discounts. LuxeAura.ir",
      targetAudience: "تمام کاربران ثبت‌نام شده",
      status: "scheduled",
      recipientCount: 12400
    }
  ]);
  const [newCampaignTitle, setNewCampaignTitle] = useState("");
  const [newCampaignMsg, setNewCampaignMsg] = useState("");
  const [newCampaignAudience, setNewCampaignAudience] = useState("VIP Club Members");

  // Wallet Deposit simulator state
  const [depositAmount, setDepositAmount] = useState("");

  // Simulated Mobile Phone Screen notifications
  const [mobileSms, setMobileSms] = useState<{ sender: string; body: string } | null>(null);

  const t = (fa: string, en: string) => (isRtl ? fa : en);

  // Deposit Money to Wallet
  const handleDeposit = () => {
    const amtRial = parseInt(depositAmount);
    if (isNaN(amtRial) || amtRial <= 0) return;
    const amt = amtRial / 10; // Convert Rial to internal Toman representation

    const newTx: WalletTransaction = {
      id: `TX-${Math.floor(1000 + Math.random() * 9000)}`,
      type: "deposit",
      amount: amt,
      date: "1405/03/23",
      descriptionFa: "شارژ آنلاین کیف پول از طریق درگاه پرداخت امن بانک سامان",
      descriptionEn: "Online wallet top-up via secure Saman Bank gateway"
    };

    setWallet(prev => ({
      ...prev,
      balance: prev.balance + amt,
      transactions: [newTx, ...prev.transactions]
    }));

    setDepositAmount("");
    triggerSmsNotification("بانک سامان", `حساب کاربری شما مبلغ ${(amt * 10).toLocaleString("fa-IR")} ریال با موفقیت شارژ شد. موجودی جدید: ${((wallet.balance + amt) * 10).toLocaleString("fa-IR")} ریال.`);
  };

  // Trigger simulated SMS on floating mobile popup
  const triggerSmsNotification = (sender: string, body: string) => {
    setMobileSms({ sender, body });
    // Auto clear after 7 seconds
    setTimeout(() => {
      setMobileSms(null);
    }, 7000);
  };

  // Submit Support Ticket Message
  const handleSendTicketMessage = () => {
    if (!replyText.trim() || !selectedTicketId) return;

    setTickets(prev =>
      prev.map(t => {
        if (t.id === selectedTicketId) {
          const newMsg: TicketMessage = {
            id: `msg-${Date.now()}`,
            sender: "user",
            text: replyText,
            timestamp: "الان"
          };
          return {
            ...t,
            messages: [...t.messages, newMsg],
            status: "pending"
          };
        }
        return t;
      })
    );

    const userMsg = replyText;
    setReplyText("");

    // Simulate supportive AI agent reply after 1.5 seconds!
    setTimeout(() => {
      setTickets(prev =>
        prev.map(t => {
          if (t.id === selectedTicketId) {
            const aiMsg: TicketMessage = {
              id: `msg-ai-${Date.now()}`,
              sender: "ai",
              text: `سلام همکاران پشتیبانی LuxeAura پیام شما را دریافت کردند: "${userMsg}". کارشناس ما در اسرع وقت تا ۱۵ دقیقه آینده موضوع را بررسی کرده و راهکار نهایی را ارائه خواهد داد. از صبوری شما متشکریم.`,
              timestamp: "الان"
            };
            return {
              ...t,
              messages: [...t.messages, aiMsg],
              status: "open"
            };
          }
          return t;
        })
      );
      triggerSmsNotification("پشتیبانی LuxeAura", `کاربر گرامی، پاسخ جدیدی برای تیکت شماره ${selectedTicketId} ارسال شد. جهت مشاهده به پنل کاربری مراجعه کنید.`);
    }, 1500);
  };

  // Create new ticket
  const handleCreateTicket = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTicketTitle.trim() || !newTicketMsg.trim()) return;

    const newTicket: Ticket = {
      id: `TCK-${Math.floor(1000 + Math.random() * 9000)}`,
      title: newTicketTitle,
      departmentFa: newTicketDept,
      departmentEn: newTicketDept,
      status: "open",
      createdAt: "1405/03/23",
      messages: [
        {
          id: "m1",
          sender: "user",
          text: newTicketMsg,
          timestamp: "13:50"
        }
      ]
    };

    setTickets([newTicket, ...tickets]);
    setSelectedTicketId(newTicket.id);
    setNewTicketTitle("");
    setNewTicketMsg("");
    
    // Simulate support instant reply
    setTimeout(() => {
      setTickets(prev =>
        prev.map(t => {
          if (t.id === newTicket.id) {
            return {
              ...t,
              messages: [
                ...t.messages,
                {
                  id: "m-welcome",
                  sender: "support",
                  text: "بخش مدیریت ارتباط با مشتریان لوکس با موفقیت تیکت شما را ثبت کرد. به زودی مشاوران اختصاصی ما با شما تماس خواهند گرفت.",
                  timestamp: "13:51"
                }
              ]
            };
          }
          return t;
        })
      );
    }, 1000);
  };

  // Launch New Campaign
  const handleCreateCampaign = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCampaignTitle.trim() || !newCampaignMsg.trim()) return;

    const newCamp: SmsCampaign = {
      id: `CMP-${Math.floor(100 + Math.random() * 900)}`,
      title: newCampaignTitle,
      messageFa: newCampaignMsg,
      messageEn: newCampaignMsg,
      targetAudience: newCampaignAudience,
      status: "scheduled",
      recipientCount: Math.floor(1000 + Math.random() * 5000)
    };

    setCampaigns([newCamp, ...campaigns]);
    setNewCampaignTitle("");
    setNewCampaignMsg("");
  };

  // Run Simulated Stock Synchronization
  const handleSyncStock = () => {
    setIsSyncing(true);
    setSyncLogs(prev => [...prev, "آغاز فرآیند هماهنگ‌سازی انبار در تمام درگاه‌ها...", "بررسی وضعیت کانکشن API اینستاگرام..."]);
    
    setTimeout(() => {
      setSyncLogs(prev => [...prev, "اتصال به Instagram Graph API برقرار شد. ۲۴ محصول تطبیق داده شد.", "بررسی موجودی کانال تلگرام و ربات فروش تلگرام..."]);
    }, 1200);

    setTimeout(() => {
      setSyncLogs(prev => [...prev, "همگام‌سازی بات واتس‌اپ منشی با پاسخ خودکار...", "اتصال به وب‌سرویس پلتفرم‌های بومی (ایتا و روبیکا)..."]);
    }, 2400);

    setTimeout(() => {
      setSyncLogs(prev => [
        ...prev,
        "انتقال داده‌های محصول با موفقیت انجام شد.",
        "موجودی انبار به صورت لحظه‌ای در ۵ درگاه شبکه اجتماعی کاملاً همگام شد! ✅"
      ]);
      setIsSyncing(false);
      triggerSmsNotification("انبارداری LuxeAura", "گزارش همگام‌سازی: موجودی انبارهای تلگرام، روبیکا و اینستاگرام با هسته ووکامرس یکپارچه شد.");
    }, 3600);
  };

  const selectedTicket = tickets.find(t => t.id === selectedTicketId);

  return (
    <div className="w-full bg-slate-50/50 py-8 sm:py-12 px-3 sm:px-6 md:px-8 border-b border-gray-100">
      <div className="max-w-7xl mx-auto">
        
        {/* DASHBOARD HEADER */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <div>
            <span className="text-xs uppercase font-extrabold tracking-widest text-rose-500 font-sans block mb-1">
              {t("پنل اختصاصی مشتریان خاص", "VIP Boutique Customer Console")}
            </span>
            <h2 className="text-2xl md:text-3xl font-serif font-bold text-gray-900 flex items-center gap-2">
              {t("میز کار هوشمند و مدیریت سفارش‌ها", "Advanced Customer CRM & Wallet")}
            </h2>
          </div>

          <div className="flex flex-nowrap overflow-x-auto max-w-full sm:flex-wrap gap-1.5 sm:gap-2 bg-white p-1.5 rounded-xl border border-gray-100 shadow-sm text-xs font-medium">
            <button
              onClick={() => setActiveTab("wallet")}
              className={`py-2 px-3.5 sm:px-4 rounded-lg transition-all flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0 ${
                activeTab === "wallet" ? "bg-rose-500 text-white font-bold" : "text-gray-600 hover:text-rose-500"
              }`}
            >
              <WalletIcon className="w-3.5 h-3.5 shrink-0" />
              <span>{t("کیف پول و کش‌بک", "Wallet & Cashback")}</span>
            </button>
            
            <button
              onClick={() => setActiveTab("tickets")}
              className={`py-2 px-3.5 sm:px-4 rounded-lg transition-all flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0 ${
                activeTab === "tickets" ? "bg-rose-500 text-white font-bold" : "text-gray-600 hover:text-rose-500"
              }`}
            >
              <TicketIcon className="w-3.5 h-3.5 shrink-0" />
              <span>{t("سیستم تیکتینگ", "Ticketing Support")}</span>
            </button>

            <button
              onClick={() => {
                setActiveTab("notifications");
                if (onMarkNotificationsRead) onMarkNotificationsRead();
              }}
              className={`py-2 px-3.5 sm:px-4 rounded-lg transition-all flex items-center gap-1.5 cursor-pointer relative whitespace-nowrap shrink-0 ${
                activeTab === "notifications" ? "bg-rose-500 text-white font-bold" : "text-gray-600 hover:text-rose-500"
              }`}
            >
              <Bell className="w-3.5 h-3.5 shrink-0" />
              <span>{t("اعلانات و موجودی", "Notifications")}</span>
              {unreadNotificationsCount > 0 && (
                <span className={`text-[10px] font-bold px-1.5 py-0.5 rounded-full leading-none ${
                  activeTab === "notifications" ? "bg-white text-rose-600" : "bg-rose-500 text-white"
                }`}>
                  {unreadNotificationsCount}
                </span>
              )}
            </button>

            <button
              onClick={() => setActiveTab("sync")}
              className={`py-2 px-3.5 sm:px-4 rounded-lg transition-all flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0 ${
                activeTab === "sync" ? "bg-rose-500 text-white font-bold" : "text-gray-600 hover:text-rose-500"
              }`}
            >
              <RefreshCw className="w-3.5 h-3.5 shrink-0" />
              <span>{t("اتصال شبکه‌های اجتماعی", "Social Omni-Channel")}</span>
            </button>

            <button
              onClick={() => setActiveTab("campaigns")}
              className={`py-2 px-3.5 sm:px-4 rounded-lg transition-all flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0 ${
                activeTab === "campaigns" ? "bg-rose-500 text-white font-bold" : "text-gray-600 hover:text-rose-500"
              }`}
            >
              <Users className="w-3.5 h-3.5 shrink-0" />
              <span>{t("بازاریابی پیامکی", "SMS Marketing")}</span>
            </button>

            <button
              onClick={() => setActiveTab("admin")}
              className={`py-2 px-3.5 sm:px-4 rounded-lg transition-all flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0 ${
                activeTab === "admin" ? "bg-rose-500 text-white font-bold" : "text-gray-600 hover:text-rose-500"
              }`}
            >
              <Settings className="w-3.5 h-3.5 shrink-0" />
              <span>{t("تنظیمات فروشگاه (مدیریت)", "Boutique Settings (Admin)")}</span>
            </button>

            <button
              onClick={() => setActiveTab("analytics")}
              className={`py-2 px-3.5 sm:px-4 rounded-lg transition-all flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0 ${
                activeTab === "analytics" ? "bg-rose-500 text-white font-bold" : "text-gray-600 hover:text-rose-500"
              }`}
            >
              <BarChart3 className="w-3.5 h-3.5 shrink-0" />
              <span>{t("گزارش فروش (مدیریت)", "Sales Reports")}</span>
            </button>

            <button
              onClick={() => setActiveTab("wordpress")}
              className={`py-2 px-3.5 sm:px-4 rounded-lg transition-all flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0 ${
                activeTab === "wordpress" ? "bg-rose-500 text-white font-bold" : "text-gray-600 hover:text-rose-500"
              }`}
            >
              <Download className="w-3.5 h-3.5 shrink-0" />
              <span>{t("قالب وردپرس و ووکامرس", "WordPress Theme")}</span>
            </button>
          </div>
        </div>

        {/* CONTAINER CONTENT */}
        <div className="bg-white rounded-3xl border border-gray-100 shadow-xl overflow-hidden p-4 sm:p-6 md:p-8 min-h-[450px]">
          
          {/* TAB 1: TERAWALLET INTEGRATION */}
          {activeTab === "wallet" && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 animate-fade-in">
              {/* Wallet Card */}
              <div className="lg:col-span-1 bg-gradient-to-tr from-rose-500 to-rose-400 rounded-2xl p-6 text-white flex flex-col justify-between h-56 shadow-lg shadow-rose-200">
                <div className="flex justify-between items-start">
                  <div>
                    <span className="text-rose-100 text-[10px] uppercase font-bold tracking-wider block">TeraWallet Active</span>
                    <h4 className="text-lg font-serif font-bold mt-1">LuxeAura Prestige</h4>
                  </div>
                  <ShieldCheck className="w-6 h-6 text-rose-100 animate-pulse" />
                </div>

                <div>
                  <span className="text-rose-100 text-xs block mb-1">{t("اعتبار کیف پول (ریال):", "Wallet Balance:")}</span>
                  <div className="text-3xl font-sans font-black tracking-tight">
                    {currency === "IRT"
                      ? `${(wallet.balance * 10).toLocaleString("fa-IR")} ریال`
                      : `$${(wallet.balance / 50000).toLocaleString()}`}
                  </div>
                </div>

                <div className="flex justify-between items-center text-[10px] text-rose-100 border-t border-rose-300/40 pt-3">
                  <span>{t("امنیت تایید شده با SSL", "AES-256 Encrypted Security")}</span>
                  <span>{t("۱۰٪ کش‌بک خرید فعال", "10% Active Cashback")}</span>
                </div>
              </div>

              {/* Deposit top up simulation */}
              <div className="lg:col-span-1 bg-gray-50 border border-gray-100 rounded-2xl p-6 flex flex-col justify-between h-56">
                <div>
                  <h4 className="font-bold text-gray-800 text-sm mb-2">{t("افزایش اعتبار کیف پول", "Instant Deposit Top-Up")}</h4>
                  <p className="text-xs text-gray-500 mb-4">
                    {t("با شارژ سریع کیف پول، از ۱۰٪ آفر نقدی هدیه و خرید فوق امن بدون نیاز به رمز دوم پویا بهره‌مند شوید.", 
                    "Receive 10% instant bonus on deposit. Bypass standard verification codes using stored credentials.")}
                  </p>
                </div>

                <div className="space-y-3">
                  <div className="relative">
                    <input
                      type="number"
                      placeholder={t("مبلغ به ریال (مثال: ۵,۰۰۰,۰۰۰)", "Amount in Rial (e.g. 5,000,000)")}
                      value={depositAmount}
                      onChange={(e) => setDepositAmount(e.target.value)}
                      className="w-full bg-white border border-gray-200 text-xs rounded-xl p-3 pr-16 focus:ring-1 focus:ring-rose-400 focus:outline-none"
                    />
                    <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] font-bold text-gray-400 uppercase">
                      {t("ریال", "Rial")}
                    </span>
                  </div>

                  <button
                    onClick={handleDeposit}
                    className="w-full bg-rose-500 hover:bg-rose-600 text-white font-bold py-2.5 rounded-xl text-xs transition-all cursor-pointer flex justify-center items-center gap-1"
                  >
                    <ArrowUpRight className="w-3.5 h-3.5" />
                    <span>{t("پرداخت آنلاین و شارژ کیف پول", "Secure Saman Bank Gateway")}</span>
                  </button>
                </div>
              </div>

              {/* Transactions List */}
              <div className="lg:col-span-1 border border-gray-100 rounded-2xl p-6 flex flex-col justify-between h-56 overflow-y-auto">
                <div>
                  <h4 className="font-bold text-gray-800 text-sm mb-3 pb-1.5 border-b border-gray-50 flex justify-between items-center">
                    <span>{t("تراکنش‌های اخیر کش‌بک", "Recent Cashback History")}</span>
                    <span className="text-[10px] text-rose-500 font-sans font-bold">TeraWallet Logs</span>
                  </h4>

                  {wallet.transactions.length === 0 ? (
                    <p className="text-xs text-gray-400 text-center py-6">{t("هیچ تراکنشی یافت نشد.", "No ledger records.")}</p>
                  ) : (
                    <div className="space-y-3">
                      {wallet.transactions.map((tx) => (
                        <div key={tx.id} className="flex justify-between items-start gap-2 text-xs">
                          <div className="flex items-center gap-2">
                            {tx.type === "cashback" ? (
                              <div className="p-1 bg-emerald-50 text-emerald-600 rounded-lg">
                                <ArrowDownLeft className="w-3.5 h-3.5" />
                              </div>
                            ) : (
                              <div className="p-1 bg-rose-50 text-rose-600 rounded-lg">
                                <ArrowUpRight className="w-3.5 h-3.5" />
                              </div>
                            )}
                            <div>
                              <span className="font-medium text-gray-800 block leading-tight text-[11px]">
                                {t(tx.descriptionFa, tx.descriptionEn)}
                              </span>
                              <span className="text-[9px] text-gray-400 font-sans">{tx.date}</span>
                            </div>
                          </div>

                          <span className={`font-sans font-bold whitespace-nowrap text-[11px] ${
                            tx.type === "cashback" ? "text-emerald-600" : "text-rose-600"
                          }`}>
                            {tx.type === "cashback" ? "+" : ""}
                            {tx.amount.toLocaleString("fa-IR")}
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: ADVANCED SUPPORT TICKETING */}
          {activeTab === "tickets" && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 animate-fade-in text-xs">
              
              {/* Tickets List */}
              <div className="lg:col-span-1 border border-gray-100 rounded-2xl p-4 max-h-[420px] overflow-y-auto">
                <div className="flex justify-between items-center mb-4 pb-2 border-b border-gray-50">
                  <h4 className="font-bold text-gray-800 text-sm">{t("تیکت‌های پشتیبانی شما", "Support Tickets")}</h4>
                  <span className="text-[10px] text-gray-400">{tickets.length} {t("مورد", "Total")}</span>
                </div>

                <div className="space-y-3">
                  {tickets.map((tk) => (
                    <div
                      key={tk.id}
                      onClick={() => setSelectedTicketId(tk.id)}
                      className={`p-3 rounded-xl border transition-all cursor-pointer ${
                        selectedTicketId === tk.id
                          ? "bg-rose-50/50 border-rose-300 text-rose-900"
                          : "bg-white border-gray-100 hover:bg-gray-50 text-gray-700"
                      }`}
                    >
                      <div className="flex justify-between items-center">
                        <span className="font-bold text-[10px] font-sans">{tk.id}</span>
                        <span className={`text-[9px] px-2 py-0.5 rounded-full font-bold uppercase ${
                          tk.status === "pending" ? "bg-amber-100 text-amber-800" :
                          tk.status === "open" ? "bg-rose-100 text-rose-800" :
                          "bg-gray-100 text-gray-600"
                        }`}>
                          {tk.status === "pending" ? t("پاسخ کاربر", "Pending") :
                           tk.status === "open" ? t("پاسخ پشتیبان", "Answered") :
                           t("بسته شده", "Closed")}
                        </span>
                      </div>
                      
                      <h5 className="font-bold mt-1 text-[11px] truncate">{tk.title}</h5>
                      <div className="flex justify-between items-center text-[9px] text-gray-400 mt-2">
                        <span>{t(tk.departmentFa, tk.departmentEn)}</span>
                        <span>{tk.createdAt}</span>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Create Ticket Trigger Accordion */}
                <div className="mt-5 pt-4 border-t border-gray-100">
                  <span className="text-[10px] text-gray-400 block mb-2 font-bold uppercase">{t("ایجاد تیکت پشتیبانی جدید", "Open New Support Request")}</span>
                  <form onSubmit={handleCreateTicket} className="space-y-2.5">
                    <input
                      type="text"
                      placeholder={t("عنوان تیکت (مثال: سوال در مورد مرجوعی)", "Ticket Title...")}
                      value={newTicketTitle}
                      onChange={(e) => setNewTicketTitle(e.target.value)}
                      required
                      className="w-full bg-gray-50 border border-gray-200 rounded-lg p-2 focus:ring-1 focus:ring-rose-400 focus:outline-none"
                    />
                    <select
                      value={newTicketDept}
                      onChange={(e) => setNewTicketDept(e.target.value)}
                      className="w-full bg-gray-50 border border-gray-200 rounded-lg p-2 focus:ring-1 focus:ring-rose-400 focus:outline-none"
                    >
                      <option value="Sales & Styling">{t("مشاوره استایل و فروش", "Sales & Styling")}</option>
                      <option value="Returns & Exchanges">{t("مرجوعی و تعویض کالا", "Returns & Exchanges")}</option>
                      <option value="Finance & Wallet">{t("مسائل مالی و کیف پول", "Finance & Wallet")}</option>
                    </select>
                    <textarea
                      placeholder={t("پیام خود را به طور کامل شرح دهید...", "Describe your support issue here...")}
                      rows={2}
                      value={newTicketMsg}
                      onChange={(e) => setNewTicketMsg(e.target.value)}
                      required
                      className="w-full bg-gray-50 border border-gray-200 rounded-lg p-2 focus:ring-1 focus:ring-rose-400 focus:outline-none resize-none"
                    />
                    <button
                      type="submit"
                      className="w-full bg-gray-900 text-white font-bold py-2 rounded-xl text-[10px] hover:bg-rose-500 transition-colors cursor-pointer"
                    >
                      {t("ثبت تیکت پشتیبانی اختصاصی", "Create Support Ticket")}
                    </button>
                  </form>
                </div>
              </div>

              {/* Chat Thread view */}
              <div className="lg:col-span-2 border border-gray-100 rounded-2xl p-5 flex flex-col justify-between h-[420px] bg-gray-50/50">
                {selectedTicket ? (
                  <>
                    {/* Thread Header */}
                    <div className="pb-3 border-b border-gray-200 mb-3 flex justify-between items-center">
                      <div>
                        <h4 className="font-bold text-gray-900 text-sm leading-tight">{selectedTicket.title}</h4>
                        <span className="text-[10px] text-gray-500">
                          {t("بخش مربوطه:", "Department:")} {t(selectedTicket.departmentFa, selectedTicket.departmentEn)}
                        </span>
                      </div>
                      <span className="text-[10px] font-mono text-rose-500 bg-rose-50 px-2 py-1 rounded-lg border border-rose-100 font-bold">
                        {selectedTicket.id}
                      </span>
                    </div>

                    {/* Scrollable messages thread */}
                    <div className="flex-1 overflow-y-auto space-y-4 mb-3 pr-2">
                      {selectedTicket.messages.map((m) => {
                        const isUser = m.sender === "user";
                        return (
                          <div
                            key={m.id}
                            className={`flex ${isUser ? "justify-end" : "justify-start"}`}
                          >
                            <div className={`max-w-[80%] rounded-2xl p-3 shadow-sm ${
                              isUser 
                                ? "bg-rose-500 text-white rounded-br-none" 
                                : m.sender === "ai" 
                                ? "bg-amber-50 text-amber-900 border border-amber-200 rounded-bl-none"
                                : "bg-white text-gray-800 border border-gray-100 rounded-bl-none"
                            }`}>
                              <span className="text-[9px] block opacity-65 mb-1 text-left font-bold">
                                {isUser 
                                  ? t("شما", "You") 
                                  : m.sender === "ai" 
                                  ? t("هوش مصنوعی LuxeBot", "LuxeBot AI Core") 
                                  : t("پشتیبان لوکس", "Boutique Concierge")}
                              </span>
                              <p className="text-xs leading-relaxed">{m.text}</p>
                              <span className="text-[8px] block text-right opacity-60 mt-1">{m.timestamp}</span>
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    {/* Send reply bar */}
                    <div className="flex gap-2 bg-white p-1.5 rounded-xl border border-gray-200 shadow-inner">
                      <input
                        type="text"
                        placeholder={t("پاسخ خود را اینجا بنویسید...", "Write your reply message...")}
                        value={replyText}
                        onChange={(e) => setReplyText(e.target.value)}
                        onKeyDown={(e) => e.key === "Enter" && handleSendTicketMessage()}
                        className="flex-1 bg-transparent text-xs border-none focus:outline-none pl-3"
                      />
                      <button
                        onClick={handleSendTicketMessage}
                        className="p-2.5 bg-rose-500 hover:bg-rose-600 text-white rounded-xl transition-all cursor-pointer"
                      >
                        <SendHorizontal className="w-4 h-4" />
                      </button>
                    </div>
                  </>
                ) : (
                  <div className="flex flex-col items-center justify-center h-full text-gray-400">
                    <MessageSquare className="w-12 h-12 text-gray-300 animate-bounce mb-3" />
                    <p>{t("جهت شروع گفتگو، یک تیکت پشتیبانی انتخاب کنید.", "Please select a ticket thread to start chatting.")}</p>
                  </div>
                )}
              </div>

            </div>
          )}

          {/* TAB 3: OMNI-CHANNEL INVENTORY CONNECTOR */}
          {activeTab === "sync" && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 animate-fade-in text-xs">
              <div className="space-y-6">
                <div>
                  <h4 className="text-sm font-bold text-gray-800 mb-1">{t("اتصال شبکه‌های اجتماعی و سیستم انبارداری", "Social API Stock Integrations")}</h4>
                  <p className="text-xs text-gray-500 leading-relaxed">
                    {t("با اتصال این نرم‌افزار به شبکه‌های اجتماعی پرمخاطب (اینستاگرام، تلگرام، واتس‌اپ) و ۲ نرم‌افزار ایرانی بومی (ایتا و روبیکا)، کالاها به طور خودکار به صورت کاتالوگ و کانال ارسال شده و هر تراکنش فیزیکی یا مجازی به صورت لحظه‌ای با ووکامرس سینک می‌شود.", 
                    "Connect and integrate your store listings globally with Instagram Shopping API, Telegram Store Bots, WhatsApp and native Persian channels (Eitaa & Rubika). Synchronize physical and digital inventories in real-time.")}
                  </p>
                </div>

                {/* Channel connectivity grid */}
                <div className="grid grid-cols-2 gap-3.5">
                  <div className="p-4 bg-gray-50 rounded-2xl border border-gray-100 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Instagram className="w-5 h-5 text-rose-500" />
                      <div>
                        <span className="font-bold block text-[11px]">{t("اینستاگرام", "Instagram API")}</span>
                        <span className="text-[9px] text-emerald-600 font-bold">● Connected</span>
                      </div>
                    </div>
                    <span className="text-[10px] text-gray-400">v14.0</span>
                  </div>

                  <div className="p-4 bg-gray-50 rounded-2xl border border-gray-100 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <MessageCircle className="w-5 h-5 text-sky-500" />
                      <div>
                        <span className="font-bold block text-[11px]">{t("کانال تلگرام", "Telegram Bot")}</span>
                        <span className="text-[9px] text-emerald-600 font-bold">● Active</span>
                      </div>
                    </div>
                    <span className="text-[10px] text-gray-400">@LuxeBot</span>
                  </div>

                  <div className="p-4 bg-gray-50 rounded-2xl border border-gray-100 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-xl">📞</span>
                      <div>
                        <span className="font-bold block text-[11px]">{t("پیام‌رسان روبیکا", "Rubika Channel")}</span>
                        <span className="text-[9px] text-emerald-600 font-bold">● Active Sync</span>
                      </div>
                    </div>
                    <span className="text-[10px] text-gray-400">API v3.1</span>
                  </div>

                  <div className="p-4 bg-gray-50 rounded-2xl border border-gray-100 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="text-xl">📬</span>
                      <div>
                        <span className="font-bold block text-[11px]">{t("پیام‌رسان ایتا", "Eitaa Mini App")}</span>
                        <span className="text-[9px] text-emerald-600 font-bold">● Ready</span>
                      </div>
                    </div>
                    <span className="text-[10px] text-gray-400">API-B2C</span>
                  </div>
                </div>

                <div className="p-4 bg-rose-50/50 rounded-2xl border border-rose-100 flex items-center justify-between gap-4">
                  <div className="flex items-start gap-2.5">
                    <AlertTriangle className="w-4 h-4 text-rose-500 mt-0.5 shrink-0" />
                    <div>
                      <span className="font-bold text-[11px] text-rose-800 block">{t("هماهنگ‌سازی زمانبندی شده انبار فیزیکی", "Automatic Stock Sync Notification")}</span>
                      <p className="text-[10px] text-rose-600 leading-normal mt-0.5">
                        {t("آخرین همگام‌سازی ۱۰ دقیقه پیش با انبار مرکزی در بوم‌هن انجام شد. موجودی و فیلترهای سایز/رنگ در تمامی درگاه‌ها بروز هستند.", 
                        "Last synchronization completed 10 mins ago. Stock volumes and sizing limits are perfectly aligned across all servers.")}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Sync logs Terminal visualizer */}
              <div className="border border-gray-100 rounded-2xl p-5 bg-gray-950 text-emerald-400 font-mono flex flex-col justify-between h-[340px]">
                <div>
                  <div className="flex justify-between items-center text-[10px] text-gray-500 border-b border-gray-800 pb-2 mb-3">
                    <span>SOCIAL DIRECT CONNECTOR TERMINAL</span>
                    <span className="text-emerald-500 animate-pulse">● ENGINE ONLINE</span>
                  </div>

                  <div className="space-y-1.5 overflow-y-auto max-h-[220px] text-[11px] leading-relaxed">
                    {syncLogs.map((log, idx) => (
                      <p key={idx} className="truncate">
                        <span className="text-gray-500 font-sans">[{new Date().toLocaleTimeString()}]</span> {log}
                      </p>
                    ))}
                    {isSyncing && <p className="text-rose-400 animate-pulse">{"»»» "}همگام‌سازی در حال انجام است...</p>}
                  </div>
                </div>

                <button
                  onClick={handleSyncStock}
                  disabled={isSyncing}
                  className="w-full bg-rose-500 hover:bg-rose-600 disabled:bg-gray-800 disabled:text-gray-500 text-white font-bold py-2.5 rounded-xl transition-all flex items-center justify-center gap-1.5 cursor-pointer font-sans"
                >
                  <RefreshCw className={`w-4 h-4 ${isSyncing ? "animate-spin" : ""}`} />
                  <span>{t("همگام‌سازی دستی موجودی تمام کانال‌ها", "Sync Inventory Globally Now")}</span>
                </button>
              </div>
            </div>
          )}

          {/* TAB 4: MARKETING CAMPAIGNS & SMS STATUS */}
          {activeTab === "campaigns" && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 animate-fade-in text-xs">
              
              {/* Campaign Creation */}
              <div className="lg:col-span-1 border border-gray-100 rounded-2xl p-5">
                <h4 className="font-bold text-gray-800 text-sm mb-3">{t("طراحی پیامک تبلیغاتی جدید", "Plan SMS Marketing Drops")}</h4>
                <form onSubmit={handleCreateCampaign} className="space-y-3.5">
                  <div>
                    <label className="block text-gray-500 font-bold mb-1">{t("عنوان کمپین:", "Campaign Name:")}</label>
                    <input
                      type="text"
                      placeholder={t("مثال: تخفیف‌های عید فطر", "e.g. Eid Velvet Festival")}
                      value={newCampaignTitle}
                      onChange={(e) => setNewCampaignTitle(e.target.value)}
                      required
                      className="w-full bg-gray-50 border border-gray-200 rounded-lg p-2.5 focus:ring-1 focus:ring-rose-400 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-gray-500 font-bold mb-1">{t("جامعه هدف پیامک:", "Target Audience Group:")}</label>
                    <select
                      value={newCampaignAudience}
                      onChange={(e) => setNewCampaignAudience(e.target.value)}
                      className="w-full bg-gray-50 border border-gray-200 rounded-lg p-2.5 focus:ring-1 focus:ring-rose-400 focus:outline-none"
                    >
                      <option value="All Registered Users">{t("تمامی خریداران", "All Registered Users")}</option>
                      <option value="VIP Club Members">{t("کلاب وفادار VIP", "VIP Club Members")}</option>
                      <option value="Incomplete Carts">{t("سبدهای خرید رها شده", "Incomplete Carts")}</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-gray-500 font-bold mb-1">{t("متن پیامک ارسالی (فارسی):", "Farsi SMS Message Body:")}</label>
                    <textarea
                      placeholder={t("پیام انگیزشی و لینک خرید را وارد کنید...", "Compose promotional SMS hook...")}
                      rows={4}
                      value={newCampaignMsg}
                      onChange={(e) => setNewCampaignMsg(e.target.value)}
                      required
                      className="w-full bg-gray-50 border border-gray-200 rounded-lg p-2.5 focus:ring-1 focus:ring-rose-400 focus:outline-none resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-rose-500 hover:bg-rose-600 text-white font-bold py-2.5 rounded-xl transition-all cursor-pointer"
                  >
                    {t("ثبت و زمان‌بندی کمپین پیامکی", "Schedule & Save Campaign")}
                  </button>
                </form>
              </div>

              {/* Scheduled Campaigns list */}
              <div className="lg:col-span-2 border border-gray-100 rounded-2xl p-5 flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-center pb-3 border-b border-gray-100 mb-4">
                    <h4 className="font-bold text-gray-800 text-sm">{t("کمپین‌های ثبت شده در سیستم", "SMS Campaigns List")}</h4>
                    <span className="text-[10px] text-gray-400 uppercase font-bold tracking-widest font-sans">Sms Gateway active</span>
                  </div>

                  <div className="space-y-4">
                    {campaigns.map((c) => (
                      <div key={c.id} className="p-4 bg-gray-50 rounded-xl border border-gray-200 flex flex-col justify-between gap-3 md:flex-row md:items-center">
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <span className="font-serif font-bold text-[10px] text-rose-500 bg-rose-50 px-1.5 py-0.5 rounded border border-rose-100">{c.id}</span>
                            <h5 className="font-bold text-gray-900 text-xs">{c.title}</h5>
                          </div>
                          <p className="text-[11px] text-gray-600 leading-normal max-w-md">{t(c.messageFa, c.messageEn)}</p>
                          <div className="flex items-center gap-3 text-[10px] text-gray-400 font-medium">
                            <span>{t("مخاطبین:", "Audience:")} {c.targetAudience}</span>
                            <span>•</span>
                            <span>{c.recipientCount.toLocaleString()} {t("گیرنده", "Recipients")}</span>
                          </div>
                        </div>

                        <div className="text-right">
                          <span className={`text-[10px] font-bold px-2.5 py-1 rounded-full uppercase ${
                            c.status === "sent" ? "bg-emerald-50 text-emerald-700 border border-emerald-100" : "bg-amber-50 text-amber-700 border border-amber-100"
                          }`}>
                            {c.status === "sent" ? t("ارسال شده", "Sent") : t("در انتظار زمان‌بندی", "Scheduled")}
                          </span>
                          <span className="text-[10px] text-gray-400 block mt-1">{c.sentDate || t("فردا ساعت ۱۰:۰۰", "Tomorrow 10:00 AM")}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-amber-50/50 text-amber-800 p-3.5 rounded-xl border border-amber-100 text-[11px] mt-4 leading-normal flex items-start gap-2">
                  <Smartphone className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold block text-amber-900">{t("شبیه‌ساز پیامک زنده LuxeAura", "Live SMS Gateway Dispatcher")}</span>
                    <p className="text-amber-700">
                      {t("با تغییر وضعیت هر سفارش یا زمانبندی کمپین‌ها، خروجی پیامک به شماره تلفن مشتریان بلافافه ارسال می‌شود. شما می‌توانید اعلان‌های تستی پیامک را در گوشه صفحه شبیه‌سازی کنید.", 
                      "SMS dispatching simulates transactional messages instantly on your visual handset interface when orders shift state.")}
                    </p>
                  </div>
                </div>
              </div>

            </div>
          )}

          {/* TAB 5: BOUTIQUE SETTINGS & ADMIN CONTROLS */}
          {activeTab === "admin" && (
            <div className="space-y-8 animate-fade-in text-xs">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center border-b border-gray-100 pb-4">
                <div>
                  <h3 className="text-base font-serif font-bold text-gray-900">{t("تنظیمات مدیریتی و بارگذاری تصاویر پس‌زمینه", "Luxury Boutique Administration Panel")}</h3>
                  <p className="text-gray-500 mt-1">{t("مدیریت تصاویر پس‌زمینه گالری‌های اختصاصی، هزینه‌های ارسال و رعایت سئو و بارگذاری فایل", "Bespoke controls for subcategory layouts, shipping quotes, and SEO standard compliance.")}</p>
                </div>
                <div className="bg-emerald-50 text-emerald-800 border border-emerald-200 px-3 py-1 rounded-lg font-bold mt-2 md:mt-0">
                  {t("وضعیت سیستم: آماده به کار", "System Status: Production Ready")}
                </div>
              </div>

              {/* 2 Column Settings */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                
                {/* COLUMN 1: SHIPPING COSTS MANAGEMENT */}
                <div className="border border-gray-100 rounded-2xl p-5 space-y-5 bg-gray-50/40">
                  <h4 className="font-bold text-gray-800 text-sm border-b border-gray-100 pb-2 flex items-center gap-1.5">
                    <Settings className="w-4 h-4 text-rose-500 animate-spin" />
                    <span>{t("تنظیمات و نرخ لجستیک و ارسال کالا", "Shipping Rates Management")}</span>
                  </h4>

                  <div className="space-y-4">
                    <div>
                      <label className="block text-gray-600 font-bold mb-1.5">{t("هزینه ارسال با پست پیشتاز (ریال):", "Post Shipping Rate (Rials):")}</label>
                      <input
                        type="number"
                        value={shippingCosts.post * 10}
                        onChange={(e) => {
                          const val = parseInt(e.target.value) || 0;
                          setShippingCosts(prev => ({ ...prev, post: val / 10 }));
                        }}
                        className="w-full bg-white border border-gray-200 rounded-lg p-2.5 font-sans font-bold focus:ring-1 focus:ring-rose-400 focus:outline-none"
                      />
                      <span className="text-[10px] text-gray-400 mt-1 block">
                        {t("نرخ پایه حمل پستی کشور. معادل " + (shippingCosts.post).toLocaleString() + " تومان", `Base post office logistics quote. Equivalent to ${(shippingCosts.post).toLocaleString()} Toman`)}
                      </span>
                    </div>

                    <div>
                      <label className="block text-gray-600 font-bold mb-1.5">{t("هزینه بسته‌بندی و پردازش تیپاکس پس‌کرایه (ریال):", "Tipax COD Processing Fee (Rials):")}</label>
                      <input
                        type="number"
                        value={shippingCosts.tipax * 10}
                        onChange={(e) => {
                          const val = parseInt(e.target.value) || 0;
                          setShippingCosts(prev => ({ ...prev, tipax: val / 10 }));
                        }}
                        className="w-full bg-white border border-gray-200 rounded-lg p-2.5 font-sans font-bold focus:ring-1 focus:ring-rose-400 focus:outline-none"
                      />
                      <span className="text-[10px] text-gray-400 mt-1 block">
                        {t("هزینه بسته‌بندی سفارشی و تحویل به مامور تیپاکس. کرایه حمل اصلی به صورت پس‌کرایه در مقصد اخذ خواهد شد.", "Custom wrapping fee. Main transit fare paid at door by recipient (Cash on Delivery).")}
                      </span>
                    </div>
                  </div>

                  <div className="bg-amber-50 text-amber-800 p-4 rounded-xl border border-amber-100 text-[11px] leading-relaxed flex gap-2">
                    <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
                    <div>
                      <span className="font-bold block text-amber-950">{t("قوانین سئو و بارگذاری فایل‌ها", "File Loading SEO Constraints")}</span>
                      <p className="text-amber-700">
                        {t("جهت حفظ رتبه حداکثری گوگل لایت‌هاوس (Lighthouse SEO: 100)، تمامی تصاویر پس‌زمینه نباید از ۱۵۰ کیلوبایت بیشتر باشند. استفاده از تصاویر با فرمت WebP با کیفیت ۷۵٪ به شدت توصیه می‌گردد.", 
                        "To preserve high Google performance ranking, any category wallpaper should be highly compressed WebP format, ideally keeping files under 150 Kilobytes to prevent thread blocking.")}
                      </p>
                    </div>
                  </div>
                </div>

                {/* COLUMN 2: SUBCATEGORY BACKGROUND IMAGES LIST */}
                <div className="border border-gray-100 rounded-2xl p-5 space-y-4">
                  <h4 className="font-bold text-gray-800 text-sm border-b border-gray-100 pb-2 flex justify-between items-center">
                    <span>{t("مدیریت تصاویر پس‌زمینه ۵۳ زیرمجموعه مگامنو", "Category Wallpaper URLs (53 Items)")}</span>
                    <span className="text-[10px] text-rose-500 font-mono font-bold">Luxury Glassmorphism effect</span>
                  </h4>

                  <div className="space-y-3 max-h-[350px] overflow-y-auto p-1 border border-gray-50 rounded-xl bg-gray-50/30">
                    {[
                      { id: "shoumiz", name: "شومیز (Shoumiz)" },
                      { id: "blouse", name: "بلوز (Blouse)" },
                      { id: "top", name: "تاپ (Top)" },
                      { id: "crop", name: "کراپ (Crop Top)" },
                      { id: "tshirt", name: "تیشرت (T-Shirt)" },
                      { id: "jacket", name: "کت (Blazer/Coat)" },
                      { id: "jeans", name: "جین (Jeans)" },
                      { id: "sweatshirt", name: "سوئیتشرت (Sweatshirt)" },
                      { id: "hoodie", name: "هودی (Hoodie)" },
                      { id: "knitwear", name: "البسه بافت (Knitwear)" },
                      { id: "shacket", name: "شگت (Shacket)" },
                      { id: "overcoat", name: "پالتو (Overcoat)" },
                      { id: "puffer", name: "کاپشن (Winter Jacket)" },
                      { id: "raincoat", name: "بارانی (Raincoat)" },
                      { id: "kaftan", name: "کفتان (Kaftan)" },
                      { id: "beachdress", name: "پیراهن ساحلی (Beach Dress)" },
                      { id: "hoodieset", name: "ست هودی و شلوار (Hoodie Set)" },
                      { id: "suitset", name: "ست کت و شلوار (Suit Set)" },
                      { id: "shawl", name: "شال (Shawl)" },
                      { id: "scarf", name: "روسری (Scarf)" },
                      { id: "hijab", name: "مقنعه (Hijab/Cowl)" },
                      { id: "pants", name: "شلوار (Pants)" },
                      { id: "skirt", name: "دامن (Skirt)" },
                      // Lingerie (البسه زیر بانوان)
                      { id: "panties", name: "شورت (Panties)" },
                      { id: "bra", name: "سوتین (Bra)" },
                      { id: "lingerie-set", name: "ست شورت و سوتین (Lingerie Set)" },
                      { id: "sleepwear", name: "لباس خواب (Sleepwear)" },
                      { id: "bralette", name: "نیمتنه (Bralette / Crop)" },
                      { id: "loungewear", name: "ست راحتی (Loungewear Set)" },
                      // Accessories
                      { id: "mini-scarf", name: "مینی اسکارف (Mini Scarf)" },
                      { id: "earmuffs", name: "گوشگیر (Earmuffs)" },
                      { id: "hat", name: "کلاه (Hat)" },
                      { id: "belt", name: "کمربند (Belt)" },
                      { id: "glasses", name: "عینک (Glasses)" },
                      { id: "perfume", name: "ادکلن (Perfume)" },
                      { id: "socks", name: "جوراب (Socks)" },
                      { id: "keychain", name: "جاسوئیچی (Keychain)" },
                      { id: "bag", name: "کیف (Bag)" },
                      { id: "lighter", name: "فندک (Lighter)" },
                      // Jewelry
                      { id: "jewelry-set", name: "ست بدلیجات (Jewelry Set)" },
                      { id: "half-set", name: "نیم ست (Half Set)" },
                      { id: "necklace", name: "گردنبند (Necklace)" },
                      { id: "choker", name: "چوکر (Choker)" },
                      { id: "bracelet", name: "دستبند (Bracelet)" },
                      { id: "earrings", name: "گوشواره (Earrings)" },
                      { id: "ring", name: "انگشتر (Ring)" },
                      { id: "anklet", name: "پابند (Anklet)" },
                      { id: "watch", name: "ساعت (Watch)" },
                      { id: "piercing", name: "پیرسینگ (Piercing)" },
                      // Handcrafts
                      { id: "painted-apparel", name: "البسه نقاشی با دست (Hand-painted Apparel)" },
                      { id: "embroidered-frames", name: "تابلو های گلدوزی (Embroidered Frames)" },
                      { id: "cushions", name: "کوسن (Cushions)" },
                      { id: "knitted-accessories", name: "اکسسوری دست بافت (Hand-knitted Accessories)" }
                    ].map((sub) => (
                      <div key={sub.id} className="p-2.5 bg-white rounded-lg border border-gray-100 flex items-center gap-3">
                        {/* Thumbnail */}
                        <div className="w-10 h-10 rounded-md overflow-hidden shrink-0 border border-gray-100 bg-gray-50">
                          <img
                            src={subcategoryBackgrounds[sub.id] || "https://images.unsplash.com/photo-1548624149-f9b1859aa7d0?w=100"}
                            alt={sub.name}
                            loading="lazy"
                            decoding="async"
                            className="w-full h-full object-cover text-[8px]"
                            referrerPolicy="no-referrer"
                          />
                        </div>

                        {/* Input info */}
                        <div className="flex-1 space-y-1">
                          <span className="font-bold text-gray-700 text-[10px] block">{sub.name}</span>
                          <input
                            type="text"
                            value={subcategoryBackgrounds[sub.id] || ""}
                            onChange={(e) => {
                              const val = e.target.value;
                              setSubcategoryBackgrounds(prev => ({ ...prev, [sub.id]: val }));
                            }}
                            placeholder="URL تصویری پس زمینه لوکس..."
                            className="w-full bg-gray-50/50 border border-gray-200 text-[9px] rounded p-1 focus:outline-none focus:border-rose-400"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

              </div>

              {/* SECTION 3: BRANDS MANAGEMENT PANEL */}
              <div className="border border-gray-100 rounded-3xl p-6 bg-white shadow-sm space-y-6 mt-8">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-gray-100 pb-3 gap-3">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-rose-50 flex items-center justify-center shrink-0">
                      <Settings className="w-4 h-4 text-rose-500" />
                    </div>
                    <div>
                      <h4 className="font-bold text-gray-900 text-sm">{t("مدیریت و بارگذاری برندها", "Brands & Logos Admin Panel")}</h4>
                      <p className="text-[10px] text-gray-500">{t("افزودن، حذف یا ویرایش برندها به همراه نام، لوگو و افکت تصویر زنده در منو", "Create, edit, or delete brands with real-time visual preview.")}</p>
                    </div>
                  </div>
                  <button
                    onClick={() => {
                      const newId = `brand-${Date.now()}`;
                      const newBrand: BrandItem = {
                        id: newId,
                        nameFa: "برند جدید",
                        nameEn: "New Brand",
                        logoUrl: "https://images.unsplash.com/photo-1541643600914-78b084683601?w=300",
                        descFa: "توضیح کوتاه فارسی",
                        descEn: "Short English description"
                      };
                      setBrandsList(prev => [...prev, newBrand]);
                    }}
                    className="flex items-center gap-1.5 bg-rose-500 hover:bg-rose-600 text-white font-bold px-3 py-1.5 rounded-lg text-[10px] transition-all shadow-sm shadow-rose-200 cursor-pointer shrink-0"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>{t("افزودن برند جدید", "Add Elite Brand")}</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
                  {/* BRAND LIST AND EDIT FORMS */}
                  <div className="xl:col-span-2 space-y-4 max-h-[450px] overflow-y-auto pr-1">
                    {brandsList.map((brand, index) => (
                      <div 
                        key={brand.id}
                        className="p-4 bg-gray-50/50 rounded-xl border border-gray-100 hover:border-rose-200 transition-all flex flex-col sm:flex-row gap-4 items-start relative group"
                      >
                        {/* Quick Order Number */}
                        <span className="absolute top-3 left-3 bg-gray-200 text-gray-700 font-sans font-bold text-[9px] px-1.5 py-0.5 rounded">
                          #{index + 1}
                        </span>

                        {/* Image Preview */}
                        <div className="w-24 h-24 rounded-lg overflow-hidden shrink-0 border border-gray-200 bg-white relative">
                          <img 
                            src={brand.logoUrl || "https://images.unsplash.com/photo-1541643600914-78b084683601?w=300"} 
                            alt={brand.nameFa}
                            loading="lazy"
                            decoding="async"
                            className="w-full h-full object-cover"
                            referrerPolicy="no-referrer"
                          />
                        </div>

                        {/* Edit Inputs */}
                        <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 gap-3 w-full">
                          <div>
                            <label className="block text-gray-500 font-bold text-[9px] mb-1">{t("نام برند (فارسی):", "Brand Name (Farsi):")}</label>
                            <input 
                              type="text"
                              value={brand.nameFa}
                              onChange={(e) => {
                                const val = e.target.value;
                                setBrandsList(prev => prev.map(b => b.id === brand.id ? { ...b, nameFa: val } : b));
                              }}
                              className="w-full bg-white border border-gray-200 rounded p-1.5 focus:outline-none focus:border-rose-400"
                            />
                          </div>

                          <div>
                            <label className="block text-gray-500 font-bold text-[9px] mb-1">{t("نام برند (English):", "Brand Name (English):")}</label>
                            <input 
                              type="text"
                              value={brand.nameEn}
                              onChange={(e) => {
                                const val = e.target.value;
                                setBrandsList(prev => prev.map(b => b.id === brand.id ? { ...b, nameEn: val } : b));
                              }}
                              className="w-full bg-white border border-gray-200 rounded p-1.5 font-sans focus:outline-none focus:border-rose-400"
                            />
                          </div>

                          <div>
                            <label className="block text-gray-500 font-bold text-[9px] mb-1">{t("توضیح کوتاه (فارسی):", "Short Desc (Farsi):")}</label>
                            <input 
                              type="text"
                              value={brand.descFa}
                              onChange={(e) => {
                                const val = e.target.value;
                                setBrandsList(prev => prev.map(b => b.id === brand.id ? { ...b, descFa: val } : b));
                              }}
                              className="w-full bg-white border border-gray-200 rounded p-1.5 focus:outline-none focus:border-rose-400"
                            />
                          </div>

                          <div>
                            <label className="block text-gray-500 font-bold text-[9px] mb-1">{t("توضیح کوتاه (English):", "Short Desc (English):")}</label>
                            <input 
                              type="text"
                              value={brand.descEn}
                              onChange={(e) => {
                                const val = e.target.value;
                                setBrandsList(prev => prev.map(b => b.id === brand.id ? { ...b, descEn: val } : b));
                              }}
                              className="w-full bg-white border border-gray-200 rounded p-1.5 font-sans focus:outline-none focus:border-rose-400"
                            />
                          </div>

                          <div className="sm:col-span-2">
                            <label className="block text-gray-500 font-bold text-[9px] mb-1">{t("آدرس اینترنتی لوگو / عکس پس‌زمینه برند:", "Logo / Brand BG Image URL:")}</label>
                            <div className="flex gap-2">
                              <input 
                                type="text"
                                value={brand.logoUrl}
                                onChange={(e) => {
                                  const val = e.target.value;
                                  setBrandsList(prev => prev.map(b => b.id === brand.id ? { ...b, logoUrl: val } : b));
                                }}
                                className="w-full bg-white border border-gray-200 rounded p-1.5 font-sans focus:outline-none focus:border-rose-400 text-[10px]"
                                placeholder="https://images.unsplash.com/photo-..."
                              />
                              <button
                                onClick={() => {
                                  setBrandsList(prev => prev.filter(b => b.id !== brand.id));
                                }}
                                className="bg-red-50 hover:bg-red-100 text-red-600 font-bold px-3 py-1.5 rounded border border-red-200 transition-all text-[10px] shrink-0 cursor-pointer"
                              >
                                {t("حذف برند", "Remove")}
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* REAL-TIME PREVIEW OF BRAND CARDS */}
                  <div className="border border-rose-100/40 rounded-2xl p-4.5 bg-rose-50/10 space-y-4">
                    <h5 className="font-bold text-gray-800 text-[11px] border-b border-gray-100 pb-1.5 flex items-center gap-1">
                      <Eye className="w-3.5 h-3.5 text-rose-500" />
                      <span>{t("پیش‌نمایش زنده کارت‌های برند لوکس", "Live Interactive Brand Card Previews")}</span>
                    </h5>

                    <div className="grid grid-cols-2 gap-3">
                      {brandsList.slice(0, 4).map((brand) => (
                        <div 
                          key={brand.id}
                          className="group/preview relative h-28 rounded-xl overflow-hidden border border-rose-100/30 bg-white hover:border-rose-400 transition-all duration-500 shadow-sm"
                        >
                          <img 
                            src={brand.logoUrl || "https://images.unsplash.com/photo-1541643600914-78b084683601?w=300"} 
                            alt={brand.nameFa}
                            loading="lazy"
                            decoding="async"
                            className="absolute inset-0 w-full h-full object-cover group-hover/preview:scale-110 transition-transform duration-700 ease-out brightness-[0.8] group-hover/preview:brightness-60"
                            referrerPolicy="no-referrer"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-gray-900/40 to-transparent flex flex-col justify-end p-2.5 text-white">
                            <span className="absolute top-1.5 right-1.5 text-[7px] font-sans font-black bg-white/20 backdrop-blur-md px-1.5 py-0.5 rounded text-white tracking-wider uppercase">
                              {brand.nameEn.substring(0, 3)}
                            </span>
                            <h4 className="font-bold text-[10px] leading-none">
                              {isRtl ? brand.nameFa : brand.nameEn}
                            </h4>
                            <p className="text-[8px] text-rose-200 mt-1 truncate leading-none">
                              {isRtl ? brand.descFa : brand.descEn}
                            </p>
                          </div>
                          <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-rose-400 to-pink-600 scale-x-0 group-hover/preview:scale-x-100 transition-transform duration-500" />
                        </div>
                      ))}
                    </div>

                    <span className="text-[9px] text-gray-400 block text-center leading-normal mt-2">
                      {t("تعداد " + brandsList.length + " برند در منوی اصلی دسکتاپ و موبایل با افکت‌ها و فیلترهای بالا نمایش داده خواهند شد.", 
                      `${brandsList.length} total brands will be styled dynamically in the desktop and mobile/tablet drawers.`)}
                    </span>
                  </div>
                </div>
              </div>

            </div>
          )}

          {/* TAB: NOTIFICATIONS & RESTOCK ALERTS (SIMULATED EMAIL INBOX) */}
          {activeTab === "notifications" && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 animate-fade-in text-xs">
              {/* Restock Subscriptions */}
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-gray-100 pb-3">
                  <div>
                    <h4 className="font-bold text-gray-900 text-sm flex items-center gap-2">
                      <Bell className="w-4 h-4 text-rose-500" />
                      <span>{t("درخواست‌های اطلاع از موجودی", "Back-in-Stock Alerts")}</span>
                    </h4>
                    <p className="text-[11px] text-gray-500 mt-0.5">
                      {t("لیست محصولات ناموجودی که برای بازگشت آن‌ها ایمیل ثبت شده است.", "Out-of-stock products queued for simulated restock email alerts.")}
                    </p>
                  </div>
                  <span className="text-[10px] font-bold bg-rose-50 text-rose-600 px-2.5 py-1 rounded-lg border border-rose-100">
                    {restockAlerts.length} {t("مورد", "items")}
                  </span>
                </div>

                {restockAlerts.length === 0 ? (
                  <div className="p-8 bg-gray-50 rounded-2xl border border-gray-100 text-center text-gray-400 space-y-2">
                    <Bell className="w-8 h-8 text-gray-300 mx-auto" />
                    <p>{t("هنوز درخواستی برای «به من اطلاع بده» ثبت نشده است.", "No restock alerts registered yet.")}</p>
                    <p className="text-[10px]">
                      {t("برای تست، در صفحه فروشگاه روی محصول ناموجود «به من اطلاع بده» را بزنید.", "Click \"Notify Me\" on any sold-out item in the store to register an alert.")}
                    </p>
                  </div>
                ) : (
                  <div className="space-y-3 max-h-[380px] overflow-y-auto pr-1">
                    {restockAlerts.map((alert) => (
                      <div
                        key={alert.id}
                        className="p-4 bg-white rounded-2xl border border-rose-100 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                      >
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-gray-900">
                              {t(alert.productNameFa, alert.productNameEn)}
                            </span>
                            {alert.notified ? (
                              <span className="text-[9px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200 px-2 py-0.5 rounded-full flex items-center gap-1">
                                <Check className="w-3 h-3" />
                                {t("ایمیل ارسال شد", "Email Sent")}
                              </span>
                            ) : (
                              <span className="text-[9px] font-bold bg-amber-50 text-amber-700 border border-amber-200 px-2 py-0.5 rounded-full">
                                {t("در انتظار موجودی", "Waiting for Stock")}
                              </span>
                            )}
                          </div>
                          <div className="text-[11px] text-gray-500 flex items-center gap-1.5 font-sans">
                            <Mail className="w-3.5 h-3.5 text-rose-400" />
                            <span>{alert.email}</span>
                            <span className="text-gray-300">•</span>
                            <span className="text-[10px]">{alert.createdAt}</span>
                          </div>
                        </div>

                        {!alert.notified && onSimulateRestock && (
                          <button
                            onClick={() => onSimulateRestock(alert.productId)}
                            className="bg-rose-500 hover:bg-rose-600 text-white text-[10px] font-bold px-3 py-2 rounded-xl transition-all cursor-pointer flex items-center gap-1.5 shrink-0"
                          >
                            <PackageCheck className="w-3.5 h-3.5" />
                            <span>{t("شبیه‌سازی شارژ انبار و ارسال ایمیل", "Simulate Restock Email")}</span>
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Simulated Email Notification Inbox */}
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-gray-100 pb-3">
                  <div>
                    <h4 className="font-bold text-gray-900 text-sm flex items-center gap-2">
                      <Mail className="w-4 h-4 text-rose-500" />
                      <span>{t("صندوق ایمیل‌ها و اعلانات شبیه‌سازی‌شده", "Simulated Email & Alerts Inbox")}</span>
                    </h4>
                    <p className="text-[11px] text-gray-500 mt-0.5">
                      {t("تمامی ایمیل‌های تأیید ثبت درخواست و بازگشت موجودی کالا در اینجا نمایش داده می‌شوند.", "Confirmation and back-in-stock emails appear here.")}
                    </p>
                  </div>
                  <span className="text-[10px] font-bold bg-gray-100 text-gray-600 px-2.5 py-1 rounded-lg">
                    {notifications.length} {t("پیام", "messages")}
                  </span>
                </div>

                {notifications.length === 0 ? (
                  <div className="p-8 bg-gray-50 rounded-2xl border border-gray-100 text-center text-gray-400 space-y-2">
                    <Mail className="w-8 h-8 text-gray-300 mx-auto" />
                    <p>{t("صندوق اعلانات شما فعلاً خالی است.", "Your notifications inbox is currently empty.")}</p>
                  </div>
                ) : (
                  <div className="space-y-3 max-h-[380px] overflow-y-auto pr-1">
                    {notifications.map((n) => (
                      <div
                        key={n.id}
                        className={`p-4 rounded-2xl border transition-all space-y-1.5 ${
                          n.type === "restock"
                            ? "bg-emerald-50/60 border-emerald-200"
                            : "bg-rose-50/40 border-rose-100"
                        }`}
                      >
                        <div className="flex justify-between items-start gap-2">
                          <h5 className="font-bold text-gray-900 text-xs flex items-center gap-1.5">
                            {n.type === "restock" ? (
                              <PackageCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                            ) : (
                              <Mail className="w-4 h-4 text-rose-500 shrink-0" />
                            )}
                            <span>{t(n.titleFa, n.titleEn)}</span>
                          </h5>
                          <span className="text-[10px] text-gray-400 font-sans shrink-0">{n.timestamp}</span>
                        </div>
                        {n.email && (
                          <div className="text-[10px] text-gray-500 font-sans">
                            {t("گیرنده:", "To:")} <span className="font-bold text-gray-700">{n.email}</span>
                          </div>
                        )}
                        <p className="text-[11px] text-gray-700 leading-relaxed">
                          {t(n.bodyFa, n.bodyEn)}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TAB 6: SALES REPORTS & CHARTS (ADMIN ONLY) */}
          {activeTab === "analytics" && (
            <div className="animate-fade-in">
              <AnalyticsPanel isRtl={isRtl} currency={currency} />
            </div>
          )}

          {activeTab === "wordpress" && (
            <div className="space-y-6 animate-fade-in">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-6 rounded-2xl bg-gray-50 border border-gray-100">
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2">
                    <Layers className="w-5 h-5 text-rose-500" />
                    <h3 className="text-base font-black text-gray-900">
                      {t("پوسته اختصاصی وردپرس و ووکامرس بوتیک ساغر (نسخه ۲.۱)", "Boutique Saghar WordPress + WooCommerce Theme v2.1")}
                    </h3>
                  </div>
                  <p className="text-xs text-gray-600 leading-relaxed">
                    {t(
                      "کاملاً بدون المنتور، سازگار با ویرایشگر بلوک گوتنبرگ (Gutenberg)، واکنش‌گرا، راست‌به‌چپ (RTL)، فونت سراسری IRANSans، هدر و منوی شیشه‌ای شفاف بدون حاشیه (Deep Maroon، Tomato Red و Neon Yellow)، لوگوی هماهنگ با پس‌زمینه، کارت‌های سه‌بعدی با درخشش نئونی، بهینه‌سازی سرعت لود و سئوی کامل OpenGraph + JSON-LD.",
                      "Zero Elementor. Native Gutenberg blocks + theme.json, WooCommerce templates, RTL IRANSans, borderless Deep Maroon/Tomato Red/Neon Yellow glass header, coordinated logo, 3D tilt & glow product cards, speed optimizations & full OpenGraph + Product JSON-LD SEO."
                    )}
                  </p>
                </div>

                <a
                  href="/boutique-saghar-wp-theme.zip"
                  download="boutique-saghar-wp-theme.zip"
                  className="inline-flex items-center justify-center gap-2 bg-rose-500 hover:bg-rose-600 text-white font-bold text-xs px-5 py-3 rounded-xl shadow-md transition-all shrink-0"
                >
                  <Download className="w-4 h-4" />
                  <span>{t("دانلود مستقیم فایل نصبی (نسخه ۲.۱ ZIP)", "Download Theme v2.1 (ZIP)")}</span>
                </a>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="p-5 rounded-2xl border border-gray-100 bg-gray-50/70 space-y-3">
                  <h4 className="text-sm font-bold text-gray-900 flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    <span>{t("قابلیت‌های پیاده‌سازی‌شده در قالب نسخه ۲.۱", "Built-in Features (v2.1)")}</span>
                  </h4>
                  <ul className="space-y-2 text-xs text-gray-700 leading-relaxed">
                    <li>• {t("سازگاری کامل با ووکامرس: فروشگاه، صفحه محصول، سبد خرید ایجکس، برچسب قرمز اتمام موجودی و فیلتر فروش ویژه", "Full WooCommerce templates, AJAX cart fragment, red out-of-stock label & sale filter")}</li>
                    <li>• {t("کاملاً بدون المنتور با ۳ بلوک اختصاصی گوتنبرگ و الگوی آماده صفحه اصلی", "Zero Elementor — 3 dynamic Gutenberg blocks & homepage pattern")}</li>
                    <li>• {t("هدر و منوی شیشه‌ای شفاف بدون حاشیه با رنگ‌های Deep Maroon، Tomato Red و Neon Yellow و لوگوی هماهنگ عاجی و زرد نئونی", "Borderless transparent glass header & menu in Deep Maroon, Tomato Red & Neon Yellow with matching logo")}</li>
                    <li>• {t("کارت‌های محصول با افکت چرخش سه‌بعدی نرم (3D Tilt) و درخشش نئونی، حالت روشن/تیره و احترام به prefers-reduced-motion", "Smooth 3D tilt & neon-glow product cards, Light/Dark mode & reduced-motion support")}</li>
                    <li>• {t("بهینه‌سازی سرعت (defer اسکریپت‌ها، preconnect، حذف اموجی‌های پیش‌فرض وردپرس و lazy loading تصاویر) و واکنش‌گرایی موبایل", "Performance tuned (defer scripts, preconnect, emoji removal, lazy images) & mobile-first responsive CSS")}</li>
                    <li>• {t("پنل تنظیمات اختصاصی پیشخوان وردپرس، سفارشی‌ساز زنده، جستجوی ایجکس و سئوی کامل (OpenGraph، Twitter Cards و اسکیمای JSON-LD فروشگاه و محصول)", "Dedicated wp-admin options page, Customizer, AJAX search & full OpenGraph + Product JSON-LD SEO")}</li>
                  </ul>
                </div>

                <div className="p-5 rounded-2xl border border-gray-100 bg-gray-50/70 space-y-3">
                  <h4 className="text-sm font-bold text-gray-900 flex items-center gap-2">
                    <FileCode className="w-4 h-4 text-rose-500" />
                    <span>{t("ساختار فایل‌های قالب و راهنمای نصب", "Theme Files & Installation")}</span>
                  </h4>
                  <pre className="bg-gray-950 text-emerald-300 text-[11px] p-3.5 rounded-xl overflow-x-auto leading-relaxed" dir="ltr">
{`boutique-saghar/
├── style.css & theme.json (Gutenberg v2)
├── functions.php
├── header.php / footer.php
├── front-page.php / page.php / index.php
├── template-virtual-try-on.php (پرو مجازی)
├── inc/
│   ├── class-megamenu-walker.php
│   ├── admin-settings.php (WP Dashboard)
│   ├── customizer.php
│   ├── woocommerce-setup.php
│   ├── gutenberg-blocks.php
│   └── seo-schema.php
├── woocommerce/
│   ├── archive-product.php
│   └── single-product.php
├── patterns/home-showcase.php
└── assets/ (css/theme.css, js/theme.js, js/blocks.js)`}
                  </pre>
                  <p className="text-[11px] text-gray-600 leading-relaxed">
                    {t(
                      "نصب: پیشخوان وردپرس ← نمایش ← پوسته‌ها ← افزودن پوسته جدید ← بارگذاری پوسته ← انتخاب فایل boutique-saghar-wp-theme.zip و فعال‌سازی.",
                      "Install: WP Admin → Appearance → Themes → Add New → Upload Theme → boutique-saghar-wp-theme.zip."
                    )}
                  </p>
                </div>
              </div>
            </div>
          )}

        </div>

      </div>

      {/* FLOATING MOBILE SMARTPHONE SIMULATION FOR SMS NOTIFICATIONS (Extremely beautiful UX) */}
      {mobileSms && (
        <div className="fixed bottom-6 left-6 w-80 bg-gray-900 text-white rounded-3xl p-4.5 border border-gray-800 shadow-2xl z-[150] flex flex-col justify-between gap-3 animate-bounce shadow-rose-950/20">
          <div className="flex justify-between items-center text-[10px] border-b border-gray-800 pb-2">
            <span className="flex items-center gap-1">
              <Smartphone className="w-3.5 h-3.5 text-rose-400" />
              <span>{t("پیامک جدید دریافت شد!", "NEW MESSAGE RECEIVED")}</span>
            </span>
            <span className="font-sans">الان</span>
          </div>

          <div className="space-y-1 text-xs">
            <span className="font-bold text-rose-300 font-sans block">{mobileSms.sender}</span>
            <p className="text-gray-200 leading-normal">{mobileSms.body}</p>
          </div>

          <div className="flex justify-between items-center text-[9px] text-gray-500 pt-1">
            <span>{t("ارائه شده توسط پنل پیامکی وب‌سرویس", "Delivered via SMS Web-Service API")}</span>
            <button 
              onClick={() => setMobileSms(null)}
              className="text-gray-400 hover:text-white font-bold cursor-pointer"
            >
              ✕
            </button>
          </div>
        </div>
      )}

    </div>
  );
}

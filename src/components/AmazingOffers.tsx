import React, { useState, useEffect } from "react";
import { Clock, ShoppingCart, Percent, Code, Check, Flame, Bell } from "lucide-react";
import { Product } from "../types";
import { PRODUCTS } from "../data/products";

interface AmazingOffersProps {
  isRtl: boolean;
  currency: "IRT" | "USD";
  products?: Product[];
  onProductSelect: (p: Product) => void;
  onAddToBag: (p: Product, color: string, size: string) => void;
  onNotifyMe?: (p: Product) => void;
}

export default function AmazingOffers({ isRtl, currency, products, onProductSelect, onAddToBag, onNotifyMe }: AmazingOffersProps) {
  // Countdown Timer state: counting down to midnight
  const [timeLeft, setTimeLeft] = useState({ hours: 0, minutes: 0, seconds: 0 });
  const [showCodeView, setShowCodeView] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  // Filter products for amazing offers
  const amazingOffers = (products || PRODUCTS).filter((p) => p.isAmazingOffer);

  useEffect(() => {
    const calculateTimeUntilMidnight = () => {
      const now = new Date();
      const midnight = new Date();
      midnight.setHours(24, 0, 0, 0); // Next midnight
      
      const diffMs = midnight.getTime() - now.getTime();
      
      const hours = Math.floor(diffMs / (1000 * 60 * 60));
      const minutes = Math.floor((diffMs / (1000 * 60)) % 60);
      const seconds = Math.floor((diffMs / 1000) % 60);
      
      setTimeLeft({ hours, minutes, seconds });
    };

    calculateTimeUntilMidnight();
    const interval = setInterval(calculateTimeUntilMidnight, 1000);
    return () => clearInterval(interval);
  }, []);

  const t = (fa: string, en: string) => (isRtl ? fa : en);

  // Formatted string with leading zeros
  const padZero = (num: number) => num.toString().padStart(2, "0");

  // WooCommerce PHP Template Code String
  const woocommercePHPCode = `<?php
/**
 * WooCommerce Custom Flash Sale Widget Loop Template
 * Optimized with wc_get_products() for outstanding query speeds.
 */

if ( ! defined( 'ABSPATH' ) ) {
    exit; // Exit if accessed directly
}

// 1. Optimized Query for Flash Sale Products
$args = array(
    'limit'        => 6,
    'status'       => 'publish',
    'featured'     => true,
    'meta_key'     => '_sale_price',
    'meta_value'   => '0',
    'meta_compare' => '>',
    'orderby'      => 'date',
    'order'        => 'DESC',
);

$products = wc_get_products( $args );

if ( ! empty( $products ) ) : ?>
    <div className="luxeaura-flash-sale-carousel swiper-container">
        <div className="swiper-wrapper">
            <?php foreach ( $products as $product ) : 
                $post_id = $product->get_id();
                $brand = $product->get_attribute( 'pa_brand' ); // Custom brand attribute
                $stock_count = $product->get_stock_quantity();
                $total_sales = get_post_meta( $post_id, 'total_sales', true );
                $initial_stock = $stock_count + intval($total_sales);
                $stock_percentage = $initial_stock > 0 ? round(($stock_count / $initial_stock) * 100) : 0;
            ?>
                <div className="swiper-slide product-card-matte p-4 rounded-2xl bg-white shadow-sm border border-pink-100">
                    <div className="relative overflow-hidden rounded-xl bg-gray-50 mb-3">
                        <?php echo $product->get_image('shop_catalog', array('class' => 'transition-transform duration-500 hover:scale-105')); ?>
                        <span className="absolute top-2 right-2 bg-pink-500 text-white text-xs px-2 py-1 rounded-full">
                            -<?php echo round( ( ( $product->get_regular_price() - $product->get_sale_price() ) / $product->get_regular_price() ) * 100 ); ?>%
                        </span>
                    </div>

                    <span className="text-[10px] uppercase font-bold text-pink-500 tracking-wider">
                        <?php echo esc_html( $brand ); ?>
                    </span>
                    
                    <h3 className="font-serif text-sm font-bold text-gray-800 my-1">
                        <?php echo esc_html( $product->get_name() ); ?>
                    </h3>

                    <div className="flex items-center gap-2 my-2">
                        <span className="text-sm font-bold text-gray-900"><?php echo $product->get_price_html(); ?></span>
                    </div>

                    <!-- Progress Bar Scarcity -->
                    <div className="stock-scarcity-meter mt-3">
                        <div className="flex justify-between text-[10px] text-gray-500 mb-1">
                            <span>فقط <?php echo $stock_count; ?> عدد باقی مانده</span>
                            <span><?php echo $stock_percentage; ?>%</span>
                        </div>
                        <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
                            <div className="h-full bg-pink-500" style="width: <?php echo $stock_percentage; ?>%"></div>
                        </div>
                    </div>
                </div>
            <?php endforeach; ?>
        </div>
    </div>
<?php endif; ?>`;

  return (
    <div className={`w-full bg-gradient-to-b from-rose-50/40 to-white py-10 sm:py-16 px-3 sm:px-6 md:px-8 border-b border-rose-50 ${isRtl ? "font-iransans" : ""}`}>
      <div className="max-w-7xl mx-auto">
        
        {/* HEADER OF FLASH SALE WIDGET */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 sm:mb-10 gap-4 sm:gap-6">
          <div className="flex items-center gap-3 min-w-0">
            <div className="p-2.5 sm:p-3 bg-rose-100 text-rose-600 rounded-2xl shadow-sm shrink-0">
              <Flame className="w-5 h-5 sm:w-6 sm:h-6 text-rose-500 shrink-0" />
            </div>
            <div className="min-w-0">
              <h2 className={`text-xl sm:text-2xl md:text-3xl ${isRtl ? "font-iransans" : "font-serif"} font-bold text-gray-900 leading-snug`}>
                {t("پیشنهادهای شگفت‌انگیز ساغر", "Boutiquesaghar Flash Sale Masterpieces")}
              </h2>
              <p className="text-[11px] sm:text-xs text-rose-500 font-medium mt-1">
                {t("⚡ آفرهای شگفت‌انگیز ویژه اعضای کلاب تا نیمه‌شب امشب", "⚡ Extreme scarcity offers expiring at midnight")}
              </p>
            </div>
          </div>

          {/* COUNTDOWN TIMER TO MIDNIGHT */}
          <div className="w-full sm:w-auto flex flex-wrap items-center justify-between sm:justify-center gap-2.5 sm:gap-3 bg-white p-2.5 sm:p-3 rounded-2xl shadow-sm border border-rose-100 shrink-0">
            <span className="text-[11px] sm:text-xs font-medium text-gray-500 flex items-center gap-1.5 whitespace-nowrap">
              <Clock className="w-4 h-4 text-rose-400 shrink-0" />
              {t("زمان باقی‌مانده:", "Time Remaining:")}
            </span>
            
            <div className="flex items-center gap-1.5 font-mono tabular-nums text-sm sm:text-base font-bold text-rose-600" dir="ltr">
              <div className="bg-rose-50 px-2 sm:px-2.5 py-1 rounded-lg border border-rose-100 min-w-[2.1rem] text-center">
                {padZero(timeLeft.hours)}
              </div>
              <span>:</span>
              <div className="bg-rose-50 px-2 sm:px-2.5 py-1 rounded-lg border border-rose-100 min-w-[2.1rem] text-center">
                {padZero(timeLeft.minutes)}
              </div>
              <span>:</span>
              <div className="bg-rose-50 px-2 sm:px-2.5 py-1 rounded-lg border border-rose-100 min-w-[2.1rem] text-center">
                {padZero(timeLeft.seconds)}
              </div>
            </div>
          </div>
        </div>

        {/* SWIPER-STYLE GRID CAROUSEL FOR FLASH SALE PRODUCTS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {amazingOffers.map((product) => {
            // Compute percentage stock
            const stockPercent = Math.round((product.stockCount / product.initialStock) * 100);
            const isLowStock = product.stockCount <= 3;
            
            return (
              <div
                key={product.id}
                className="group product-card-depth p-4 flex flex-col justify-between"
              >
                {/* Sale Percent Badge */}
                <div className="product-card-float absolute top-3.5 right-3.5 z-20 bg-white/28 backdrop-blur-md text-stone-900 text-[10px] font-sans font-bold px-2 py-0.5 border border-white/50 flex items-center gap-0.5">
                  <Percent className="w-3 h-3" />
                  <span>
                    {Math.round(
                      ((product.originalPriceIrt - product.priceIrt) / product.originalPriceIrt) * 100
                    )}
                    %
                  </span>
                </div>

                <div>
                  {/* Photo with colorless glass frame and sheen sweep */}
                  <div className="product-card-media aspect-[4/5] mb-4 cursor-pointer" onClick={() => onProductSelect(product)}>
                    <img
                      src={product.image}
                      alt={product.nameFa}
                      loading="lazy"
                      decoding="async"
                      className="product-card-img w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/18 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center z-10">
                      <button className="product-card-quickview bg-white/30 hover:bg-white/45 backdrop-blur-xl text-stone-900 text-[11px] font-bold py-2 px-3.5 border border-white/60 shadow-lg cursor-pointer">
                        {t("مشاهده جزئیات", "Quick View")}
                      </button>
                    </div>
                  </div>

                  {/* Brand Tag */}
                  <div className="flex justify-between items-center">
                    <span className={`text-[10px] ${isRtl ? "font-iransans" : "font-serif"} font-bold text-stone-500 tracking-wider uppercase`}>
                      {t(product.brandFa, product.brandEn)}
                    </span>
                    <span className="text-[9px] text-stone-500 font-sans">
                      {t(product.subCategoryFa, product.subCategoryEn)}
                    </span>
                  </div>

                  {/* Product Title */}
                  <h3
                    onClick={() => onProductSelect(product)}
                    className={`${isRtl ? "font-iransans" : "font-serif"} text-sm font-bold text-stone-900 mt-1.5 opacity-90 group-hover:opacity-100 transition-opacity cursor-pointer line-clamp-1`}
                  >
                    {t(product.nameFa, product.nameEn)}
                  </h3>

                  {/* Pricing row */}
                  <div className="flex items-baseline gap-2 mt-2">
                    <span className="text-sm font-sans font-extrabold text-gray-900">
                      {currency === "IRT"
                        ? `${(product.priceIrt * 10).toLocaleString("fa-IR")} ریال`
                        : `$${product.priceUsd}`}
                    </span>
                    <span className="text-xs font-sans text-gray-400 line-through">
                      {currency === "IRT"
                        ? `${(product.originalPriceIrt * 10).toLocaleString("fa-IR")} ریال`
                        : `$${product.originalPriceUsd}`}
                    </span>
                  </div>

                  {product.stockCount === 0 && (
                    <div className="out-of-stock-label mt-2.5 inline-flex items-center gap-1.5 text-[11px] font-extrabold text-red-600 bg-red-500/10 border border-red-500/40 px-2.5 py-1 rounded-[6px]">
                      <span className="w-1.5 h-1.5 rounded-full bg-red-500 inline-block" />
                      <span>{t("اتمام موجودی", "Out of Stock")}</span>
                    </div>
                  )}
                </div>

                {/* STOCK SCARCITY METER PROGRESS BAR */}
                <div className="mt-5 space-y-1.5 pt-4 border-t border-white/30">
                  <div className="flex justify-between text-[10px] font-medium">
                    <span className={product.stockCount === 0 ? "text-red-600 font-extrabold" : isLowStock ? "text-stone-800 font-bold" : "text-stone-600"}>
                      {product.stockCount === 0 ? (
                        t("اتمام موجودی", "Out of Stock")
                      ) : isLowStock ? (
                        t(`فقط ${product.stockCount} عدد در انبار باقیست`, `Only ${product.stockCount} left`)
                      ) : (
                        t(`موجودی کالا: ${product.stockCount} عدد`, `In Stock: ${product.stockCount}`)
                      )}
                    </span>
                    <span className="text-stone-500">{stockPercent}%</span>
                  </div>
                  <div className="w-full h-1 bg-white/25 rounded-[6px] overflow-hidden border border-white/30">
                    <div
                      className={`h-full transition-all duration-1000 ${
                        product.stockCount === 0 ? "bg-red-500" : "bg-stone-800/65"
                      }`}
                      style={{ width: `${stockPercent}%` }}
                    />
                  </div>
                </div>

                {/* Instant Purchase / Notify Me */}
                <div className="mt-4 flex gap-2">
                  {product.stockCount === 0 && onNotifyMe ? (
                    <button
                      onClick={() => onNotifyMe(product)}
                      className="flex-1 text-xs font-bold py-2.5 rounded-[6px] border border-red-500/60 transition-colors flex items-center justify-center gap-1.5 cursor-pointer bg-red-600 hover:bg-red-700 text-white"
                    >
                      <Bell className="w-3.5 h-3.5" />
                      <span>{t("به من اطلاع بده", "Notify Me")}</span>
                    </button>
                  ) : (
                    <button
                      disabled={product.stockCount === 0}
                      onClick={() => {
                        if (product.stockCount > 0) {
                          onAddToBag(product, product.colors[0].hex, product.sizes[0] || "M");
                        }
                      }}
                      className={`flex-1 text-xs font-bold py-2.5 rounded-[6px] border backdrop-blur-md transition-colors flex items-center justify-center gap-1.5 cursor-pointer ${
                        product.stockCount === 0
                          ? "bg-red-500/12 text-red-600 cursor-not-allowed border-red-500/40"
                          : "bg-white/22 hover:bg-white/42 text-stone-900 border-white/45"
                      }`}
                    >
                      <ShoppingCart className="w-3.5 h-3.5" />
                      <span>{product.stockCount === 0 ? t("اتمام موجودی", "Out of Stock") : t("افزودن به سبد", "Add to Bag")}</span>
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* WOOCOMMERCE CODE EXPORT WIDGET AT BOTTOM (Gutenberg / WooCommerce ready, no Elementor) */}
        <div className="mt-12 bg-white rounded-3xl border border-gray-100 shadow-sm overflow-hidden">
          <div
            onClick={() => setShowCodeView(!showCodeView)}
            className="p-5 bg-gray-50 flex justify-between items-center cursor-pointer hover:bg-gray-100/50 transition-colors"
          >
            <div className="flex items-center gap-2">
              <Code className="w-4 h-4 text-rose-500 animate-pulse" />
              <span className="text-xs font-bold text-gray-800">
                {t("💡 دریافت قالب PHP ووکامرس و کد Swiper.js برای این ویجت", "💡 Get WooCommerce PHP Loop & Swiper.js template")}
              </span>
            </div>
            <span className="text-[10px] bg-rose-100 text-rose-700 px-2 py-1 rounded-full font-sans uppercase">
              {showCodeView ? t("بستن کد", "Hide Code") : t("نمایش کد", "Show Code")}
            </span>
          </div>

          {showCodeView && (
            <div className="p-6 border-t border-gray-100 bg-gray-950 text-emerald-400 font-mono text-xs overflow-x-auto max-h-[400px] select-all">
              <div className="flex justify-between items-center text-gray-400 text-[10px] pb-3 border-b border-gray-800 mb-4 uppercase">
                <span>woocommerce-flash-sale-loop.php</span>
                <span className="text-rose-400">Optimized with wc_get_products()</span>
              </div>
              <pre className="whitespace-pre">{woocommercePHPCode}</pre>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}

import { useState } from "react";
import {
  X,
  Check,
  Copy,
  Calendar,
  ShoppingBag,
  Clock,
  
} from "lucide-react";

import Button from "../common/button";

export default function OrderConfirmationModal({
  isOpen = false,
  onClose,
  onGoHome,
  onTrackOrder,
  orderId,
  orderDate,
  orderType,
  orderStatus = "قيد التجهيز",
  isLibraryDemo = false,
  productName,
  productPrice,
}) {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const handleCopy = async () => {
    if (!orderId) return;

    try {
      await navigator.clipboard.writeText(String(orderId));
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      console.error("فشل نسخ رقم الطلب:", error);
    }
  };

  const handleHome = () => {
    if (onGoHome) {
      onGoHome();
    } else {
      onClose?.();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-primary/50 p-4 backdrop-blur-sm">
      <div className="relative w-full max-w-md rounded-3xl border border-border bg-surface p-6 shadow-2xl sm:p-8">

        <button
          type="button"
          onClick={onClose}
          aria-label="إغلاق"
          className="absolute left-5 top-5 rounded-full p-2 text-muted transition-colors hover:bg-input hover:text-primary"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="mx-auto mb-5 mt-3 flex h-16 w-16 items-center justify-center rounded-full bg-secondary/10">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-secondary">
            <Check className="h-7 w-7 stroke-[2.5] text-inverse-text" />
          </div>
        </div>

        <div className="mb-6 text-center">
          <h2 className="mb-2 text-xl font-bold text-primary sm:text-2xl">
            {isLibraryDemo
              ? "تم شراء القطعة بنجاح!"
              : "تم تأكيد طلبك بنجاح"}
          </h2>

          <p className="text-sm leading-relaxed text-primary">
            {isLibraryDemo
              ? "شكراً لاهتمامك بمنتجات BADEEL."
              : "شكراً لك على طلبك، سنعمل على تجهيزه ومتابعة تنفيذه."}
          </p>
        </div>

        {isLibraryDemo ? (
          <div className="mb-7 space-y-4 rounded-2xl border border-border bg-bg p-4 sm:p-5">
            <div className="flex items-center justify-between gap-3">
              <span className="text-sm font-medium text-muted">
                اسم القطعة
              </span>
              <span className="text-sm font-semibold text-primary">
                {productName || "—"}
              </span>
            </div>

            <div className="flex items-center justify-between gap-3">
              <span className="text-sm font-medium text-muted">
                السعر
              </span>
              <span className="text-sm font-semibold text-primary">
                {productPrice != null
                  ? `$${Number(productPrice).toFixed(2)}`
                  : "—"}
              </span>
            </div>
          </div>
        ) : (
          <div className="mb-7 space-y-4 rounded-2xl border border-border bg-bg p-4 sm:p-5">

            <div className="flex items-center justify-between gap-3">
              <span className="w-28 shrink-0 text-sm font-medium text-muted">
                رقم الطلب
              </span>

              <div className="flex flex-1 items-center justify-start gap-2">
                <button
                  type="button"
                  onClick={handleCopy}
                  disabled={!orderId}
                  title="نسخ رقم الطلب"
                  className="text-muted transition-colors hover:text-secondary disabled:opacity-40"
                >
                  {copied ? (
                    <Check className="h-4 w-4" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </button><span className="text-sm font-semibold text-primary">
                  {orderId || "—"}
                </span>
              </div>
            </div>

            <div className="flex items-center justify-between gap-3">
              <span className="w-28 shrink-0 text-sm font-medium text-muted">
                تاريخ الطلب
              </span>

              <div className="flex flex-1 items-center justify-start gap-2">
                <Calendar className="h-4 w-4 shrink-0 text-muted" />
                <span className="text-sm font-semibold text-primary">
                  {orderDate || "—"}
                </span>
              </div>
            </div>

            <div className="flex items-center justify-between gap-3">
              <span className="w-28 shrink-0 text-sm font-medium text-muted">
                نوع الطلب
              </span>

              <div className="flex flex-1 items-center justify-start gap-2">
                <ShoppingBag className="h-4 w-4 shrink-0 text-muted" />
                <span className="text-sm font-semibold text-primary">
                  {orderType || "—"}
                </span>
              </div>
            </div>

            <div className="flex items-center justify-between gap-3">
              <span className="w-28 shrink-0 text-sm font-medium text-muted">
                حالة الطلب
              </span>

              <div className="flex flex-1 items-center justify-start gap-2">
                <Clock className="h-4 w-4 shrink-0 text-muted" />
                <span className="text-sm font-semibold text-primary">
                  {orderStatus}
                </span>
              </div>
            </div>
          </div>
        )}

        {isLibraryDemo ? (
          <Button
            onClick={handleHome}
            variant="filled"
            bgColor="bg-primary"
            textColor="text-inverse-text"
            size="md"
            shape="rounded"
          >
            حسناً
          </Button>
        ) : (
          <div className="grid grid-cols-2 gap-3">
            <Button
              onClick={onTrackOrder}
              variant="filled"
              bgColor="bg-primary"
              textColor="text-inverse-text"
              size="md"
              shape="rounded"
            >
              عرض تفاصيل الطلب
            </Button>

            <Button
              onClick={handleHome}
              variant="outline"
              textColor="text-primary"
              borderColor="border-primary"
              size="md"
              shape="rounded"
            >
              العودة للرئيسية
            </Button>
          </div>
        )}

      </div>
    </div>
  );
}
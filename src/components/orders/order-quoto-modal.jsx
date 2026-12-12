import { CheckCircle2, Clock3, CalendarDays, Sparkles } from "lucide-react";

export default function OrderQuoteModal({
  isOpen,
  quote,
  onAccept,
  onReject,
}) {
  if (!isOpen || !quote) return null;

  const formattedExpiry = quote.quoteExpiresAt
    ? new Date(quote.quoteExpiresAt).toLocaleDateString("ar", {
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    : "—";

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-[#071B2D]/70 p-4 backdrop-blur-sm">
      <div
        dir="rtl"
        className="relative w-full max-w-lg overflow-hidden rounded-[28px] border border-white/60 bg-white shadow-2xl"
      >
       
        <div className="relative overflow-hidden bg-[#0B2D4B] px-7 pb-10 pt-8 text-center">
          <div className="absolute -left-12 -top-16 h-40 w-40 rounded-full bg-[#0087B5]/30 blur-2xl" />
          <div className="absolute -bottom-16 -right-10 h-40 w-40 rounded-full bg-[#F57C00]/20 blur-2xl" />

          <div className="relative mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-2xl border border-white/20 bg-white/10 text-[#F57C00] shadow-lg">
            <Sparkles size={32} />
          </div>

          <p className="relative mb-2 text-sm font-medium text-[#80C9E3]">
            BADEEL | بديـل
          </p>

          <h2 className="relative text-2xl font-bold text-white">
            عرض سعر قطعتك جاهز!
          </h2>

          <p className="relative mt-3 text-sm leading-7 text-white/75">
            تم تجهيز عرض السعر الخاص بطلبك. راجع التفاصيل وأكّد رغبتك بالمتابعة.
          </p>
        </div>

       
        <div className="relative mx-6 -mt-5 rounded-2xl border border-[#F57C00]/25 bg-white p-5 text-center shadow-lg">
          <p className="mb-2 text-sm font-medium text-[#687985]">
            السعر الإجمالي
          </p>

          <div className="flex items-baseline justify-center gap-2">
            <span className="text-4xl font-extrabold tracking-tight text-[#0B2D4B]">
              {quote.totalPrice}
            </span>
            <span className="text-sm font-bold text-[#F57C00]">
              $
            </span>
          </div>

          <div className="mx-auto mt-3 h-1 w-16 rounded-full bg-[#F57C00]" />
        </div>

     
        <div className="space-y-3 px-6 pb-2 pt-6">
          <div className="flex items-center gap-4 rounded-xl bg-[#F4F6F9] p-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#0087B5]/10 text-[#0087B5]">
              <Clock3 size={22} />
            </div>

            <div>
              <p className="text-xs text-[#687985]">مدة التصنيع المتوقعة</p>
              <p className="mt-1 font-bold text-[#0B2D4B]">
                {quote.etaDays} أيام
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4 rounded-xl bg-[#F4F6F9] p-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F57C00]/10 text-[#F57C00]">
              <CalendarDays size={22} />
            </div>

            <div>
              <p className="text-xs text-[#687985]">صلاحية عرض السعر</p>
              <p className="mt-1 font-bold text-[#0B2D4B]">
                {formattedExpiry}
              </p>
            </div>
          </div>
        </div>

       
        <div className="px-6 pb-7 pt-5">
          <p className="mb-5 text-center text-sm leading-7 text-[#687985]">
            هل توافق على عرض السعر؟ عند الموافقة ستتمكن من إدخال بياناتك
            لاستكمال طلب التصنيع.
          </p>

          <button
            type="button"
            onClick={onAccept}
            className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#F57C00] px-5 py-4 font-bold text-white shadow-lg shadow-[#F57C00]/20 transition hover:bg-[#DF6E00]"
          >
            <CheckCircle2 size={20} />
            موافق، متابعة الطلب
          </button><button
            type="button"
            onClick={onReject}
            className="mt-3 w-full rounded-xl border border-[#DDE2E8] bg-white px-5 py-3 font-semibold text-[#687985] transition hover:bg-[#F4F6F9]"
          >
            رفض عرض السعر
          </button>
        </div>
      </div>
    </div>
  );
}
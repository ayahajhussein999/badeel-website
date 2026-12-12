import { useState } from "react";
import {
  UserRound,
  MapPin,
  CreditCard,
  Wallet,
  LockKeyhole,
} from "lucide-react";

export default function CustomerCheckoutForm({
  onSubmit,
  isSubmitting = false,
}) {
  const [formData, setFormData] = useState({
    fullName: "",
    deliveryAddress: "",
    paymentMethod: "COD",
  });

  const [error, setError] = useState("");

  const handleChange = (field, value) => {
    setFormData((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setError("");

    if (!formData.fullName.trim()) {
      setError("يرجى إدخال الاسم الكامل");
      return;
    }

    if (!formData.deliveryAddress.trim()) {
      setError("يرجى إدخال عنوان التوصيل");
      return;
    }

    onSubmit?.({
      ...formData,
      paymentMethod: "COD",
    });
  };

  return (
    <form onSubmit={handleSubmit} className="w-full space-y-6">
      <section className="rounded-2xl border border-border bg-surface p-5 md:p-7">
        <div className="mb-6">
          <h3 className="flex items-center gap-2 text-lg font-semibold text-text">
            <UserRound size={18} className="text-secondary" />
            بيانات العميل والتوصيل
          </h3>

          <p className="mt-2 text-sm text-muted">
            أدخل بياناتك لاستكمال طلب تصنيع قطعتك.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
       
          <div>
            <label className="mb-2 block text-sm font-semibold text-text">
              الاسم الكامل
            </label>

            <input
              type="text"
              required
              maxLength={100}
              value={formData.fullName}
              onChange={(event) =>
                handleChange("fullName", event.target.value)
              }
              placeholder="أدخل اسمك الكامل"
              className="h-11 w-full rounded-lg border border-border bg-input px-3 text-sm text-text outline-none focus:border-secondary"
            />
          </div>

          
          <div className="md:col-span-2">
            <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-text">
              <MapPin size={17} className="text-secondary" />
              عنوان التوصيل
            </label>

            <textarea
              required
              rows={3}
              value={formData.deliveryAddress}
              onChange={(event) =>
                handleChange("deliveryAddress", event.target.value)
              }
              placeholder="أدخل عنوان التوصيل بالتفصيل..."
              className="w-full resize-none rounded-xl border border-border bg-input p-4 text-sm text-text outline-none placeholder:text-muted focus:border-secondary"
            />
          </div>

         
          <div className="md:col-span-2">
            <label className="mb-3 block text-sm font-semibold text-text">
              طريقة الدفع
            </label>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
             
              <button
                type="button"
                onClick={() =>
                  handleChange("paymentMethod", "COD")
                }
                className={`flex items-center gap-3 rounded-xl border p-4 text-right transition-colors ${
                  formData.paymentMethod === "COD"
                    ? "border-secondary bg-surface text-secondary"
                    : "border-border bg-input text-text"
                }`}
              >
                <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-secondary/10 text-secondary">
                  <CreditCard size={20} />
                </div><div>
                  <p className="text-sm font-semibold">
                    الدفع عند الاستلام
                  </p>
                  <p className="mt-1 text-xs text-muted">
                    ادفع عند استلام القطعة.
                  </p>
                </div>

                <div
                  className={`mr-auto size-4 rounded-full border-2 ${
                    formData.paymentMethod === "COD"
                      ? "border-secondary bg-secondary"
                      : "border-border"
                  }`}
                />
              </button>

             
              <div className="relative flex items-center gap-3 rounded-xl border border-border bg-input p-4 opacity-60">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-surface text-muted">
                  <Wallet size={20} />
                </div>

                <div>
                  <p className="text-sm font-semibold text-text">
                    الدفع الإلكتروني
                  </p>
                  <p className="mt-1 text-xs text-muted">
                    غير متاح حالياً
                  </p>
                </div>

                <div className="mr-auto flex items-center gap-1 text-muted">
                  <LockKeyhole size={15} />
                </div>
              </div>
            </div>
          </div>
        </div>

        {error && (
          <p className="mt-5 rounded-lg border border-error/30 bg-error/10 p-3 text-sm text-error">
            {error}
          </p>
        )}
      </section>

      <div className="flex justify-end pt-2">
        <button
          type="submit"
          disabled={isSubmitting}
          className="h-11 rounded-lg bg-primary px-6 text-sm font-semibold text-inverse-text transition-colors hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isSubmitting
            ? "جارٍ تأكيد الطلب..."
            : "تأكيد وإرسال الطلب"}
        </button>
      </div>
    </form>
  );
}
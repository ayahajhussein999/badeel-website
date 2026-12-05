import { useMemo } from "react";
import {
  FileText,
  X,
  Check,
  Clock,
  Package,
} from "lucide-react";
import { useOrderById } from "../../hooks/use-app";

export default function OrderDetailsModal({ orderId, onClose }) {
  const { data, isLoading, isError } = useOrderById(orderId);

  const order = useMemo(() => {
    return (
      data?.order ??
      data?.data?.order ??
      data?.data ??
      data ??
      null
    );
  }, [data]);

  if (!orderId) return null;

  const getValue = (...values) =>
    values.find(
      (value) => value !== undefined && value !== null && value !== ""
    );

  const currentOrder = order?.order ?? order;

  const currentId = getValue(
    currentOrder?.id,
    currentOrder?.order_id,
    orderId
  );

  const orderName = getValue(
    currentOrder?.part_name,
    currentOrder?.Part_name,
    currentOrder?.product_name,
    currentOrder?.name,
    currentOrder?.title,
    "طلب تصنيع قطعة"
  );

  const orderDate = getValue(
    currentOrder?.created_at,
    currentOrder?.createdAt,
    currentOrder?.order_date,
    currentOrder?.date
  );

  const rawStatus = String(
    getValue(
      currentOrder?.status,
      currentOrder?.order_status,
      currentOrder?.state,
      ""
    )
  ).toLowerCase();

  const statusInfo = (() => {
    if (
      rawStatus.includes("cancel") ||
      rawStatus.includes("reject") ||
      rawStatus.includes("ملغ") ||
      rawStatus.includes("رفض")
    ) {
      return { label: "ملغى", index: -1 };
    }

    if (
      rawStatus.includes("deliver") ||
      rawStatus.includes("complete") ||
      rawStatus.includes("مكتمل") ||
      rawStatus.includes("تسليم")
    ) {
      return { label: "تم التسليم", index: 5 };
    }

    if (
      rawStatus.includes("ship") ||
      rawStatus.includes("transit") ||
      rawStatus.includes("شحن")
    ) {
      return { label: "تم الشحن", index: 4 };
    }

    if (
      rawStatus.includes("manufactur") ||
      rawStatus.includes("تصنيع")
    ) {
      return { label: "قيد التصنيع", index: 3 };
    }

    if (
      rawStatus.includes("process") ||
      rawStatus.includes("progress") ||
      rawStatus.includes("معالج") ||
      rawStatus.includes("تنفيذ")
    ) {
      return { label: "قيد المعالجة", index: 2 };
    }

    if (
      rawStatus.includes("review") ||
      rawStatus.includes("pending") ||
      rawStatus.includes("مراجعة") ||
      rawStatus.includes("انتظار")
    ) {
      return { label: "بانتظار المراجعة", index: 1 };
    }

    return {
      label: getValue(
        currentOrder?.status,
        currentOrder?.order_status,
        "غير محددة"
      ),
      index: 0,
    };
  })();

  const formatDate = (value) => {
    if (!value) return "—";

    const date = new Date(value);

    if (Number.isNaN(date.getTime())) return value;

    return new Intl.DateTimeFormat("ar", {
      year: "numeric",
      month: "long",
      day: "numeric",
    }).format(date);
  };

  const formatPrice = (value) =>
    value == null ? "—" : `${value} ر.س`;

  const timelineTitles = [
    "استلام الطلب",
    "مراجعة المواصفات",
    "قيد المعالجة",
    "قيد التصنيع",
    "جاهز للتسليم",
    "تم التسليم",
  ];

  const timelineSteps = timelineTitles.map((title, index) => ({
    id: index + 1,
    title,
    status:
      statusInfo.index === -1
        ? "upcoming"
        : index < statusInfo.index
          ? "completed"
          : index === statusInfo.index
            ? "current"
            : "upcoming",
  }));

  const image = getValue(
    currentOrder?.preview_image,
    currentOrder?.image,
    currentOrder?.image_url,
    currentOrder?.part_image
  );

  const quantity = getValue(
    currentOrder?.quantity,
    currentOrder?.count
  );

  const material = getValue(
    currentOrder?.material_name,
    currentOrder?.material,
    currentOrder?.recommended_material
  );

  const color = getValue(
    currentOrder?.color_name,
    currentOrder?.color
  );const totalPrice = getValue(
    currentOrder?.total_price,
    currentOrder?.final_price,
    currentOrder?.price,
    currentOrder?.amount
  );

  const recipient =
    currentOrder?.delivery_info ??
    currentOrder?.shipping_address ??
    currentOrder?.address ??
    {};

  const orderInfo = [
    {
      label: "رقم الطلب",
      value: `#${currentId}`,
      dir: "ltr",
      isBold: true,
    },
    {
      label: "نوع الطلب",
      value: getValue(
        currentOrder?.order_type,
        currentOrder?.type,
        "تصميم وتصنيع مخصص"
      ),
    },
    {
      label: "تاريخ الإنشاء",
      value: formatDate(orderDate),
    },
    {
      label: "حالة الدفع",
      value: getValue(
        currentOrder?.payment_status,
        currentOrder?.paymentStatus,
        "غير محددة"
      ),
      isPaid:
        String(currentOrder?.payment_status ?? "").toLowerCase() ===
        "paid",
    },
  ];

  const deliveryInfo = [
    {
      label: "اسم المستلم",
      value: getValue(
        recipient?.recipient_name,
        recipient?.name,
        currentOrder?.recipient_name,
        currentOrder?.customer_name
      ),
    },
    {
      label: "رقم الجوال",
      value: getValue(
        recipient?.phone,
        currentOrder?.phone,
        currentOrder?.phone_number
      ),
      dir: "ltr",
    },
    {
      label: "المدينة والحي",
      value: getValue(
        recipient?.city,
        currentOrder?.city,
        currentOrder?.address_text,
        currentOrder?.delivery_address
      ),
    },
    {
      label: "طريقة الشحن",
      value: getValue(
        currentOrder?.shipping_method,
        currentOrder?.delivery_method
      ),
    },
  ];

  const specs = [
    {
      label: "الكمية",
      value: quantity != null ? `${quantity} قطعة` : "—",
    },
    {
      label: "المادة",
      value: material ?? "—",
    },
    {
      label: "اللون",
      value: color ?? "—",
    },
    {
      label: "السعر الإجمالي",
      value: formatPrice(totalPrice),
      isBold: true,
    },
  ];

  const progressWidth =
    statusInfo.index > 0
      ? `${(statusInfo.index / 5) * 84}%`
      : "0%";

  const statusColor =
    statusInfo.index === -1
      ? "bg-error/10 text-error border-error/30"
      : statusInfo.index === 5
        ? "bg-success/10 text-success border-success/30"
        : "bg-waiting/10 text-waiting border-waiting/30";

  if (isLoading) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
        <div className="bg-surface border border-border rounded-2xl p-8 text-sm text-muted">
          جاري تحميل تفاصيل الطلب...
        </div>
      </div>
    );
  }

  if (isError || !order) {
    return (
      <div
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
        onClick={onClose}
      >
        <div
          className="bg-surface border border-border w-full max-w-md rounded-2xl p-8 text-center shadow-xl"
          onClick={(e) => e.stopPropagation()}
        >
          <p className="text-sm text-muted mb-5">
            {isError
              ? "تعذر تحميل تفاصيل الطلب حالياً. يرجى المحاولة مرة أخرى."
              : "لم يتم العثور على الطلب."}
          </p>

          <button
            onClick={onClose}
            className="px-5 py-2.5 rounded-lg bg-primary text-inverse-text text-sm hover:opacity-90 transition"
          >
            العودة إلى طلباتي
          </button>
        </div>
      </div>
    );
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <div
        className="bg-surface text-text w-full max-w-3xl rounded-2xl shadow-2xl border border-border overflow-hidden"onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-5 sm:px-6 py-4 border-b border-border flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-input text-muted flex items-center justify-center shrink-0">
              <FileText className="w-5 h-5" />
            </div>

            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h2 className="text-base font-bold text-text">
                  تفاصيل الطلب
                </h2>

                <span
                  dir="ltr"
                  className="px-2 py-0.5 text-xs font-semibold text-secondary bg-secondary/10 rounded-md"
                >
                  #{currentId}
                </span>
              </div>

              <p className="text-xs text-muted mt-0.5">
                تاريخ الطلب: {formatDate(orderDate)}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <span
              className={`hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium border ${statusColor}`}
            >
              <Clock className="w-3.5 h-3.5" />
              {statusInfo.label}
            </span>

            <button
              onClick={onClose}
              className="p-1.5 rounded-lg border border-border text-muted hover:text-text hover:bg-input transition"
              aria-label="إغلاق"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="p-4 sm:p-6 space-y-6 max-h-[85vh] overflow-y-auto">
          {/* Product Summary */}
          <div className="bg-bg border border-border rounded-xl p-4 flex flex-col sm:flex-row gap-4">
            <div className="w-full sm:w-44 h-36 sm:h-28 bg-surface border border-border rounded-lg shrink-0 flex items-center justify-center overflow-hidden">
              {image ? (
                <img
                  src={image}
                  alt={orderName}
                  className="w-full h-full object-contain"
                />
              ) : (
                <div className="flex flex-col items-center gap-2 text-muted">
                  <Package className="w-8 h-8" />
                  <span className="text-xs">صورة القطعة</span>
                </div>
              )}
            </div>

            <div className="flex-1 flex flex-col justify-between min-w-0">
              <div>
                <span className="text-xs font-semibold text-accent">
                  {getValue(
                    currentOrder?.order_type,
                    currentOrder?.type,
                    "تصميم مخصص"
                  )}
                </span>

                <h3 className="text-base font-bold text-text mt-1">
                  {orderName}
                </h3>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 mt-4">
                {specs.map((item, index) => (
                  <div
                    key={index}
                    className="bg-surface border border-border rounded-lg p-2.5 text-center min-w-0"
                  >
                    <p className="text-xs text-muted">
                      {item.label}
                    </p>

                    <p
                      className={`text-xs mt-1 break-words ${
                        item.isBold
                          ? "font-bold text-text"
                          : "font-semibold text-text"
                      }`}
                    >
                      {item.value}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>{/* Timeline */}
          <div>
            <div className="flex items-center justify-between gap-3 mb-4">
              <h4 className="text-sm font-bold text-text border-r-4 border-secondary pr-2.5">
                مراحل تنفيذ الطلب
              </h4>

              <span className="text-xs text-muted font-medium whitespace-nowrap">
                {statusInfo.index >= 0
                  ?` المرحلة ${statusInfo.index + 1} من 6`
                  : "الطلب ملغى"}
              </span>
            </div>

            <div className="bg-bg border border-border rounded-xl p-5 overflow-x-auto">
              <div className="min-w-[540px] relative flex items-start justify-between">
                <div className="absolute top-4 right-8 left-8 h-0.5 bg-border z-0" />

                {statusInfo.index > 0 && (
                  <div
                    className="absolute top-4 right-8 h-0.5 bg-success z-0"
                    style={{ width: progressWidth }}
                  />
                )}

                {timelineSteps.map((step) => (
                  <div
                    key={step.id}
                    className="relative z-10 flex flex-col items-center text-center w-24"
                  >
                    {step.status === "completed" && (
                      <div className="w-8 h-8 rounded-full bg-success text-white flex items-center justify-center shadow-sm">
                        <Check className="w-4 h-4 stroke-[2.5]" />
                      </div>
                    )}

                    {step.status === "current" && (
                      <div className="w-8 h-8 rounded-full bg-accent text-white flex items-center justify-center ring-4 ring-accent/15 shadow-sm">
                        <span className="w-2.5 h-2.5 rounded-full bg-white" />
                      </div>
                    )}

                    {step.status === "upcoming" && (
                      <div className="w-8 h-8 rounded-full bg-surface border border-border text-muted text-xs font-semibold flex items-center justify-center">
                        {step.id}
                      </div>
                    )}

                    <p
                      className={`text-xs font-bold mt-2.5 ${
                        step.status === "upcoming"
                          ? "text-muted"
                          : "text-text"
                      }`}
                    >
                      {step.title}
                    </p>

                    <span className="mt-1 text-[10px] text-muted">
                      {step.status === "current"
                        ? "المرحلة الحالية"
                        : "—"}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Information Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Order Info */}
            <div>
              <h4 className="text-sm font-bold text-text border-r-4 border-secondary pr-2.5 mb-3">
                معلومات الطلب
              </h4>

              <div className="bg-bg border border-border rounded-xl p-4 space-y-3 text-xs">
                {orderInfo.map((row, index) => (
                  <div
                    key={index}
                    className={`flex items-center justify-between gap-3 ${
                      index !== orderInfo.length - 1
                        ? "border-b border-border pb-2.5"
                        : ""
                    }`}
                  >
                    <span className="text-muted shrink-0">
                      {row.label}
                    </span>

                    <span
                      dir={row.dir ?? "rtl"}
                      className={
                        row.isPaid? "font-bold text-success"
                          : row.isBold
                            ? "font-bold text-text"
                            : "font-semibold text-text text-left"
                      }
                    >
                      {row.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Delivery Info */}
            <div>
              <h4 className="text-sm font-bold text-text border-r-4 border-secondary pr-2.5 mb-3">
                معلومات التوصيل
              </h4>

              <div className="bg-bg border border-border rounded-xl p-4 space-y-3 text-xs">
                {deliveryInfo.map((row, index) => (
                  <div
                    key={index}
                    className={`flex items-center justify-between gap-3 ${
                      index !== deliveryInfo.length - 1
                        ? "border-b border-border pb-2.5"
                        : ""
                    }`}
                  >
                    <span className="text-muted shrink-0">
                      {row.label}
                    </span>

                    <span
                      dir={row.dir ?? "rtl"}
                      className="font-semibold text-text text-left"
                    >
                      {row.value ?? "—"}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
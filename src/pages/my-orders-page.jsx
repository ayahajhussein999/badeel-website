import { useMemo, useState } from "react";
import {
  Box,
  Clock,
  Layers,
  CheckCircle2,
  Truck,
  Check,
  X,
  RefreshCw,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useOrders } from "../hooks/use-app";
import OrderDetailsModal from "../components/orders/order-details-modal";

export default function MyOrdersPage() {
  const navigate = useNavigate();
  const [selectedOrderId, setSelectedOrderId] = useState(null);

  const { data, isLoading, isError } = useOrders();

  const orders = useMemo(() => {
    if (Array.isArray(data)) return data;

    const result =
      data?.orders ??
      data?.data?.orders ??
      data?.items ??
      data?.data ??
      [];

    return Array.isArray(result) ? result : [];
  }, [data]);

  const getStatus = (order) => {
    const rawStatus = String(
      order.status ?? order.order_status ?? order.state ?? ""
    ).toLowerCase();

    if (
      rawStatus.includes("cancel") ||
      rawStatus.includes("reject") ||
      rawStatus.includes("ملغ")
    ) {
      return { label: "ملغى", type: "cancelled" };
    }

    if (
      rawStatus.includes("deliver") ||
      rawStatus.includes("complete") ||
      rawStatus.includes("مكتمل") ||
      rawStatus.includes("تم التسليم")
    ) {
      return { label: "تم التسليم", type: "delivered" };
    }

    if (
      rawStatus.includes("ship") ||
      rawStatus.includes("transit") ||
      rawStatus.includes("شحن")
    ) {
      return { label: "تم الشحن", type: "shipped" };
    }

    if (
      rawStatus.includes("review") ||
      rawStatus.includes("pending") ||
      rawStatus.includes("مراجعة") ||
      rawStatus.includes("انتظار")
    ) {
      return { label: "بانتظار المراجعة", type: "review" };
    }

    if (
      rawStatus.includes("process") ||
      rawStatus.includes("manufactur") ||
      rawStatus.includes("معالج") ||
      rawStatus.includes("تصنيع")
    ) {
      return { label: "قيد المعالجة", type: "processing" };
    }

    if (
      rawStatus.includes("progress") ||
      rawStatus.includes("قيد التنفيذ")
    ) {
      return { label: "قيد التنفيذ", type: "shipping" };
    }

    return {
      label: order.status ?? order.order_status ?? "غير محددة",
      type: "unknown",
    };
  };

  const getStatusBadge = (status) => {
    const config = {
      shipping: {
        Icon: Truck,
        style: "bg-warning/10 text-warning border-warning/30",
      },
      delivered: {
        Icon: Check,
        style: "bg-success/10 text-success border-success/30",
      },
      shipped: {
        Icon: Check,
        style: "bg-success/10 text-success border-success/30",
      },
      review: {
        Icon: RefreshCw,
        style: "bg-waiting/10 text-waiting border-waiting/30",
      },
      processing: {
        Icon: RefreshCw,
        style: "bg-waiting/10 text-waiting border-waiting/30",
      },
      cancelled: {
        Icon: X,
        style: "bg-error/10 text-error border-error/30",
      },
      unknown: {
        Icon: null,
        style: "bg-input text-muted border-border",
      },
    };

    const { Icon, style } = config[status.type] ?? config.unknown;

    return (
      <span
        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border whitespace-nowrap ${style}`}
      >
        {Icon && <Icon className="w-3.5 h-3.5" />}
        {status.label}
      </span>
    );
  };

  const stats = useMemo(() => {
    const statuses = orders.map(getStatus);

    return {
      total: orders.length,
      processing: statuses.filter(
        (s) => s.type === "review" || s.type === "processing"
      ).length,
      inProgress: statuses.filter(
        (s) => s.type === "shipping" || s.type === "shipped"
      ).length,
      completed: statuses.filter((s) => s.type === "delivered").length,
    };
  }, [orders]);

  const formatDate = (value) => {
    if (!value) return "—";

    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return value;return new Intl.DateTimeFormat("ar", {
      year: "numeric",
      month: "long",
      day: "numeric",
    }).format(date);
  };

  const getOrderName = (order) =>
    order.part_name ??
    order.Part_name ??
    order.product_name ??
    order.name ??
    order.title ??
    "طلب تصنيع قطعة";

  const getOrderId = (order) => order.id ?? order.order_id;

  const getOrderDate = (order) =>
    order.created_at ??
    order.createdAt ??
    order.order_date ??
    order.date;

  const getOrderPrice = (order) =>
    order.total_price ??
    order.final_price ??
    order.price ??
    order.amount;

  const getOrderType = (order) => {
    const type = String(
      order.type ?? order.order_type ?? ""
    ).toLowerCase();

    if (
      type.includes("product") ||
      type.includes("ready") ||
      type.includes("جاهز")
    ) {
      return "قطعة جاهزة";
    }

    return "تصميم مخصص";
  };

  const statCards = [
    {
      title: "إجمالي الطلبات",
      value: stats.total,
      icon: Box,
      iconStyle: "bg-input text-muted",
    },
    {
      title: "قيد المعالجة",
      value: stats.processing,
      icon: Clock,
      iconStyle: "bg-warning/10 text-warning",
    },
    {
      title: "قيد التنفيذ",
      value: stats.inProgress,
      icon: Layers,
      iconStyle: "bg-waiting/10 text-waiting",
    },
    {
      title: "الطلبات المكتملة",
      value: stats.completed,
      icon: CheckCircle2,
      iconStyle: "bg-success/10 text-success",
    },
  ];

  return (
    <main className="container w-full mx-auto sm:px-6 lg:px-8 py-8 lg:py-10">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5 mb-8">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-text">
            طلباتي
          </h1>
          <p className="text-sm text-muted mt-2">
            تابع طلباتك واطلع على مراحل تجهيز وتصنيع قطعك.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <button
            onClick={() => navigate("/products")}
            className="px-4 py-2.5 rounded-lg border border-border bg-surface text-text text-sm font-medium hover:bg-input transition"
          >
            طلب قطعة جاهزة
          </button>

          <button
            onClick={() => navigate("/manufacturing")}
            className="px-4 py-2.5 rounded-lg bg-accent hover:opacity-90 text-white text-sm font-medium shadow-sm transition"
          >
            طلب تصميم قطعة
          </button>
        </div>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-7">
        {statCards.map((card) => {
          const Icon = card.icon;

          return (
            <div
              key={card.title}
              className="min-w-0 bg-surface p-5 rounded-xl border border-border shadow-sm flex items-center justify-between gap-3"
            >
              <div>
                <p className="text-sm font-medium text-muted">
                  {card.title}
                </p>
                <p className="text-2xl font-bold text-text mt-2">
                  {isLoading ? "..." : card.value}
                </p>
              </div>

              <div
                className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${card.iconStyle}`}
              >
                <Icon className="w-5 h-5" />
              </div>
            </div>
          );
        })}
      </div>

      {/* Orders Table */}
      <div className="bg-surface rounded-xl border border-border shadow-sm overflow-hidden">
        <div className="px-5 py-4 border-b border-border">
          <h2 className="font-bold text-base text-text">
            قائمة الطلبات
          </h2>
          <p className="text-xs text-muted mt-1">
            جميع طلباتك وتفاصيل حالتها الحالية.
          </p>
        </div>{isLoading ? (
          <div className="py-16 text-center text-sm text-muted">
            جاري تحميل الطلبات...
          </div>
        ) : isError ? (
          <div className="py-16 px-4 text-center text-sm text-muted">
            تعذر تحميل الطلبات حالياً. يرجى المحاولة مرة أخرى.
          </div>
        ) : orders.length === 0 ? (
          <div className="py-16 px-4 text-center">
            <div className="w-14 h-14 mx-auto rounded-full bg-input flex items-center justify-center mb-4">
              <Box className="w-6 h-6 text-muted" />
            </div>
            <p className="font-semibold text-text">
              لا توجد طلبات حالياً
            </p>
            <p className="text-sm text-muted mt-2">
              ستظهر طلباتك هنا بعد إرسال أول طلب.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[950px] text-right border-collapse">
              <thead>
                <tr className="bg-input/60 border-b border-border text-xs font-semibold text-muted">
                  <th className="py-4 px-5 whitespace-nowrap">رقم الطلب</th>
                  <th className="py-4 px-5 whitespace-nowrap">اسم القطعة</th>
                  <th className="py-4 px-5 whitespace-nowrap">نوع الطلب</th>
                  <th className="py-4 px-5 whitespace-nowrap">تاريخ الطلب</th>
                  <th className="py-4 px-5 whitespace-nowrap">الحالة</th>
                  <th className="py-4 px-5 whitespace-nowrap">السعر</th>
                  <th className="py-4 px-5 text-center whitespace-nowrap">
                    الإجراءات
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-border text-sm">
                {orders.map((order, index) => {
                  const status = getStatus(order);
                  const id = getOrderId(order);

                  return (
                    <tr
                      key={id ?? index}
                      className="hover:bg-input/40 transition"
                    >
                      <td
                        className="py-4 px-5 font-semibold text-secondary whitespace-nowrap"
                        dir="ltr"
                      >
                        {id != null ? `#${id}` : "—"}
                      </td>

                      <td className="py-4 px-5">
                        <div className="flex items-center gap-3 min-w-[180px]">
                          <div className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0 bg-input text-muted">
                            <Box className="w-4 h-4" />
                          </div>
                          <span className="font-semibold text-text">
                            {getOrderName(order)}
                          </span>
                        </div>
                      </td>

                      <td className="py-4 px-5">
                        <span className="px-2.5 py-1.5 rounded-md bg-input text-muted text-xs font-medium whitespace-nowrap">
                          {getOrderType(order)}
                        </span>
                      </td>

                      <td className="py-4 px-5 text-xs text-muted whitespace-nowrap">
                        {formatDate(getOrderDate(order))}
                      </td>

                      <td className="py-4 px-5 whitespace-nowrap">
                        {getStatusBadge(status)}
                      </td>

                      <td className="py-4 px-5 font-bold text-text whitespace-nowrap">
                        {getOrderPrice(order) == null
                          ? "—"
                          : `${getOrderPrice(order)} ر.س`}
                      </td>

                      <td className="py-4 px-5 text-center whitespace-nowrap"><button
                          onClick={() => {
                            if (id != null) setSelectedOrderId(id);
                          }}
                          disabled={id == null}
                          className="px-3.5 py-2 rounded-lg border border-border text-xs font-medium text-text hover:bg-input disabled:opacity-40 disabled:cursor-not-allowed transition"
                        >
                          عرض التفاصيل
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <OrderDetailsModal
        orderId={selectedOrderId}
        onClose={() => setSelectedOrderId(null)}
      />
    </main>
  );
}
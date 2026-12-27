import { useState } from "react";
import { useQueries } from "@tanstack/react-query";

import {
  useNotifications,
  useMarkNotificationAsRead,
  useMarkAllNotificationsAsRead,
  useSubmitOrderReview,
} from "../hooks/use-app";

import WebsiteService from "../api/website-service";

import {
  Bell,
  Clock,
  MessageCircle,
  Star,
  X,
} from "lucide-react";

export default function NotificationsPage() {
  const { data, isLoading, isError } = useNotifications();

  const markAsRead = useMarkNotificationAsRead();
  const markAllAsRead = useMarkAllNotificationsAsRead();
  const submitReview = useSubmitOrderReview();

  const [selectedOrderId, setSelectedOrderId] = useState(null);
  const [fits, setFits] = useState(true);
  const [rating, setRating] = useState(5);
  const [reviewComment, setReviewComment] = useState("");

  const notifications = data?.items ?? [];
  const unreadCount = data?.unread ?? 0;

  const orderIds = [
    ...new Set(
      notifications
        .map((notification) => notification.orderId)
        .filter(Boolean)
    ),
  ];

  const orderQueries = useQueries({
    queries: orderIds.map((id) => ({
      queryKey: ["order", id],
      queryFn: () => WebsiteService.getOrderById(id),
      enabled: !!id,
    })),
  });

  const formatDate = (value) => {
    if (!value) return "—";

    const date = new Date(value);

    if (Number.isNaN(date.getTime())) return "—";

    return new Intl.DateTimeFormat("ar", {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }).format(date);
  };

  const handleNotificationClick = (notification) => {
    if (!notification.isRead) {
      markAsRead.mutate(notification.id);
    }
  };

  const getOrderData = (orderId) => {
    const index = orderIds.indexOf(orderId);
    return index === -1 ? null : orderQueries[index]?.data;
  };

  const canReviewOrder = (order) => {
    return (
      order?.orderStatus === "DELIVERED" &&
      order.rating == null &&
      order.warrantyStatus !== "REFUNDED" &&
      order.payment?.paymentStatus !== "REFUNDED"
    );
  };

  const openReviewModal = (orderId) => {
    setSelectedOrderId(orderId);
    setFits(true);
    setRating(5);
    setReviewComment("");
  };

  const closeReviewModal = () => {
    if (submitReview.isPending) return;
    setSelectedOrderId(null);
  };

  const handleSubmitReview = (e) => {
    e.preventDefault();

    if (!selectedOrderId || rating < 1 || rating > 5) return;

    submitReview.mutate(
      {
        orderId: selectedOrderId,
        data: {
          fits,
          rating,
          reviewComment: reviewComment.trim(),
        },
      },
      {
        onSuccess: () => {
          setSelectedOrderId(null);
          setReviewComment("");
        },
      }
    );
  };

  

  return (
    <main className="container mx-auto w-full px-4 sm:px-6 lg:px-8 py-8 lg:py-10">
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold text-text">
            الإشعارات
          </h1>

          <p className="text-sm text-muted mt-2">
            تابع آخر التحديثات والرسائل المتعلقة بطلباتك.
          </p>
        </div>

        {unreadCount > 0 && (
          <button
            type="button"
            onClick={() => markAllAsRead.mutate()}
            disabled={markAllAsRead.isPending}
            className="px-4 py-2 rounded-lg bg-accent text-white font-semibold text-sm hover:bg-accent/90 transition disabled:opacity-60"
          >
            {markAllAsRead.isPending
              ? "جاري التحديث..."
              : "قراءة الكل"}
          </button>
        )}
      </div>{isLoading ? (
        <div className="bg-surface border border-border rounded-xl py-16 text-center text-muted">
          جاري تحميل الإشعارات...
        </div>
      ) : isError ? (
        <div className="bg-surface border border-border rounded-xl py-16 text-center text-error">
          تعذر تحميل الإشعارات حالياً.
        </div>
      ) : notifications.length === 0 ? (
        <div className="bg-surface border border-border rounded-xl py-16 text-center">
          <Bell className="w-10 h-10 text-muted mx-auto mb-4" />

          <p className="font-semibold text-text">
            لا توجد إشعارات حالياً
          </p>

          <p className="text-sm text-muted mt-2">
            ستظهر هنا التحديثات المتعلقة بطلباتك.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {notifications.map((notification) => {
            const order = notification.orderId ?
              getOrderData(notification.orderId)
              : null;

           const showReviewButton =
  notification.message === "وصلت قطعتك، هل ركّبتها بنجاح؟" &&
  canReviewOrder(order);
            return (
              <article
                key={notification.id}
                className={`bg-surface border rounded-xl p-5 transition ${
                  notification.isRead
                    ? "border-border hover:border-secondary/30"
                    : "border-secondary/40 bg-secondary/[0.03]"
                }`}
              >
                <button
                  type="button"
                  onClick={() =>
                    handleNotificationClick(notification)
                  }
                  className="w-full text-right"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-11 h-11 rounded-xl bg-secondary/10 text-secondary flex items-center justify-center shrink-0">
                      <MessageCircle className="w-5 h-5" />
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <h2 className="font-bold text-text">
                          {notification.orderId ?
                         ` تحديث بخصوص الطلب #${notification.orderId}`
                            : "إشعار جديد"}
                        </h2>

                        {!notification.isRead && (
                          <span className="w-2.5 h-2.5 rounded-full bg-accent shrink-0" />
                        )}
                      </div>

                      <p className="text-sm sm:text-base text-text leading-7">
                        {notification.message}
                      </p>

                      <div className="flex items-center gap-2 mt-4 text-xs text-muted">
                        <Clock className="w-3.5 h-3.5" />
                        <span>
                          {formatDate(notification.sentAt)}
                        </span>
                      </div>
                    </div>
                  </div>
                </button>

                {showReviewButton && (
                  <div className="flex justify-end mt-4 pt-4 border-t border-border">
                    <button
                      type="button"
                      onClick={() =>
                        openReviewModal(notification.orderId)
                      }
                      className="px-5 py-2 rounded-lg bg-primary text-white text-sm font-semibold hover:opacity-90 transition"
                    >
                      قيّم الطلب
                    </button>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}

      {selectedOrderId && (
        <div
          className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4"onClick={closeReviewModal}
        >
          <div
            className="bg-surface w-full max-w-lg rounded-2xl shadow-xl p-6 max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-text">
                تقييم الطلب #{selectedOrderId}
              </h2>

              <button
                type="button"
                onClick={closeReviewModal}
                disabled={submitReview.isPending}
                className="text-muted hover:text-text transition disabled:opacity-50"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmitReview}>
              <div className="mb-6">
                <label className="block font-semibold text-text mb-3">
                  هل القطعة مناسبة وركّبت بنجاح؟
                </label>

                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setFits(true)}
                    className={`py-3 rounded-lg border font-semibold transition ${
                      fits
                        ? "border-secondary bg-secondary/10 text-secondary"
                        : "border-border text-muted"
                    }`}
                  >
                    نعم، مناسبة
                  </button>

                  <button
                    type="button"
                    onClick={() => setFits(false)}
                    className={`py-3 rounded-lg border font-semibold transition ${
                      !fits
                        ? "border-secondary bg-secondary/10 text-secondary"
                        : "border-border text-muted"
                    }`}
                  >
                    لا، غير مناسبة
                  </button>
                </div>
              </div>

              <div className="mb-6">
                <label className="block font-semibold text-text mb-3">
                  تقييمك للقطعة
                </label>

                <div className="flex items-center justify-center gap-3">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setRating(star)}
                      aria-label={`${star} نجوم`}
                      className="transition hover:scale-110"
                    >
                      <Star
                        className={`w-8 h-8 ${
                          star <= rating
                            ? "fill-accent text-accent"
                            : "text-border"
                        }`}
                      />
                    </button>
                  ))}
                </div>

                <p className="text-xs text-muted text-center mt-2">
                  {rating} من 5 نجوم
                </p>
              </div>

              <div className="mb-6">
                <label className="block font-semibold text-text mb-2">
                  تعليقك
                </label>

                <textarea
                  value={reviewComment}
                  onChange={(e) =>
                    setReviewComment(e.target.value)
                  }
                  rows={4}
                  placeholder="اكتبي رأيك بالقطعة..."
                  className="w-full rounded-lg border border-border bg-surface p-3 text-text outline-none focus:border-secondary resize-y"
                />
              </div>

              {submitReview.isError && (
                <p className="text-sm text-error mb-4">
                  تعذر إرسال التقييم. حاولي مرة أخرى.
                </p>
              )}<div className="flex gap-3">
                <button
                  type="submit"
                  disabled={submitReview.isPending}
                  className="flex-1 py-3 rounded-lg bg-primary text-white font-semibold hover:opacity-90 transition disabled:opacity-60"
                >
                  {submitReview.isPending
                    ? "جاري إرسال التقييم..."
                    : "إرسال التقييم"}
                </button>

                <button
                  type="button"
                  onClick={closeReviewModal}
                  disabled={submitReview.isPending}
                  className="px-5 py-3 rounded-lg border border-border text-text font-semibold hover:bg-input transition"
                >
                  إلغاء
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </main>
  );
}
import { useNotifications, useMarkNotificationAsRead, useMarkAllNotificationsAsRead } from "../hooks/use-app";
import { Bell, Clock, MessageCircle } from "lucide-react";

export default function NotificationsPage() {
  const { data, isLoading, isError } = useNotifications();

  const markAsRead = useMarkNotificationAsRead();
  const markAllAsRead = useMarkAllNotificationsAsRead();

  const notifications = data?.items ?? [];
  const unreadCount = data?.unread ?? 0;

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
            {markAllAsRead.isPending ? "جاري التحديث..." : "قراءة الكل"}
          </button>
        )}
      </div>

      {isLoading ? (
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
          {notifications.map((notification) => (
            <button
              type="button"
              key={notification.id}
              onClick={() => handleNotificationClick(notification)}
              className={`w-full text-right bg-surface border rounded-xl p-5 transition ${
                notification.isRead
                  ? "border-border hover:border-secondary/30"
                  : "border-secondary/40 bg-secondary/[0.03] hover:bg-secondary/[0.06]"
              }`}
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
                  </p><div className="flex items-center gap-2 mt-4 text-xs text-muted">
                    <Clock className="w-3.5 h-3.5" />
                    <span>{formatDate(notification.sentAt)}</span>
                  </div>
                </div>
              </div>
            </button>
          ))}
        </div>
      )}
    </main>
  );
}
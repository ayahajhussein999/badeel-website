import { Link, useNavigate } from "react-router-dom";
import { UserRound, Mail, Package, LogOut, ChevronLeft } from "lucide-react";
import { useAuth } from "../hooks/use-auth-context";
import Button from "../components/common/button";
export default function ProfilePage() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
  await logout();
  navigate("/login");
};

  return (
    <main className="min-h-screen bg-bg py-12 px-6">
      <div className="container mx-auto max-w-3xl">

        {/* عنوان الصفحة */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-primary mb-2">
            حسابي
          </h1>
          <p className="text-muted">
            يمكنك الاطلاع على معلومات حسابك وإدارة طلباتك.
          </p>
        </div>

        {/* بطاقة المستخدم */}
        <div className="bg-surface border border-border rounded-2xl p-6 mb-6">
          <div className="flex items-center gap-4">
            <div className="size-16 rounded-full bg-secondary/10 flex items-center justify-center text-secondary">
              <UserRound size={32} />
            </div>

            <div>
              <h2 className="text-xl font-bold text-primary">
                {user?.name || "المستخدم"}
              </h2>
              <p className="text-muted text-sm mt-1">
                {user?.email || ""}
              </p>
            </div>
          </div>
        </div>

        {/* المعلومات الشخصية */}
        <div className="bg-surface border border-border rounded-2xl p-6 mb-6">
          <h3 className="text-lg font-bold text-primary mb-5">
            المعلومات الشخصية
          </h3>

          <div className="flex items-center gap-3 py-4 border-b border-border">
            <UserRound className="text-secondary" size={21} />
            <div>
              <p className="text-xs text-muted mb-1">الاسم الكامل</p>
              <p className="font-medium text-text">
                {user?.name || "غير متوفر"}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 py-4">
            <Mail className="text-secondary" size={21} />
            <div>
              <p className="text-xs text-muted mb-1">
                البريد الإلكتروني
              </p>
              <p className="font-medium text-text">
                {user?.email || "غير متوفر"}
              </p>
            </div>
          </div>
        </div>

        {/* طلباتي */}
        <Link
          to="/my-orders"
          className="flex items-center justify-between bg-surface border border-border rounded-2xl p-5 mb-6 hover:border-secondary transition-colors"
        >
          <div className="flex items-center gap-3">
            <Package className="text-secondary" size={23} />
            <span className="font-semibold text-primary">
              طلباتي
            </span>
          </div>

          <ChevronLeft size={20} className="text-muted" />
        </Link>

        {/* تسجيل الخروج */}
       <Button
  type="button"
  variant="outline"
  size="lg"
  shape="rounded"
  borderColor="border-accent"
  textColor="text-accent"
  className="w-full"
  onClick={handleLogout}
>
  <LogOut size={20} />
  تسجيل الخروج
</Button>

      </div>
    </main>
  );
}
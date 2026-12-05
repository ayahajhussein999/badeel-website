import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, X, Sun, Moon, UserRound } from "lucide-react";
import badeelIcon from "../../assets/images/Logo.png";
import { useAuth } from "../../hooks/use-auth-context";

export default function Header() {
  const { user } = useAuth();

  const [dark, setDark] = useState(() => {
    return localStorage.getItem("theme") === "dark";
  });

  const [menuOpen, setMenuOpen] = useState(false);

  // تبديل الثيم
  useEffect(() => {
    const theme = dark ? "dark" : "light";

    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [dark]);

  // روابط الموقع
  const navItems = [
    { to: "/", label: "الرئيسية", end: true },
    { to: "/products", label: "مكتبة القطع" },
    { to: "/manufacturing", label: "آلية التصنيع" },
    { to: "/my-orders", label: "طلباتي" },
  ];

  // تنسيق الروابط حسب الصفحة النشطة
  const navClass = ({ isActive }) =>
    `relative whitespace-nowrap py-2 font-normal text-base transition-colors
    border-b 
    ${
      isActive
        ? "border-accent text-text"
        : "border-transparent text-text hover:border-accent"
    }`;

  // إغلاق قائمة الموبايل عند اختيار رابط
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="py-4">
      <div className="container mx-auto">
        <div className="w-full  h-[80px] mx-auto bg-surface text-text rounded-[16px] border border-border px-8 flex items-center justify-between">

          {/* الأيقونة الخاصة بالمشروع */}
          <div className="shrink-0">
            <img src={badeelIcon} alt="BADEEL" />
          </div>

          {/* روابط التنقل - Desktop */}
          <nav className="hidden lg:flex items-center justify-center gap-8 mx-auto">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={navClass}
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* الأزرار والثيم */}
          <div className="flex items-center gap-3 shrink-0">

            {/* تبديل الثيم */}
            <button
              type="button"
              onClick={() => setDark((prev) => !prev)}
              aria-label="تغيير المظهر"
              className="grid place-items-center rounded-md p-2 text-accent hover:bg-accent/10 transition-colors"
            >
              {dark ? <Sun /> : <Moon />}
            </button>

            {/* الحساب - Desktop */}
            <div className="hidden sm:flex items-center gap-3">
              {user ? (
                <Link
                  to="/profile"
                  className="flex items-center gap-2 text-text font-medium whitespace-nowrap"
                >
                  <span className="grid place-items-center size-10 rounded-full bg-input text-secondary">
                    <UserRound size={22} />
                  </span>
                  <span>{user.name}</span>
                </Link>
              ) : (
                <>
                  <Link
                    to="/login"
                    className="border border-text text-text rounded-[10px] px-5 py-2 font-medium text-lg whitespace-nowrap hover:bg-input transition-colors"
                  >
                    تسجيل الدخول
                  </Link>

                  <Link
                    to="/register"
                    className="bg-text text-bg rounded-[10px] px-5 py-2 font-medium text-lg whitespace-nowrap hover:opacity-90 transition-opacity"
                  >
                    إنشاء حساب
                  </Link>
                </>
              )}
            </div>{/* زر قائمة الموبايل */}
            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? "إغلاق القائمة" : "فتح القائمة"}
              aria-expanded={menuOpen}
              className="lg:hidden grid place-items-center rounded-md p-2 text-text hover:bg-input transition-colors"
            >
              {menuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>

        {/* قائمة الموبايل */}
        {menuOpen && (
          <div className="lg:hidden mt-2 bg-surface text-text rounded-lg p-5">
            <nav className="flex flex-col gap-4">
              {navItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  onClick={closeMenu}
                  className={navClass}
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>

            <div className="flex gap-3 mt-5 sm:hidden">
              {user ? (
                <Link
                  to="/profile"
                  onClick={closeMenu}
                  className="flex items-center justify-center gap-2 w-full text-text font-medium py-2"
                >
                  <UserRound size={22} />
                  <span>{user.name}</span>
                </Link>
              ) : (
                <>
                  <Link
                    to="/login"
                    onClick={closeMenu}
                    className="flex-1 text-center border border-text text-text rounded-md px-3 py-3 font-bold text-sm"
                  >
                    تسجيل الدخول
                  </Link>

                  <Link
                    to="/register"
                    onClick={closeMenu}
                    className="flex-1 text-center bg-text text-bg rounded-md px-3 py-3 font-bold text-sm"
                  >
                    إنشاء حساب
                  </Link>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
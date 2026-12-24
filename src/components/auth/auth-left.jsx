import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { Eye, EyeOff, ArrowLeft } from "lucide-react";
import badeelIcon from "../../assets/images/Logo.png";
import InputField from "../common/input-field";
import Button from "../common/button";
import { useLogin, useRegister } from "../../hooks/use-app";

export default function AuthLeft({ mode = "login" }) {
  const isRegister = mode === "register";
  const navigate = useNavigate();
const location = useLocation();
  const loginMutation = useLogin();
  const registerMutation = useRegister();

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [acceptedTerms, setAcceptedTerms] = useState(false);
  const [errors, setErrors] = useState({});
  const [apiError, setApiError] = useState("");
  const [rememberMe, setRememberMe] = useState(false);

  const isSubmitting =
    loginMutation.isPending || registerMutation.isPending;

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
      ...(name === "password" ? { confirmPassword: "" } : {}),
    }));

    setApiError("");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setApiError("");

    const newErrors = {};

   
    if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())
    ) {
      newErrors.email = "يرجى إدخال بريد إلكتروني صحيح";
    }

    if (isRegister) {
    
      if (formData.fullName.trim().length < 2) {
        newErrors.fullName = "يرجى إدخال الاسم الكامل";
      }

      if (
        !/^(?=.*[a-zA-Z\u0600-\u06FF])(?=.*\d).{8,72}$/.test(
          formData.password
        )
      ) {
        newErrors.password =
          "كلمة المرور يجب أن تتكون من 8 محارف على الأقل وتتضمن حرفاً ورقماً";
      }

      
      if (formData.password !== formData.confirmPassword) {
        newErrors.confirmPassword = "كلمتا المرور غير متطابقتين";
      }
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) return;

    if (isRegister) {
      registerMutation.mutate(
        {
          name: formData.fullName.trim(),
          email: formData.email.trim(),
          password: formData.password,
        },
        {
          onSuccess: () => {
            navigate("/login");
          },
          onError: (error) => {
            setApiError(
              error.response?.data?.message ||
                "حدث خطأ أثناء إنشاء الحساب، حاول مجدداً"
            );
          },
        }
      );
    } else {
      loginMutation.mutate(
  {
    email: formData.email.trim(),
    password: formData.password,
    rememberMe,
  },
        {
         onSuccess: () => {
  const redirectTo = location.state?.from;

  navigate(redirectTo || "/", { replace: true });
},
          onError: (error) => {
            setApiError(
              error.response?.data?.message ||
                "البريد الإلكتروني أو كلمة المرور غير صحيحة"
            );
          },
        }
      );
    }
  };

  return (
    <section className="flex min-h-screen w-full items-center justify-center bg-surface px-6 py-10 lg:w-1/2 lg:px-16">
      <div className="w-full max-w-[592px]">

        <div className="mb-8 flex flex-col gap-3">
          <div className="mb-10 flex w-full items-center justify-between">
          
            <Link to="/" className="flex items-center gap-2">
              <img
                src={badeelIcon}
                alt="بديل"
                className="h-10 w-auto"
              />
            </Link>
            <Link
              to="/"
              className="flex items-center gap-2 text-sm font-medium text-secondary transition-colors hover:text-accent"
            >
              <span>العودة للرئيسية</span>
              <ArrowLeft size={18} />
            </Link>
          </div>

          <h2 className="mt-5 mb-2 text-3xl font-semibold text-primary">
            {isRegister ? "أنشئ حسابك" : "مرحباً بعودتك "}
          </h2>

          <p className="text-base text-muted">
            {isRegister
              ? "أدخل بياناتك للبدء باستخدام خدمات بديل."
              : "سجّل دخولك لمتابعة طلباتك والوصول إلى خدمات بديل."}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-5">

          {isRegister && (
            <InputField
              label="الاسم الكامل"
              name="fullName"
              placeholder="أدخل اسمك الكامل"
              value={formData.fullName}
              onChange={handleChange}
              error={errors.fullName}
              required
              className="rounded border bg-surface py-3"
            />
          )}

          <div
            className={
              isRegister
                ? "grid grid-cols-1 gap-4 sm:grid-cols-2"
                : ""
            }
          >
            <InputField
              label="البريد الإلكتروني"
              name="email"
              type="email"
              placeholder="أدخل بريدك الإلكتروني"
              value={formData.email}
              onChange={handleChange}
              error={errors.email}
              required
              autoComplete="email"
              className="mb-4 rounded border bg-surface py-3"
            />

            <div className="mt-4 flex flex-col gap-2 sm:mt-0">
              <label
                htmlFor="password"
                className="text-sm font-medium text-primary"
              >
                كلمة المرور <span className="text-error">*</span>
              </label>

              <div className="relative">
                <InputField
                  name="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="أدخل كلمة المرور"
                  value={formData.password}
                  onChange={handleChange}
                  error={errors.password}
                  required
                  autoComplete={
                    isRegister ? "new-password" : "current-password"
                  }
                  className="rounded border bg-surface py-3 pe-11"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword((prev) => !prev)}
                  className="absolute end-3 top-1/2 -translate-y-1/2 text-muted"
                  aria-label={
                    showPassword
                      ? "إخفاء كلمة المرور"
                      : "إظهار كلمة المرور"
                  }
                >
                  {showPassword ? (
                    <EyeOff size={20} />
                  ) : (
                    <Eye size={20} />
                  )}
                </button>
              </div>

              {!isRegister && (
                <div className="mt-2 flex items-center justify-between gap-3">
                  <label
                    htmlFor="rememberMe"
                    className="flex cursor-pointer items-center gap-2 text-sm text-muted"
                  >
                    <input
  id="rememberMe"
  type="checkbox"
  checked={rememberMe}
  onChange={(e) => setRememberMe(e.target.checked)}
  className="size-4 accent-accent"
/>
                    تذكرني
                  </label>

                  <Link
                    to="/forgot-password"
                    className="text-sm font-medium text-secondary hover:underline"
                  >
                    نسيت كلمة المرور؟
                  </Link>
                </div>
              )}{isRegister && (
                <p className="text-xs text-muted">
                  8 أحرف على الأقل تشمل حرفاً ورقماً.
                </p>
              )}
            </div>
          </div>

          {isRegister && (
            <>
              <div className="relative">
                <InputField
                  label="تأكيد كلمة المرور"
                  name="confirmPassword"
                  type={showConfirmPassword ? "text" : "password"}
                  placeholder="أعد إدخال كلمة المرور"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  error={errors.confirmPassword}
                  required
                  className="rounded border bg-surface py-3 pe-11"
                />

                <button
                  type="button"
                  onClick={() =>
                    setShowConfirmPassword((prev) => !prev)
                  }
                  className="absolute end-3 top-10 text-muted"
                  aria-label={
                    showConfirmPassword
                      ? "إخفاء كلمة المرور"
                      : "إظهار كلمة المرور"
                  }
                >
                  {showConfirmPassword ? (
                    <EyeOff size={20} />
                  ) : (
                    <Eye size={20} />
                  )}
                </button>
              </div>

              <div className="flex items-center gap-2">
                <input
                  id="acceptedTerms"
                  type="checkbox"
                  checked={acceptedTerms}
                  onChange={(e) => setAcceptedTerms(e.target.checked)}
                  className="size-4 accent-accent"
                  required
                />

                <label
                  htmlFor="acceptedTerms"
                  className="text-sm text-muted"
                >
                  أوافق على الشروط والأحكام وسياسة الخصوصية.
                </label>
              </div>
            </>
          )}

          {apiError && (
            <p className="text-center text-sm text-error">
              {apiError}
            </p>
          )}

          <Button
            type="submit"
            size="lg"
            shape="rounded"
            className="w-full"
            disabled={isSubmitting || (isRegister && !acceptedTerms)}
          >
            {isSubmitting
              ? "جارٍ المعالجة..."
              : isRegister
                ? "إنشاء حساب"
                : "تسجيل الدخول"}
          </Button>

          <p className="text-center text-sm text-muted">
            {isRegister ? "لديك حساب بالفعل؟" : "ليس لديك حساب؟"}

            <Link
              to={isRegister ? "/login" : "/register"}
              className="ms-1 font-semibold text-secondary"
            >
              {isRegister ? "تسجيل دخول" : "إنشاء حساب"}
            </Link>
          </p>

        </form>
      </div>
    </section>
  );
}
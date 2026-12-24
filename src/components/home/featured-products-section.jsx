import { useNavigate } from "react-router-dom";
import { useProducts } from "../../hooks/use-app";
import ProductsPreview from "../products/products-preview";
import { ArrowLeft } from "lucide-react";

function FeaturedProductsSection() {
  const navigate = useNavigate();

  const { data, isLoading, isError } = useProducts();

  const products = Array.isArray(data)
    ? data
    : data?.products ?? data?.items ?? data?.data ?? [];

  return (
    <section className="w-full bg-bg py-24">
      <div className="container mx-auto flex w-full flex-col gap-10">

        <div className="flex flex-col items-start gap-3">
          <div className="flex items-center gap-1">
            <span className="h-0.5 w-6 bg-accent" />
            <span className="h-1.5 w-1.5 rounded-full bg-secondary" />
            <span className="text-sm text-[#003549]">
              مكتبة القطع الجاهزة
            </span>
          </div>

          <div className="flex w-full flex-wrap items-center justify-between gap-4">
            <h2 className="max-w-2xl text-3xl font-semibold leading-[1.85] text-text">
              قطع مختارة لتلبية احتياجاتك.
            </h2>

            <button
  type="button"
  onClick={() => navigate("/products")}
  className="group flex items-center gap-3 text-primary"
>
  <span className="relative font-semibold text-text">
    تصفح كل المنتجات
    <span className="absolute -bottom-2 right-0 h-0.5 w-full bg-accent" />
  </span>

  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-primary transition-transform group-hover:-translate-x-1">
    <ArrowLeft size={13} className="text-white" />
  </span>
</button>
          </div>
        </div>

        {isLoading && (
          <p className="py-10 text-center text-muted">
            جاري تحميل المنتجات...
          </p>
        )}

        {isError && (
          <p className="py-10 text-center text-error">
            حدث خطأ أثناء تحميل المنتجات.
          </p>
        )}

        {!isLoading && !isError && (
          <ProductsPreview products={products} />
        )}

      </div>
    </section>
  );
}

export default FeaturedProductsSection;
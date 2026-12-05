import ProductsList from "../components/products/products-list";
import ProductsBanner from "../components/products/products-banner";

export default function ProductsPage() {
  return (
    <main>
      {/* عنوان الصفحة ووصفها */}
      <section className=" pt-10 pb-6  container mx-auto">
        <div className="">
          <h1 className="text-3xl font-bold text-primary mb-2">
            المنتجات
          </h1>

          <p className="text-muted text-sm">
            اكتشف مجموعة من قطع الغيار الجاهزة المصنعة بدقة عالية واختر القطعة المناسبة لاحتياجك.
          </p>
        </div>
      </section>

      <ProductsList />

      <ProductsBanner />
    </main>
  );
}
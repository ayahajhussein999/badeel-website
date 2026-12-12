import { useState } from "react";
import { Search } from "lucide-react";
import { useProducts } from "../../hooks/use-app";
import ProductCard from "./product-card";
import Button from "../common/button";
import { useNavigate } from "react-router-dom";
const categories = [
  "جميع التصنيفات",
  "قطع ميكانيكية",
  "تروس ومحاور",
  "حوامل وقواعد تثبيت",
  "أغطية وحافظات",
  "قطع كهربائية",
  "قطع متنوعة",
];

export default function ProductsList() {
  const [searchInput, setSearchInput] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
const navigate = useNavigate();
  const { data, isLoading, isError } = useProducts(
    searchQuery ? { q: searchQuery } : {}
  );

  const handleSearch = (e) => {
    e.preventDefault();
    setSearchQuery(searchInput.trim());
  };

  const products = Array.isArray(data)
  ? data
  : data?.products || data?.items || data?.data || [];

  return (
    <section className="w-full bg-bg py-10">
      <div className="container mx-auto">
      
        <div className="bg-surface border border-border rounded-2xl p-5 shadow-sm mb-8">
          <form
            onSubmit={handleSearch}
            className="flex items-center gap-3 mb-5"
          >
            <div className="relative flex-1">
              <Search
                size={18}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-muted"
              />

              <input
                type="text"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                placeholder="ابحث عن اسم القطعة..."
                className="w-full bg-input border border-border rounded-lg py-3 pr-10 pl-4 text-sm text-primary placeholder:text-muted focus:outline-none focus:border-secondary"
              />
            </div>

            <Button
              type="submit"
              size="md"
              shape="rounded"
            >
              ابحث
            </Button>
          </form>

          <div>
            <p className="text-sm font-medium text-muted mb-3">
              التصنيفات
            </p>

            <div className="flex flex-wrap items-center gap-2.5">
              {categories.map((category, index) => (
                <span
                  key={category}
                  className={`px-4 py-2 rounded-lg text-xs font-medium border ${
                    index === 0
                      ? "bg-primary text-inverse-text border-primary"
                      : "bg-surface text-muted border-border"
                  }`}
                >
                  {category}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-primary">
            جميع قطع الغيار
          </h2>

          <span className="text-xs text-muted">
            {products.length} قطعة
          </span>
        </div>

        {isLoading && (
          <p className="text-center text-muted py-10">
            جاري تحميل المنتجات...
          </p>
        )}

        {isError && (
          <p className="text-center text-error py-10">
            حدث خطأ أثناء تحميل المنتجات.
          </p>
        )}

        {!isLoading && !isError && (
          products.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {products.map((product) => {
  console.log("Image URL:", product.previewImage);

  return (
    <ProductCard
      key={product.id}
      title={product.partName}
      material={product.recommendedMaterial?.name}
      price={product.basePrice}
      image={`https://badeelproject-production.up.railway.app${product.previewImage}`}
      isAvailable={product.isAvailable}
      onDetails={() => navigate(`/products/${product.id}`)}
    />
  );
})}
            </div>
          ) : (
            <p className="text-center text-muted py-10">
              لا توجد منتجات حالياً.
            </p>
          )
        )}
      </div>
    </section>
  );
}
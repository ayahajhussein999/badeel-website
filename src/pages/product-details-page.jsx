import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { useProductById } from "../hooks/use-app";
import {
  ChevronLeft,
  ChevronRight,
  Package,
} from "lucide-react";

import Button from "../components/common/button";
import OrderConfirmationModal from "../components/orders/order-confirmation-modal";

export default function ProductDetailsPage() {
  const { id } = useParams();
  const { data, isLoading, isError } = useProductById(id);

  const product = data?.data ?? data?.product ?? data;

  const [selectedImage, setSelectedImage] = useState(0);
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  if (isLoading) {
    return (
      <p className="container py-16 text-center text-muted">
        جاري تحميل تفاصيل القطعة...
      </p>
    );
  }

  if (isError || !product?.id) {
    return (
      <p className="container py-16 text-center text-error">
        تعذر تحميل تفاصيل القطعة.
      </p>
    );
  }

  const imageUrl = product.previewImage
    ? product.previewImage.startsWith("http")
      ? product.previewImage
      : `https://badeelproject-production.up.railway.app${product.previewImage}`
    : "";

  const images = imageUrl ? [imageUrl] : [];
  const currentImage = images[selectedImage];

  const handleBuy = () => {
    setShowSuccessModal(true);
  };

  return (
    <>
      <main className="container mx-auto  px-6 pt-10 pb-24">

        <nav className="mb-8 flex items-center gap-2 text-lg text-muted">
          <Link
            to="/"
            className="hover:text-secondary transition-colors"
          >
            الرئيسية
          </Link>

          <ChevronLeft size={16} />

          <Link
            to="/products"
            className="hover:text-secondary transition-colors"
          >
            مكتبة القطع
          </Link>

          <ChevronLeft size={16} />

          <span className="font-semibold text-primary">
            تفاصيل القطعة
          </span>
        </nav>
<div className="bg-surface p-15">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-stretch ">

         
          <div className="space-y-4 flex flex-col">
            <div className="relative flex items-center justify-center bg-surface border border-border rounded-2xl p-5 aspect-square max-h-[520px]">
              {currentImage ? (
                <img
                  src={currentImage}
                  alt={product.partName}
                  className="w-full h-full object-contain rounded-xl"
                />
              ) : (
                <Package size={64} className="text-muted" />
              )}

              {images.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setSelectedImage((prev) =>
                        (prev - 1 + images.length) % images.length
                      )
                    }
                    className="absolute right-3 top-1/2 -translate-y-1/2 bg-surface border border-border rounded-full p-2 text-primary hover:bg-bg cursor-pointer"
                    aria-label="الصورة السابقة"
                  >
                    <ChevronRight size={20} />
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      setSelectedImage((prev) =>
                        (prev + 1) % images.length
                      )
                    }
                    className="absolute left-3 top-1/2 -translate-y-1/2 bg-surface border border-border rounded-full p-2 text-primary hover:bg-bg cursor-pointer"
                    aria-label="الصورة التالية"
                  >
                    <ChevronLeft size={20} />
                  </button>
                </>
              )}
            </div><div className="grid grid-cols-3 gap-3">
              {images.length > 0 ? (
                images.map((image, index) => (
                  <button
                    key={index}
                    type="button"
                    onClick={() => setSelectedImage(index)}
                    className={`h-28 rounded-xl border-2 p-2 bg-surface cursor-pointer ${
                      selectedImage === index
                        ? "border-secondary"
                        : "border-border"
                    }`}
                  >
                    <img
                      src={image}
                      alt={`${product.partName} ${index + 1}`}
                      className="w-full h-full object-contain"
                    />
                  </button>
                ))
              ) : (
                <div className="col-span-3 text-center text-muted py-6">
                  لا توجد صور إضافية
                </div>
              )}
            </div>
          </div>

        
          <div className="text-right space-y-6 flex flex-col justify-between h-full border border-border rounded-2xl p-6 lg:p-8">

            <div>
              <span className="text-sm text-secondary font-medium">
                تفاصيل قطعة الغيار
              </span>

              <h1 className="text-3xl font-bold text-primary mt-3">
                {product.partName || "اسم القطعة"}
              </h1>
            </div>

            <p className="text-2xl font-bold text-secondary">
              {product.basePrice != null
                ? `$${Number(product.basePrice).toFixed(2)}`
                : "السعر غير محدد"}
            </p>

            <div className="border-y border-border py-5 space-y-4">
              <p className="text-primary">
                <span className="text-muted">العلامة التجارية: </span>
                {product.brand || "غير محدد"}
              </p>

              <p className="text-primary">
                <span className="text-muted">الموديل: </span>
                {product.model || "غير محدد"}
              </p>

              <p className="text-primary">
                <span className="text-muted">المادة المقترحة: </span>
                {product.recommendedMaterial?.name || "غير محددة"}
              </p>

              <p className="text-primary">
                <span className="text-muted">لون المادة: </span>
                {product.recommendedMaterial?.color || "غير محدد"}
              </p>

              <p className={product.isAvailable ? "text-success" : "text-error"}>
                {product.isAvailable ? "متوفر" : "غير متوفر"}
              </p>
            </div>

            <Button
              size="lg"
              shape="rounded"
              disabled={!product.isAvailable}
              onClick={handleBuy}
            >
              شراء الآن
            </Button>
          </div>
</div>
        </div>
      </main>

      <OrderConfirmationModal
        isOpen={showSuccessModal}
        onClose={() => setShowSuccessModal(false)}
        isLibraryDemo={true}
        productName={product.partName}
        productPrice={product.basePrice}
      />
    </>
  );
}
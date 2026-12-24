import { useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import {
  useProductById,
  useProducts,
  useCreateLibraryOrder,
  useCheckoutOrder,
} from "../hooks/use-app";
import ProductsPreview from "../components/products/products-preview";
import {
  ChevronLeft,
  ChevronRight,
  Package,
  Minus,
  Plus,
} from "lucide-react";

import Button from "../components/common/button";
import OrderConfirmationModal from "../components/orders/order-confirmation-modal";
import OrderQuoteModal from "../components/orders/order-quoto-modal";
import CustomerCheckoutForm from "../components/orders/customer-checkout-form";
import OrderDetailsModal from "../components/orders/order-details-modal";
import { useAuth } from "../hooks/use-auth-context";
export default function ProductDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  
const { data, isLoading, isError } = useProductById(id);
const { data: productsData } = useProducts();

const products = Array.isArray(productsData)
  ? productsData
  : productsData?.products ?? productsData?.items ?? productsData?.data ?? [];
  const createLibraryOrder = useCreateLibraryOrder();
  const checkoutOrder = useCheckoutOrder();

  const product = data?.data ?? data?.product ?? data;

  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
const { isAuthenticated } = useAuth();
  const [quoteData, setQuoteData] = useState(null);
  const [createdOrder, setCreatedOrder] = useState(null);

  const [isQuoteModalOpen, setIsQuoteModalOpen] = useState(false);
  const [showCheckoutForm, setShowCheckoutForm] = useState(false);
  const [isCheckoutSubmitting, setIsCheckoutSubmitting] = useState(false);
  const [isConfirmationOpen, setIsConfirmationOpen] = useState(false);
  const [selectedOrderId, setSelectedOrderId] = useState(null);
  const [submitError, setSubmitError] = useState("");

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

  // إنشاء طلب القطعة الجاهزة
  const handleBuy = async () => {
  if (!isAuthenticated) {
    navigate("/login", {
      state: { from: `/products/${id}` },
    });
    return;
  }

  const materialId = product.recommendedMaterial?.id;

  if (!materialId || createLibraryOrder.isPending) {
    setSubmitError("لا توجد مادة محددة لهذه القطعة.");
    return;
  }


    setSubmitError("");

    try {
      const response = await createLibraryOrder.mutateAsync({
        libraryPartId: product.id,
        quantity,
        materialId,
        notes: "",
      });

      const order = response?.order ?? response?.data ?? response;

      setCreatedOrder(order);
      setQuoteData(order);
      setIsQuoteModalOpen(true);
    } catch (error) {
      setSubmitError(
        error?.response?.data?.message ||
          "تعذر إنشاء الطلب، حاولي مرة أخرى."
      );
    }
  };

  const handleAcceptQuote = () => {
    setIsQuoteModalOpen(false);
    setShowCheckoutForm(true);
    setSubmitError("");
  };

  const handleRejectQuote = () => {
    setIsQuoteModalOpen(false);
  };

  const handleCheckout = async (formData) => {
    if (!createdOrder?.id || isCheckoutSubmitting) return;

    setIsCheckoutSubmitting(true);
    setSubmitError("");

    try {
      const response = await checkoutOrder.mutateAsync({
        orderId: createdOrder.id,
        data: {
          deliveryAddress: formData.deliveryAddress.trim(),
          paymentMethod: "COD",
        },
      });

      const finalOrder = response?.order ?? response?.data ?? response;

      setCreatedOrder((previous) => ({
        ...previous,
        orderStatus:
          finalOrder?.orderStatus ??
          finalOrder?.status ??
          previous.orderStatus,
      }));setShowCheckoutForm(false);
      setIsConfirmationOpen(true);
    } catch (error) {
      setSubmitError(
        error?.response?.data?.message ||
          "تعذر إتمام الطلب، حاولي مرة أخرى."
      );
    } finally {
      setIsCheckoutSubmitting(false);
    }
  };

  const handleTrackOrder = () => {
    setIsConfirmationOpen(false);
    setSelectedOrderId(createdOrder?.id);
  };

  return (
    <>
      <main className="container mx-auto px-6 pt-10 pb-24">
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

        <div className="bg-surface p-6 lg:p-8 mb-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-stretch">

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
                        setSelectedImage(
                          (prev) =>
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
                        setSelectedImage(
                          (prev) => (prev + 1) % images.length
                        )
                      }
                      className="absolute left-3 top-1/2 -translate-y-1/2 bg-surface border border-border rounded-full p-2 text-primary hover:bg-bg cursor-pointer"
                      aria-label="الصورة التالية"
                    >
                      <ChevronLeft size={20} />
                    </button>
                  </>
                )}
              </div>

              <div className="grid grid-cols-3 gap-3">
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
                        className="w-full h-full object-contain"/>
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
                {product.basePrice != null ?
                  `$${Number(product.basePrice).toFixed(2)}`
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
                  <span className="text-muted">المادة: </span>
                  {product.recommendedMaterial?.name || "غير محددة"}
                </p>

                <p className="text-primary">
                  <span className="text-muted">لون المادة: </span>
                  {product.recommendedMaterial?.color || "غير محدد"}
                </p>

                <p
                  className={
                    product.isAvailable ? "text-success" : "text-error"
                  }
                >
                  {product.isAvailable ? "متوفر" : "غير متوفر"}
                </p>
              </div>

              <div className="space-y-3">
                <label className="block text-primary font-semibold">
                  الكمية
                </label>

                <div className="flex items-center gap-4">
                  <button
                    type="button"
                    onClick={() =>
                      setQuantity((prev) => Math.max(1, prev - 1))
                    }
                    disabled={quantity <= 1}
                    className="w-10 h-10 flex items-center justify-center rounded-lg border border-border text-primary hover:bg-bg disabled:opacity-40"
                    aria-label="تقليل الكمية"
                  >
                    <Minus size={18} />
                  </button>

                  <span className="text-lg font-bold text-primary min-w-6 text-center">
                    {quantity}
                  </span>

                  <button
                    type="button"
                    onClick={() => setQuantity((prev) => prev + 1)}
                    className="w-10 h-10 flex items-center justify-center rounded-lg border border-border text-primary hover:bg-bg"
                    aria-label="زيادة الكمية"
                  >
                    <Plus size={18} />
                  </button>
                </div>
              </div>

              {submitError && (
                <p className="text-error text-sm">{submitError}</p>
              )}

              <Button
                size="lg"
                shape="rounded"
                disabled={
                  !product.isAvailable ||
                  !product.recommendedMaterial?.id ||
                  createLibraryOrder.isPending}
                onClick={handleBuy}
              >
                {createLibraryOrder.isPending
                  ? "جاري إرسال الطلب..."
                  : "شراء الآن"}
              </Button>
            </div>
          </div>
        </div>

        {showCheckoutForm && (
          <div className="mt-8 border border-border rounded-2xl p-6 lg:p-8 bg-surface">
            <CustomerCheckoutForm
              onSubmit={handleCheckout}
              isSubmitting={isCheckoutSubmitting}
            />

            {submitError && (
              <p className="text-error text-sm mt-4">{submitError}</p>
            )}
          </div>
        )}
<div className="mt-16 mb-6 flex items-center gap-3">
  <span className="w-8 h-1 rounded-full bg-accent" />

  <h2 className="text-2xl font-bold text-primary">
    منتجات قد تهمك
  </h2>
</div>

<ProductsPreview
  products={products}
  excludeId={id}
/>
      </main>

      <OrderQuoteModal
        isOpen={isQuoteModalOpen}
        quote={quoteData}
        onAccept={handleAcceptQuote}
        onReject={handleRejectQuote}
      />

      <OrderConfirmationModal
        isOpen={isConfirmationOpen}
        onClose={() => setIsConfirmationOpen(false)}
        orderId={createdOrder?.id}
        orderDate={
          createdOrder?.createdAt
            ? new Date(createdOrder.createdAt).toLocaleDateString("ar")
            : "—"
        }
        orderType="قطعة جاهزة"
        orderStatus={createdOrder?.orderStatus || "قيد التجهيز"}
        onTrackOrder={handleTrackOrder}
        onGoHome={() => navigate("/")}
      />

      <OrderDetailsModal
        orderId={selectedOrderId}
        onClose={() => setSelectedOrderId(null)}
      />
      
    </>
  );
}
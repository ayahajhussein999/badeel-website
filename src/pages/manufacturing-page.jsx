import { useState } from "react";
import { useNavigate } from "react-router-dom";
import WebsiteService from "../api/website-service";

import {
  useMaterials,
  useCreateOrder,
  useUpdateOrderMaterial,
  useOrderQuote,
  useCheckoutOrder,
} from "../hooks/use-app";

import ManufacturingHeader from "../components/manufacturing/manufacturing-header";
import ManufacturingStepper from "../components/manufacturing/manufacturing-stepper";
import UploadPieceStep from "../components/manufacturing/upload-piece-step";
import MeasurementStep from "../components/manufacturing/measurement-step";
import ReviewOrderStep from "../components/manufacturing/review-order-step";

import OrderConfirmationModal from "../components/orders/order-confirmation-modal";
import OrderQuoteModal from "../components/orders/order-quoto-modal";
import CustomerCheckoutForm from "../components/orders/customer-checkout-form";

const initialDimensions = {
  length: "",
  width: "",
  height: "",
};

export default function ManufacturingPage() {
  const navigate = useNavigate();

  const createOrder = useCreateOrder();
  const updateMaterial = useUpdateOrderMaterial();
  const orderQuote = useOrderQuote();
  const checkoutOrder = useCheckoutOrder();

  const {
    data: materials = [],
    isLoading: isMaterialsLoading,
    isError: isMaterialsError,
  } = useMaterials();

  const [currentStep, setCurrentStep] = useState(1);

  const [isModalOpen, setIsModalOpen] = useState(false);

  const [isQuoteModalOpen, setIsQuoteModalOpen] = useState(false);
  const [quoteData, setQuoteData] = useState(null);

  const [showCheckoutForm, setShowCheckoutForm] = useState(false);
  const [isCheckoutSubmitting, setIsCheckoutSubmitting] = useState(false);

  const [createdOrder, setCreatedOrder] = useState(null);

  const [submitError, setSubmitError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [manufacturingData, setManufacturingData] = useState({
    images: [],
    details: "",
    device: "",
    brand: "",
    model: "",
    partName: "",
    notes: "",
    quantity: 1,
    dimensions: initialDimensions,
  });

  const handleNext = (data) => {
    setManufacturingData((previous) => ({
      ...previous,
      images: data.images ?? previous.images,
      details: data.details ?? previous.details,
      notes: data.details ?? previous.notes,
    }));

    setCurrentStep(2);
  };

  const handleNextToReview = (data) => {
    const dimensions = data.dimensions ?? {};

    setManufacturingData((previous) => ({
      ...previous,
      images: data.images ?? previous.images,
      dimensions: {
        length: Number(
          dimensions.lengthCm ??
            dimensions.length ??
            dimensions.lengthMm ??
            ""
        ),
        width: Number(
          dimensions.widthCm ??
            dimensions.width ??
            dimensions.widthMm ??
            ""
        ),
        height: Number(
          dimensions.heightCm ??
            dimensions.height ??
            dimensions.heightMm ??
            ""
        ),
      },
    }));

    setCurrentStep(3);
  };

  const handleBackToPreviousPage = () => {
    window.history.back();
  };

  const handleBackToUpload = () => {
    setCurrentStep(1);
  };

  const handleBackToMeasurement = () => {
    setCurrentStep(2);
  };

  const handleOrderSuccess = async (data) => {
    if (isSubmitting) return;

    setSubmitError("");
    setIsSubmitting(true);

    try {
      const partData = data.partData ?? data;

      const dimensions =
        data.dimensions ?? manufacturingData.dimensions ?? data;const payload = {
        device: String(data.device ?? partData.device ?? "").trim(),
        brand: String(data.brand ?? partData.brand ?? "").trim(),
        model: String(data.model ?? partData.model ?? "").trim(),
        partName: String(data.partName ?? partData.partName ?? "").trim(),

        notes: data.notes ?? manufacturingData.details ?? "",

        quantity: Number(
          data.quantity ?? manufacturingData.quantity ?? 1
        ),

        lengthMm: Number(
          dimensions.lengthMm ??
            dimensions.lengthCm ??
            dimensions.length
        ),

        widthMm: Number(
          dimensions.widthMm ??
            dimensions.widthCm ??
            dimensions.width
        ),

        heightMm: Number(
          dimensions.heightMm ??
            dimensions.heightCm ??
            dimensions.height
        ),
      };

      if (!data.materialId) {
        throw new Error("يرجى اختيار مادة التصنيع");
      }

      console.log("CREATE ORDER PAYLOAD:", payload);

      const createResponse = await createOrder.mutateAsync(payload);

      const order = createResponse?.order ?? createResponse;

      const orderId =
        order?.id ?? order?.orderId ?? order?.order_id;

      if (!orderId) {
        throw new Error("لم يرجع الباك رقم الطلب");
      }

      await WebsiteService.uploadOrderImages(
        orderId,
        manufacturingData.images
      );

      await updateMaterial.mutateAsync({
        orderId,
        materialId: Number(data.materialId),
      });

      const quoteResponse = await orderQuote.mutateAsync(orderId);

      console.log("ORDER QUOTE:", quoteResponse);

      setCreatedOrder({
        id: orderId,
        date: order?.createdAt
          ? new Date(order.createdAt).toLocaleDateString("ar")
          : new Date().toLocaleDateString("ar"),
        status: order?.status || "DRAFT",
      });

      setQuoteData(quoteResponse);
      setIsQuoteModalOpen(true);

    } catch (error) {
      console.error("Manufacturing order error:", error);

      setSubmitError(
        error?.response?.data?.message ||
          error?.message ||
          "تعذر إكمال الطلب. يرجى المحاولة مرة أخرى."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleAcceptQuote = () => {
    setIsQuoteModalOpen(false);
    setShowCheckoutForm(true);
    setSubmitError("");
  };

  const handleRejectQuote = () => {
    navigate("/");
  };

 const handleCheckout = async (formData) => {
  if (!createdOrder?.id || isCheckoutSubmitting) return;

  setSubmitError("");
  setIsCheckoutSubmitting(true);

  try {
    const checkoutResponse = await checkoutOrder.mutateAsync({
      orderId: createdOrder.id,
      data: {
        deliveryAddress: formData.deliveryAddress.trim(),
        paymentMethod: "COD",
      },
    });

    console.log("CHECKOUT RESPONSE:", checkoutResponse);

    const finalOrder =
      checkoutResponse?.order ?? checkoutResponse;

    setCreatedOrder((previous) => ({
      ...previous,
      status:
        finalOrder?.orderStatus ??
        finalOrder?.status ??
        previous.status,
    }));

    setShowCheckoutForm(false);
    setIsModalOpen(true);

  } catch (error) {
    console.error("Checkout error:", error);

    setSubmitError(
      error?.response?.data?.message ||
        error?.message ||
        "تعذر تأكيد الطلب. يرجى المحاولة مرة أخرى."
    );
  } finally {
    setIsCheckoutSubmitting(false);
  }
};
  return (
    <main className="min-h-screen bg-bg py-12 md:py-20">
      <div className="container mx-auto flex flex-col gap-10 md:gap-[72px]"><ManufacturingHeader
          title={
            currentStep === 1
              ? "لنبدأ بتصنيع "
              : currentStep === 2
                ? "لنحدد قياسات "
                : "راجع التفاصيل "
          }
          highlite={
            currentStep === 1
              ? "قطعتك البديلة"
              : currentStep === 2
                ? "قطعتك"
                : "قبل إرسال الطلب"
          }
          description={
            currentStep === 1
              ? "ارفع صورة واضحة للقطعة التي تريد استبدالها، لنتمكن من فهم شكلها وتفاصيلها ومساعدتك في تجهيز طلب التصنيع."
              : currentStep === 2
                ? "أدخل قياسات القطعة بالسنتيمتر قبل متابعة طلب التصنيع."
                : "تأكد من صحة المواصفات والبيانات قبل إرسال طلب التصنيع."
          }
          image={
            currentStep === 1
              ? "/images/manufacturing-upload.png"
              : "/images/manufacturing-measurement.png"
          }
          imageAlt="صورة توضيحية لعملية التصنيع"
        />

        <ManufacturingStepper currentStep={currentStep} />

        {currentStep === 1 && (
          <UploadPieceStep
            initialImages={manufacturingData.images}
            initialDetails={manufacturingData.details}
            onNext={handleNext}
            onBack={handleBackToPreviousPage}
          />
        )}

        {currentStep === 2 && (
          <MeasurementStep
            images={manufacturingData.images}
            initialDimensions={manufacturingData.dimensions}
            onNext={handleNextToReview}
            onBack={handleBackToUpload}
          />
        )}

        {currentStep === 3 && (
          <>
            {submitError && (
              <div
                role="alert"
                className="rounded-xl border border-error/30 bg-error/10 p-4 text-sm text-error"
              >
                {submitError}
              </div>
            )}

            <ReviewOrderStep
              images={manufacturingData.images}
              dimensions={manufacturingData.dimensions}
              initialData={manufacturingData}
              materials={materials}
              isMaterialsLoading={isMaterialsLoading}
              isMaterialsError={isMaterialsError}
              onBack={handleBackToMeasurement}
              onSubmit={handleOrderSuccess}
              isSubmitting={isSubmitting}
            />

            {showCheckoutForm && (
              <CustomerCheckoutForm
                onSubmit={handleCheckout}
                isSubmitting={isCheckoutSubmitting}
              />
            )}
          </>
        )}
      </div>

      <OrderQuoteModal
        isOpen={isQuoteModalOpen}
        quote={quoteData}
        onAccept={handleAcceptQuote}
        onReject={handleRejectQuote}
      />

      <OrderConfirmationModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onGoHome={() => navigate("/")}
        onTrackOrder={() => navigate("/my-orders")}
        orderId={createdOrder?.id}
        orderDate={createdOrder?.date}
        orderType="تصنيع حسب الطلب"
        orderStatus={createdOrder?.status}
      />
    </main>
  );
}
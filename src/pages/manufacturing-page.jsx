import { useState } from "react";
import { useNavigate } from "react-router-dom";

import ManufacturingHeader from "../components/manufacturing/manufacturing-header";
import ManufacturingStepper from "../components/manufacturing/manufacturing-stepper";
import UploadPieceStep from "../components/manufacturing/upload-piece-step";
import MeasurementStep from "../components/manufacturing/measurement-step";
import ReviewOrderStep from "../components/manufacturing/review-order-step";
import OrderConfirmationModal from "../components/orders/order-confirmation-modal";
import { useCreateOrder } from "../hooks/use-app";

export default function ManufacturingPage() {
  const navigate = useNavigate();
  const createOrder = useCreateOrder();

  const [currentStep, setCurrentStep] = useState(1);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [createdOrder, setCreatedOrder] = useState(null);
  const [submitError, setSubmitError] = useState("");

  const [manufacturingData, setManufacturingData] = useState({
    images: [],
    details: "",
    device: "",
    brand: "",
    model: "",
    partName: "",
    notes: "",
    quantity: 1,
    dimensions: {
      length: "",
      width: "",
      height: "",
    },
  });

  const handleNext = (data) => {
    setManufacturingData((previous) => ({
      ...previous,
      ...data,
    }));

    setCurrentStep(2);
  };

  const handleNextToReview = (data) => {
    setManufacturingData((previous) => ({
      ...previous,
      ...data,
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

  // Create order through the backend
  const handleOrderSuccess = async (data) => {
    setSubmitError("");

    const payload = {
      device: data.device.trim(),
      brand: data.brand.trim(),
      model: data.model.trim(),
      partName: data.partName.trim(),
      notes: data.notes,
      quantity: data.quantity || 1,
      lengthMm: data.dimensions.lengthMm,
      widthMm: data.dimensions.widthMm,
      heightMm: data.dimensions.heightMm,
    };

    try {
      const response = await createOrder.mutateAsync(payload);

      const order = response?.order ?? response;

      setCreatedOrder({
        id: order?.id ?? order?.orderId ?? order?.order_id,
        date: order?.createdAt
          ? new Date(order.createdAt).toLocaleDateString("ar")
          : new Date().toLocaleDateString("ar"),
        status: order?.status ?? "قيد المراجعة",
      });

      setIsModalOpen(true);
    } catch (error) {
      console.error("Create order error:", error);

      setSubmitError(
        "تعذر إرسال طلب التصنيع حالياً. يرجى المحاولة مرة أخرى."
      );
    }
  };

  return (
    <main className="min-h-screen bg-bg py-12 md:py-20">
      <div className="container mx-auto flex flex-col gap-10 md:gap-[72px]">
        <ManufacturingHeader
          title={
            currentStep === 1
              ? "لنبدأ بتصنيع "
              : currentStep === 2
                ? "لنحدد قياسات "
                :  "راجع التفاصيل    "
          }
           highlite={
            currentStep === 1
              ? "قطعتك البديلة"
              : currentStep === 2
                ? " قطعتك"
                : " قبل إرسال الطلب"
          }
          description={
            currentStep === 1
              ? "ارفع صورة واضحة للقطعة التي تريد استبدالها، لنتمكن من فهم شكلها وتفاصيلها ومساعدتك في تجهيز طلب التصنيع."
              : currentStep === 2
                ? "اتبع الخطوات لتحديد أبعاد القطعة ومراجعتها قبل إرسال طلب التصنيع."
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
            onNext={handleNext}
            onBack={handleBackToPreviousPage}
          />
        )}{currentStep === 2 && (
          <MeasurementStep
            images={manufacturingData.images}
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
              onBack={handleBackToMeasurement}
              onSubmit={handleOrderSuccess}
            />
          </>
        )}
      </div>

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
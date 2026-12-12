import { useState } from "react";
import {
  Pencil,
  Ruler,
  Package,
  Check,
} from "lucide-react";

export default function ReviewOrderStep({
  images = [],
  dimensions = { length: "", width: "", height: "" },
  initialData = {},
  materials = [],
  onBack,
  onSubmit,
  isMaterialsLoading = false,
  isMaterialsError = false,
}) {
  const [selectedImage, setSelectedImage] = useState(0);

  const [partData, setPartData] = useState({
    device: initialData.device || "",
    brand: initialData.brand || "",
    model: initialData.model || "",
    partName: initialData.partName || "",
  });

  const [selectedMaterialId, setSelectedMaterialId] = useState(
    initialData.materialId ||
      initialData.specifications?.materialId ||
      ""
  );

  const [specifications, setSpecifications] = useState({
    color: initialData.specifications?.color || "#1E293B",
    finish: initialData.specifications?.finish || "مطفي",
  });

  const [notes, setNotes] = useState(
    initialData.notes || initialData.details || ""
  );

  const colors = [
    { value: "#1E293B", label: "أسود" },
    { value: "#64748B", label: "رمادي" },
    { value: "#F8FAFC", label: "أبيض" },
    { value: "#D63A4F", label: "أحمر" },
    { value: "#0087B5", label: "أزرق" },
  ];

  const finishes = ["مطفي", "لامع"];

  const getImageSrc = (image) => {
    if (typeof image === "string") return image;
    return image?.url || image?.preview || "";
  };

  const handlePartChange = (field, value) => {
    setPartData((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  const selectedMaterial = materials.find(
    (material) =>
      String(material.id) === String(selectedMaterialId)
  );

  const currentImage = images[selectedImage];

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!selectedMaterial) return;

    const payload = {
      ...partData,
      notes,
      quantity: initialData.quantity || 1,

      lengthMm: Number(
        dimensions.lengthMm ?? dimensions.length
      ),

      widthMm: Number(
        dimensions.widthMm ?? dimensions.width
      ),

      heightMm: Number(
        dimensions.heightMm ?? dimensions.height
      ),

      materialId: selectedMaterial.id,
    };

    onSubmit?.(payload);
  };

  return (
    <form onSubmit={handleSubmit} className="w-full space-y-6">
      <div className="grid w-full grid-cols-1 items-stretch gap-5 lg:grid-cols-[minmax(0,1.8fr)_minmax(280px,1fr)]">
        <div className="min-w-0 space-y-5">
         
          <section className="rounded-2xl border border-border bg-surface p-5 md:p-7">
            <div className="mb-6 flex items-center justify-between">
              <h3 className="flex items-center gap-2 text-lg font-semibold text-text">
                <Pencil size={18} className="text-secondary" />
                مواصفات التصنيع
              </h3>
            </div>

            <div className="mb-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {[
                {
                  key: "device",
                  label: "الجهاز",
                  placeholder: "أدخل اسم الجهاز",
                },
                {
                  key: "brand",
                  label: "الماركة",
                  placeholder: "أدخل الماركة",
                },
                {
                  key: "model",
                  label: "الموديل",
                  placeholder: "أدخل موديل الجهاز",
                },
                {
                  key: "partName",
                  label: "اسم القطعة",
                  placeholder: "أدخل اسم القطعة",
                },
              ].map((field) => (
                <div key={field.key}>
                  <label className="mb-2 block text-sm font-semibold text-text">
                    {field.label}
                  </label><input
                    type="text"
                    required
                    maxLength={100}
                    value={partData[field.key]}
                    onChange={(event) =>
                      handlePartChange(
                        field.key,
                        event.target.value
                      )
                    }
                    placeholder={field.placeholder}
                    className="h-11 w-full rounded-lg border border-border bg-input px-3 text-sm text-text outline-none focus:border-secondary"
                  />
                </div>
              ))}
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              {isMaterialsLoading && (
                <p className="text-sm text-muted">
                  جارٍ تحميل المواد...
                </p>
              )}

              {isMaterialsError && (
                <p className="text-sm text-error">
                  تعذر تحميل المواد. حاولي تحديث الصفحة.
                </p>
              )}

              <div className="rounded-xl bg-input p-4">
                <label className="mb-3 block text-sm font-semibold text-text">
                  المادة
                </label>

                <select
                  required
                  value={selectedMaterialId}
                  onChange={(event) =>
                    setSelectedMaterialId(event.target.value)
                  }
                  disabled={
                    isMaterialsLoading ||
                    isMaterialsError ||
                    materials.length === 0
                  }
                  className="h-11 w-full rounded-lg border border-border bg-surface px-3 text-sm text-text outline-none focus:border-secondary"
                >
                  <option value="">اختاري المادة</option>

                  {materials.map((material) => (
                    <option
                      key={material.id}
                      value={material.id}
                    >
                      {material.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="rounded-xl bg-input p-4">
                <label className="mb-4 block text-sm font-semibold text-text">
                  اللون
                </label>

                <div className="flex flex-wrap items-center gap-3">
                  {colors.map((color) => (
                    <button
                      key={color.value}
                      type="button"
                      title={color.label}
                      aria-label={color.label}
                      onClick={() =>
                        setSpecifications((previous) => ({
                          ...previous,
                          color: color.value,
                        }))
                      }
                      className="flex size-8 items-center justify-center rounded-full border border-border"
                      style={{ backgroundColor: color.value }}
                    >
                      {specifications.color === color.value && (
                        <Check
                          size={15}
                          className={
                            color.value === "#F8FAFC"
                              ? "text-primary"
                              : "text-white"
                          }
                        />
                      )}
                    </button>
                  ))}
                </div>
              </div>

              <div className="rounded-xl bg-input p-4">
                <label className="mb-3 block text-sm font-semibold text-text">
                  التشطيب
                </label><div className="flex flex-col gap-2">
                  {finishes.map((finish) => (
                    <button
                      key={finish}
                      type="button"
                      onClick={() =>
                        setSpecifications((previous) => ({
                          ...previous,
                          finish,
                        }))
                      }
                      className={`flex h-10 items-center justify-between rounded-lg border px-3 text-sm transition-colors ${
                        specifications.finish === finish
                          ? "border-secondary bg-surface text-secondary"
                          : "border-border bg-surface text-text"
                      }`}
                    >
                      {finish}

                      {specifications.finish === finish && (
                        <span className="flex size-4 items-center justify-center rounded-full bg-secondary text-white">
                          <Check size={11} />
                        </span>
                      )}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </section>

          <section className="rounded-2xl border border-border bg-surface p-5 md:p-7">
            <label
              htmlFor="manufacturing-notes"
              className="mb-4 flex items-center gap-2 text-base font-semibold text-text"
            >
              <Pencil size={17} className="text-secondary" />
              ملاحظات إضافية
            </label>

            <textarea
              id="manufacturing-notes"
              value={notes}
              onChange={(event) => setNotes(event.target.value)}
              placeholder="اكتب أي تفاصيل أو ملاحظات إضافية ترغب بإضافتها..."
              rows={3}
              className="w-full resize-none rounded-xl border border-border bg-input p-4 text-sm text-text outline-none placeholder:text-muted focus:border-secondary"
            />
          </section>
        </div>

        <section className="flex min-w-0 flex-col rounded-2xl border border-border bg-surface p-5 md:p-7">
          <h3 className="mb-5 flex items-center gap-2 font-semibold text-text">
            <Package size={18} className="text-secondary" />
            معاينة القطعة
          </h3>

          <div className="flex min-h-[230px] flex-1 items-center justify-center overflow-hidden rounded-xl bg-input">
            {currentImage && getImageSrc(currentImage) ? (
              <img
                src={getImageSrc(currentImage)}
                alt="معاينة القطعة"
                className="h-full max-h-[290px] w-full object-contain"
              />
            ) : (
              <div className="flex flex-col items-center gap-3 text-muted">
                <Package size={42} strokeWidth={1.3} />
                <span className="text-sm">
                  لا توجد صورة للمعاينة
                </span>
              </div>
            )}
          </div>

          {images.length > 0 && (
            <div className="mt-4 flex flex-wrap items-center gap-2">
              {images.map((image, index) => (
                <button
                  key={index}
                  type="button"
                  onClick={() => setSelectedImage(index)}
                  className={`size-[68px] overflow-hidden rounded-lg border-2 bg-input ${
                    selectedImage === index
                      ? "border-secondary"
                      : "border-transparent"
                  }`}
                >
                  {getImageSrc(image) && (
                    <img
                      src={getImageSrc(image)}
                   alt={`  صورة القطعة ${index + 1}`}
                      className="h-full w-full object-cover"
                    />
                  )}
                </button>
              ))}
            </div>
          )}
         
          <div className="mt-6 border-t border-border pt-5">
            <h4 className="mb-4 flex items-center gap-2 font-semibold text-text">
              <Ruler size={17} className="text-secondary" />
              القياسات
            </h4>

            <div className="space-y-4">
              {[
                { key: "length", label: "الطول" },
                { key: "width", label: "العرض" },
                { key: "height", label: "الارتفاع" },
              ].map((dimension) => (
                <div
                  key={dimension.key}
                  className="flex items-center justify-between gap-3 text-sm"
                >
                  <span className="text-muted">
                    {dimension.label}
                  </span>

                  <span className="font-semibold text-text">
                    {dimensions?.[`${dimension.key}Mm`] ??
                      dimensions?.[dimension.key] ??
                      "—"}{" "}
                    مم
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>

      <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
        <button
          type="button"
          onClick={onBack}
          className="h-11 rounded-lg border border-border bg-surface px-6 text-sm font-semibold text-text transition-colors hover:bg-input"
        >
          العودة
        </button>

        <button
          type="submit"
          disabled={!selectedMaterial}
          className="h-11 rounded-lg bg-primary px-6 text-sm font-semibold text-inverse-text transition-colors hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
        >
          إرسال طلب التصنيع
        </button>
      </div>
    </form>
  );
}
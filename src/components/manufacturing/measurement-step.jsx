import { useRef, useState } from "react";
import {
  Camera,
  Pencil,
  Plus,
  Ruler,
  Lightbulb,
  ArrowRight,
} from "lucide-react";
import measureImage from "../../assets/images/photo.png";

export default function MeasurementStep({
  images = [],
  initialDimensions = {
    length: 84.5,
    width: 84.5,
    height: 84.5,
  },
  
  measurementDiagram = "/images/measurement-diagram.png",
  onNext,
  onBack,
}) {
  const referenceInputRef = useRef(null);
  const pieceInputRef = useRef(null);

  const [pieceImages, setPieceImages] = useState(images);
  const [dimensions, setDimensions] = useState(initialDimensions);
  const [isEditing, setIsEditing] = useState(false);
  const [referenceFile, setReferenceFile] = useState(null);

  const getImageSrc = (image) => {
    if (typeof image === "string") return image;
    return image?.url || image?.preview || "";
  };

  const handleDimensionChange = (field, value) => {
    setDimensions((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  const handleReferenceUpload = (event) => {
    const file = event.target.files?.[0];

    if (file) {
      if (referenceFile?.preview) {
        URL.revokeObjectURL(referenceFile.preview);
      }

      setReferenceFile({
        file,
        preview: URL.createObjectURL(file),
      });
    }

    event.target.value = "";
  };

  const handlePieceUpload = (event) => {
    const files = Array.from(event.target.files || []);

    const validFiles = files.filter(
      (file) =>
        file.type === "image/png" ||
        file.type === "image/jpeg"
    );

    if (validFiles.length) {
      const newImages = validFiles.map((file) => ({
        file,
        preview: URL.createObjectURL(file),
        url: URL.createObjectURL(file),
        id: `${file.name}-${file.lastModified}-${Math.random()}`,
      }));

      setPieceImages((previous) => [...previous, ...newImages]);
    }

    event.target.value = "";
  };

  const handleNext = () => {
    const hasInvalidDimension = Object.values(dimensions).some(
      (value) => value === "" || !Number.isFinite(Number(value)) || Number(value) <= 0
    );

    if (hasInvalidDimension) return;

    onNext?.({
      images: pieceImages,
      dimensions: {
        length: Number(dimensions.length),
        width: Number(dimensions.width),
        height: Number(dimensions.height),
      },
      referenceImage: referenceFile?.file ?? null,
    });
  };

  const dimensionFields = [
    { key: "length", label: "الطول" },
    { key: "width", label: "العرض" },
    { key: "height", label: "الارتفاع" },
  ];

  return (
    <section className="flex w-full flex-col gap-[72px]">
      {/* مرجع القياس */}
      <div className="flex w-full flex-col gap-6 rounded-lg border border-border bg-surface px-6 py-6 shadow-sm md:flex-row md:items-center md:px-12">
        <img
          src={measureImage}
          alt="مثال على وضع مرجع قياس بجانب القطعة"
          className="h-[220px] w-full rounded-[18px] object-cover md:h-[290px] md:w-[350px]"
        />

        <div className="flex w-full flex-col gap-6">
          <div className="flex flex-col gap-2">
            <h2 className="text-2xl font-semibold text-secondary md:text-4xl">
              أضف مرجعاً للقياس
            </h2>

            <p className="text-sm leading-7 text-muted md:text-lg">
              ضع مسطرة أو بطاقة قياس معروفة الأبعاد بجانب القطعة، بحيث
              تظهر بوضوح في الصورة.
            </p>
          </div>

          <div className="flex flex-col gap-3 rounded-2xl bg-secondary/10 px-6 py-4">
            <div className="flex items-center gap-2 text-secondary">
              <Lightbulb size={20} />
              <span className="text-lg font-medium">نصيحة مهمة</span>
            </div>

            <p className="text-sm font-medium text-text">
              تأكد من أن المسطرة في نفس مستوى القطعة.
            </p>
          </div><input
            ref={referenceInputRef}
            type="file"
            accept="image/png,image/jpeg"
            className="hidden"
            onChange={handleReferenceUpload}
          />

          <button
            type="button"
            onClick={() => referenceInputRef.current?.click()}
            className="flex h-12 w-fit items-center gap-2 rounded-lg bg-secondary px-[18px] text-base text-white transition hover:opacity-90"
          >
            <Camera size={20} />
            <span>
              {referenceFile
                ? "تم اختيار صورة مرجع القياس"
                : "إضافة صورة مع مرجع القياس"}
            </span>
          </button>
        </div>
      </div>

      {/* القسم السفلي */}
      <div className="grid w-full grid-cols-1 items-stretch gap-5 lg:grid-cols-[minmax(0,1fr)_415px]">
        {/* القياسات المقترحة */}
        <div className="flex w-full flex-col gap-6 rounded-3xl border border-border bg-surface px-6 py-4 shadow-sm">
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-2">
              <Ruler size={22} />
              <h3 className="text-xl font-semibold text-secondary md:text-2xl">
                القياسات المقترحة لقطعتك
              </h3>
            </div>

            <p className="text-sm font-medium text-muted">
              يمكنك تعديل القياسات قبل المتابعة
            </p>

            <div className="flex w-full justify-center">
              <img
                src={measurementDiagram}
                alt="رسم توضيحي للطول والعرض والارتفاع"
                className="h-auto max-h-[200px] w-full max-w-[279px] object-contain"
              />
            </div>
          </div>

          <div className="grid w-full grid-cols-1 gap-3 sm:grid-cols-3">
            {dimensionFields.map((field) => (
              <div
                key={field.key}
                className="flex min-w-0 flex-col gap-2 rounded-lg bg-input p-4"
              >
                <label
                  htmlFor={`dimension-${field.key}`}
                  className="text-lg font-semibold text-text"
                >
                  {field.label}
                </label>

                <div className="flex h-20 w-full items-center justify-between rounded-lg bg-surface px-4">
                  <span className="text-sm text-muted">مم</span>

                  <input
                    id={`dimension-${field.key}`}
                    type="number"
                    min="0"
                    step="0.1"
                    disabled={!isEditing}
                    value={dimensions[field.key]}
                    onChange={(event) =>
                      handleDimensionChange(field.key, event.target.value)
                    }
                    className="w-full min-w-0 bg-transparent text-left text-lg font-medium text-text outline-none disabled:opacity-100"
                  />
                </div>
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setIsEditing((previous) => !previous)}
            className="flex w-fit items-center gap-2 text-lg font-medium text-secondary"
          >
            <Pencil size={18} />
            {isEditing ? "حفظ التعديلات" : "تعديل القياسات"}
          </button>
        </div>

        {/* معاينة القطعة */}
        <div className="flex h-full flex-col rounded-3xl border border-border bg-surface px-6 py-4 shadow-sm">
          <h3 className="mb-6 text-2xl font-semibold text-secondary">
            معاينة القطعة
          </h3>

          <div className="flex h-[291px] w-full items-center justify-center overflow-hidden rounded-lg bg-input">
            {pieceImages.length > 0 ? (
              <img
                src={getImageSrc(pieceImages[0])}alt="معاينة القطعة"
                className="h-full w-full object-contain"
              />
            ) : (
              <span className="text-sm text-muted">
                لا توجد صورة للمعاينة
              </span>
            )}
          </div>

          <div className="mt-4 flex w-full items-center justify-between gap-2">
            {pieceImages.slice(0, 3).map((image, index) => (
              <div
                key={image.id || index}
                className={`h-[66px] min-w-0 flex-1 overflow-hidden rounded-lg ${
                  index === 0 ? "border border-primary" : ""
                }`}
              >
                <img
                  src={getImageSrc(image)}
                  alt={`صورة القطعة ${index + 1}`}
                  className="h-full w-full object-cover"
                />
              </div>
            ))}

            <input
              ref={pieceInputRef}
              type="file"
              accept="image/png,image/jpeg"
              multiple
              className="hidden"
              onChange={handlePieceUpload}
            />

            <button
              type="button"
              onClick={() => pieceInputRef.current?.click()}
              className="flex h-[66px] min-w-0 flex-1 flex-col items-center justify-center gap-1 rounded-lg bg-input text-text"
            >
              <Plus size={18} />
              <span className="text-[10px]">إضافة صورة</span>
            </button>
          </div>
        </div>
      </div>

      {/* أزرار التنقل */}
      <div className="flex w-full items-center justify-end gap-4">
        <button
          type="button"
          onClick={onBack}
          className="flex items-center gap-2 rounded-lg border border-border px-6 py-3 text-text"
        >
          <ArrowRight size={18} />
          العودة
        </button>

        <button
          type="button"
          onClick={handleNext}
          className="rounded-lg bg-primary px-6 py-3 text-white transition hover:opacity-90"
        >
          متابعة إلى إتمام الطلب
        </button>
      </div>
    </section>
  );
}
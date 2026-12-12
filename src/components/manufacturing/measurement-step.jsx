import { useRef, useState } from "react";
import {
  
  Plus,
  Ruler,
  Lightbulb,
  ArrowRight,
} from "lucide-react";
import measureImage from "../../assets/images/photo.png";

export default function MeasurementStep({
  images = [],
  initialDimensions = {},
  measurementDiagram = "/images/measurement-diagram.png",
  onNext,
  onBack,
}) {
  const pieceInputRef = useRef(null);

  const [pieceImages, setPieceImages] = useState(images);

  const [dimensions, setDimensions] = useState({
    length: initialDimensions.lengthCm ?? initialDimensions.length ?? "",
    width: initialDimensions.widthCm ?? initialDimensions.width ?? "",
    height: initialDimensions.heightCm ?? initialDimensions.height ?? "",
  });

  const [error, setError] = useState("");
  const [dimensionsAdded, setDimensionsAdded] = useState(false);

  const getImageSrc = (image) => {
    if (typeof image === "string") return image;
    return image?.preview || image?.url || "";
  };

  const handleDimensionChange = (field, value) => {
    setDimensions((previous) => ({
      ...previous,
      [field]: value,
    }));

    setDimensionsAdded(false);
    setError("");
  };

  const handlePieceUpload = (event) => {
    const files = Array.from(event.target.files || []);

    const validFiles = files.filter(
      (file) =>
        file.type === "image/png" ||
        file.type === "image/jpeg"
    );

    const newImages = validFiles.map((file, index) => {
      const preview = URL.createObjectURL(file);

      return {
        file,
        preview,
        url: preview,
        id: `${file.name}-${file.lastModified}-${Date.now()}-${index}` ,
      };
    });

    setPieceImages((previous) => [...previous, ...newImages]);

    if (validFiles.length !== files.length) {
      setError("بعض الملفات غير مدعومة. استخدم صور JPG أو PNG.");
    }

    event.target.value = "";
  };

  const getDimensionsPayload = () => ({
    lengthMm: Number(dimensions.length),
    widthMm: Number(dimensions.width),
    heightMm: Number(dimensions.height),
  });

  const validateDimensions = () => {
    return Object.values(dimensions).every(
      (value) =>
        value !== "" &&
        Number.isFinite(Number(value)) &&
        Number(value) > 0
    );
  };

  const handleAddDimensions = () => {
    if (!validateDimensions()) {
      setError("يرجى إدخال الطول والعرض والارتفاع بشكل صحيح.");
      return;
    }

    setError("");
    setDimensionsAdded(true);
  };

  const handleNext = () => {
    if (!validateDimensions()) {
      setError("يرجى إدخال جميع القياسات قبل المتابعة.");
      return;
    }

    setError("");

    onNext?.({
      images: pieceImages,
      dimensions: getDimensionsPayload(),
    });
  };

  const dimensionFields = [
    { key: "length", label: "الطول" },
    { key: "width", label: "العرض" },
    { key: "height", label: "الارتفاع" },
  ];

  return (
    <section className="flex w-full flex-col gap-[72px]">
      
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
              ضع مسطرة أو بطاقة قياس معروفة الأبعاد بجانب القطعة،
              بحيث تظهر بوضوح في الصورة.
            </p>
          </div>

          <div className="flex flex-col gap-3 rounded-2xl bg-secondary/10 px-6 py-4"><div className="flex items-center gap-2 text-secondary">
              <Lightbulb size={20} />
              <span className="text-lg font-medium">
                نصيحة مهمة
              </span>
            </div>

            <p className="text-sm font-medium text-text">
              تأكد من أن المسطرة في نفس مستوى القطعة.
            </p>
          </div>
        </div>
      </div>

      <div className="grid w-full grid-cols-1 items-stretch gap-5 lg:grid-cols-[minmax(0,1fr)_415px]">
      
        <div className="flex w-full flex-col gap-6 rounded-3xl border border-border bg-surface px-6 py-4 shadow-sm">
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-2">
              <Ruler size={22} />

              <h3 className="text-xl font-semibold text-secondary md:text-2xl">
                أضف قياسات قطعتك
              </h3>
            </div>

            <p className="text-sm font-medium text-muted">
              أدخل طول وعرض وارتفاع القطعة بالسنتيمتر.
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
                  <span className="text-sm text-muted">سم</span>

                  <input
                    id={`dimension-${field.key}`}
                    type="number"
                    min="0.1"
                    step="0.1"
                    value={dimensions[field.key]}
                    onChange={(event) =>
                      handleDimensionChange(
                        field.key,
                        event.target.value
                      )
                    }
                    placeholder="0.0"
                    className="w-full min-w-0 bg-transparent text-left text-lg font-medium text-text outline-none"
                  />
                </div>
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={handleAddDimensions}
            className="flex w-fit items-center gap-2 text-lg font-medium text-secondary"
          >
            <Plus size={20} />
            {dimensionsAdded ? "تمت إضافة القياسات" : "أضف القياسات"}
          </button>

          {error && (
            <p className="text-sm text-error" role="alert">
              {error}
            </p>
          )}
        </div>

       
        <div className="flex h-full flex-col rounded-3xl border border-border bg-surface px-6 py-4 shadow-sm">
          <h3 className="mb-6 text-2xl font-semibold text-secondary">
            معاينة القطعة
          </h3>

          <div className="flex h-[291px] w-full items-center justify-center overflow-hidden rounded-lg bg-input">
            {pieceImages.length > 0 ? (
              <img
                src={getImageSrc(pieceImages[0])}
                alt="معاينة القطعة"
                className="h-full w-full object-contain"
              />
            ) : (
              <span className="text-sm text-muted">
                لا توجد صورة للمعاينة
              </span>
            )}
          </div><div className="mt-4 flex w-full items-center justify-between gap-2">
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
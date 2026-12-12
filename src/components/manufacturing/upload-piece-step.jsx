import { useRef, useState } from "react";
import {
  Upload,
  X,
  Image as ImageIcon,
  Eye,
  LoaderCircle,
  Maximize,
  Lightbulb,
  FileEdit,
} from "lucide-react";

const tips = [
  {
    icon: Eye,
    title: "أظهر القطعة كاملة",
    description: "تأكد من ظهور القطعة بوضوح",
  },
  {
    icon: LoaderCircle,
    title: "التقط من زوايا مختلفة",
    description: "لتوضيح شكلها وعمقها",
  },
  {
    icon: Maximize,
    title: "أظهر التفاصيل",
    description: "ركز على الأجزاء المهمة",
  },
];

export default function UploadPieceStep({
  onNext,
  onBack,
  initialImages = [],
  initialDetails = "",
}) {
  const [images, setImages] = useState(initialImages);
  const [details, setDetails] = useState(initialDetails);
  const [error, setError] = useState("");
  const fileInputRef = useRef(null);

  const handleImageChange = (event) => {
    const files = Array.from(event.target.files || []);

    const validFiles = files.filter(
      (file) =>
        file.type === "image/jpeg" ||
        file.type === "image/png"
    );

    const newImages = validFiles.map((file) => ({
      file,
      preview: URL.createObjectURL(file),
      id: `${file.name}-${file.lastModified}-${Math.random()}`,
    }));

    setImages((previous) => [...previous, ...newImages]);

    if (validFiles.length !== files.length) {
      setError("بعض الملفات غير مدعومة. استخدم صور JPG أو PNG.");
    } else {
      setError("");
    }

    event.target.value = "";
  };

  const removeImage = (id) => {
    const imageToRemove = images.find((image) => image.id === id);

    if (imageToRemove?.preview?.startsWith("blob:")) {
      URL.revokeObjectURL(imageToRemove.preview);
    }

    setImages((previous) =>
      previous.filter((image) => image.id !== id)
    );

    setError("");
  };

  const handleNext = () => {
    if (images.length < 3) {
      setError("يرجى رفع 3 صور على الأقل للانتقال إلى مرحلة القياس.");
      return;
    }

    setError("");

    onNext?.({
      images,
      details,
    });
  };

  return (
    <div className="flex w-full flex-col gap-8">
      <div className="grid w-full grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,1fr)_327px] lg:gap-[68px]">
        <div className="flex w-full flex-col gap-6 rounded-3xl border border-border bg-surface p-5 shadow-sm md:p-10">
          <div
            role="button"
            tabIndex={0}
            onClick={() => fileInputRef.current?.click()}
            onKeyDown={(event) => {
              if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                fileInputRef.current?.click();
              }
            }}
            className="flex min-h-[340px] w-full cursor-pointer flex-col items-center justify-center gap-6 rounded-lg border-2 border-dashed border-secondary bg-input p-6 text-center md:min-h-[379px] md:p-10"
          >
            <ImageIcon size={80} className="text-secondary" />

            <div className="flex flex-col items-center gap-1">
              <h3 className="text-2xl font-semibold text-text md:text-4xl">
                ارفع صورة القطعة
              </h3>

              <p className="text-sm text-muted md:text-lg">
                اسحب الصور وأفلتها هنا، أو اختر الصور من جهازك.
              </p>
            </div>

            <button
              type="button"
              onClick={(event) => {
                event.stopPropagation();
                fileInputRef.current?.click();
              }}
              className="inline-flex h-12 items-center gap-2 rounded-lg bg-primary px-5 text-base text-inverse-text shadow-sm transition-opacity hover:opacity-90"
            >
              اختيار الصور
              <Upload size={17} />
            </button>

            <p className="text-sm font-medium text-muted">
              يمكنك رفع أكثر من صورة بصيغ JPG أو PNG
            </p><input
              ref={fileInputRef}
              type="file"
              accept="image/jpeg,image/png"
              multiple
              onChange={handleImageChange}
              className="hidden"
            />
          </div>

          <p className="text-sm text-muted">
            الصور المضافة: {images.length} (الحد الأدنى 3 صور)
          </p>

          {error && (
            <p className="text-sm text-error" role="alert">
              {error}
            </p>
          )}

          {images.length > 0 && (
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
              {images.map((image, index) => (
                <div
                  key={image.id || index}
                  className="relative overflow-hidden rounded-xl border border-border bg-bg"
                >
                  <img
                    src={image.preview || image.url}
                    alt="صورة القطعة"
                    className="h-28 w-full object-cover"
                  />

                  <button
                    type="button"
                    onClick={() => removeImage(image.id)}
                    aria-label="حذف الصورة"
                    className="absolute end-2 top-2 rounded-full bg-surface p-1.5 text-error shadow"
                  >
                    <X size={16} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        <aside className="flex w-full flex-col gap-10 rounded-3xl border border-border bg-surface px-6 py-10">
          <div className="flex items-center justify-center gap-2">
            <h3 className="text-xl font-semibold text-secondary md:text-2xl">
              للحصول على نتيجة أفضل
            </h3>
            <Lightbulb size={24} className="shrink-0 text-text" />
          </div>

          <div className="flex flex-col gap-8">
            {tips.map((tip) => {
              const Icon = tip.icon;

              return (
                <div
                  key={tip.title}
                  className="flex items-center justify-end gap-4"
                >
                  <div className="flex min-w-0 flex-1 flex-col">
                    <h4 className="text-base font-medium leading-[34px] text-text md:text-lg">
                      {tip.title}
                    </h4>

                    <p className="text-sm leading-[26px] text-muted">
                      {tip.description}
                    </p>
                  </div>

                  <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-input">
                    <Icon size={20} className="text-accent" />
                  </div>
                </div>
              );
            })}
          </div>
        </aside>
      </div>

      <div className="flex w-full flex-col gap-4 rounded-3xl border border-border bg-surface p-6 shadow-sm md:px-12 md:py-6">
        <div className="flex items-center justify-start gap-2">
          <FileEdit size={24} className="text-text" />
          <h3 className="text-lg font-semibold text-secondary md:text-xl">
            هل لديك أي تفاصيل إضافية عن القطعة؟
          </h3>
        </div>

        <textarea
          value={details}
          onChange={(event) => setDetails(event.target.value)}
          rows={1}
          placeholder="اكتب أي ملاحظات قد تساعدنا في فهم القطعة..."
          className="min-h-[58px] w-full resize-y rounded-2xl border border-transparent bg-input px-4 py-4 text-sm text-text outline-none placeholder:text-muted focus:border-secondary"
        />
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <button
          type="button"
          onClick={handleNext}
          className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-primary px-5 text-base text-inverse-text shadow-sm transition-opacity hover:opacity-90"
        >
          متابعة إلى مساعد القياس
        </button><button
          type="button"
          onClick={onBack}
          className="inline-flex h-12 items-center justify-center rounded-lg border border-primary px-5 text-base text-text transition-colors hover:bg-input"
        >
          العودة
        </button>
      </div>
    </div>
  );
}
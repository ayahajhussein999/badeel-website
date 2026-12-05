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

    event.target.value = "";
  };

  const removeImage = (id) => {
    setImages((previous) => {
      const imageToRemove = previous.find(
        (image) => image.id === id
      );

      if (imageToRemove?.preview) {
        URL.revokeObjectURL(imageToRemove.preview);
      }

      return previous.filter((image) => image.id !== id);
    });
  };

  const handleNext = () => {
    if (!images.length) return;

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
              <h3 className="text-2xl md:text-4xl font-semibold text-text">
                ارفع صورة القطعة
              </h3>

              <p className="text-sm md:text-lg text-muted">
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
            </p>

            <input
              ref={fileInputRef}
              type="file"
              accept="image/jpeg,image/png"
              multiple
              onChange={handleImageChange}
              className="hidden"
            />
          </div>{/* Selected Images */}
          {images.length > 0 && (
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
              {images.map((image) => (
                <div
                  key={image.id}
                  className="relative overflow-hidden rounded-xl border border-border bg-bg"
                >
                  <img
                    src={image.preview}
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

        {/* Photo Tips */}
        <aside className="flex w-full flex-col rounded-3xl border border-border bg-surface px-6 py-10 gap-10">
          <div className="flex items-center justify-center gap-2">
            <h3 className="text-xl md:text-2xl font-semibold text-secondary">
              للحصول على نتيجة أفضل
            </h3>
            <Lightbulb size={24} className="text-text shrink-0" />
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
                    <h4 className="text-base md:text-lg font-medium leading-[34px] text-text">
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

      {/* Additional Details */}
      <div className="flex w-full flex-col gap-4 rounded-3xl border border-border bg-surface p-6 shadow-sm md:px-12 md:py-6">
        <div className="flex items-center justify-start gap-2">
          <FileEdit size={24} className="text-text" />
          <h3 className="text-lg md:text-xl font-semibold text-secondary">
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

      {/* Actions */}
      <div className="flex flex-wrap items-center gap-4">
        <button
          type="button"
          onClick={handleNext}
          disabled={!images.length}
          className="inline-flex h-12 items-center justify-center gap-2 rounded-lg bg-primary px-5 text-base text-inverse-text shadow-sm transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-50"
        >
          متابعة إلى مساعد القياس
        </button>

        <button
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
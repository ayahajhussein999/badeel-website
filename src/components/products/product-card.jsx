import { Package } from "lucide-react";
import Button from "../common/button";

export default function ProductCard({
  title,
  material,
  price,
  isAvailable,
  image,
  onDetails,
}) {
  return (
    <div className="overflow-hidden rounded-2xl border border-border bg-surface">
      {/* صورة المنتج */}
      <div className="flex h-56 items-center justify-center bg-bg">
        {image ? (
          <img
            src={image}
            alt={title || "صورة المنتج"}
            className="h-full w-full object-contain"
          />
        ) : (
          <Package size={42} className="text-muted" />
        )}
      </div>

      {/* معلومات المنتج */}
      <div className="space-y-4 p-5">
        <div className="flex items-center justify-between gap-2">
          <h3 className="font-bold text-primary">
            {title || "اسم المنتج"}
          </h3>

          <span
            className={`shrink-0 rounded-full px-3 py-1 text-xs font-bold ${
              isAvailable === true
                ? "bg-success/10 text-success"
                : isAvailable === false
                  ? "bg-error/10 text-error"
                  : "bg-bg text-muted"
            }`}
          >
            {isAvailable === true
              ? "متوفر"
              : isAvailable === false
                ? "غير متوفر"
                : "الحالة غير محددة"}
          </span>
        </div>

        <p className="text-sm text-muted">
          المادة: {material ?? "غير محددة"}
        </p>

        <div className="flex items-center justify-between gap-3">
          <p className="font-bold text-primary">
            {`price != null ? ${price} : "السعر غير محدد"`}
          </p>

          <Button size="sm" onClick={onDetails}>
            عرض التفاصيل
          </Button>
        </div>
      </div>
    </div>
  );
}
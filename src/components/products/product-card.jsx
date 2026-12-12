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
      <div className="flex h-56 items-center justify-center bg-bg">
        {image ? (
          <img
            src={image}
            alt={title || "صورة المنتج"}
             className="h-56 w-full flex items-center justify-center bg-bg overflow-hidden"
          />
        ) : (
          <Package size={42} className="text-muted" />
        )}
      </div>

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
          المادة: {material || "غير محددة"}
        </p>

        <div className="flex items-center justify-between gap-3">
        <p className="font-bold text-primary">
  {Number.isFinite(Number(price)) ? `$${Number(price).toFixed(2)}` : "السعر غير محدد"}
</p>

          <Button size="sm" onClick={onDetails}>
            عرض التفاصيل
          </Button>
        </div>
      </div>
    </div>
  );
}
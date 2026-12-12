import Button from "../common/button";
import { Link } from "react-router-dom";
export default function ProductsBanner({ onRequestCustom }) {
  return (
    <section className="container mx-auto pb-20 pt-10">
      <div className="bg-primary rounded-2xl px-6 py-8 md:px-10 md:py-10 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="text-right">
          <div className="flex items-center gap-2.5 mb-2.5">
            <span className="w-5 h-0.5 bg-accent rounded-full" />

            <span className="text-inverse-text/70 text-xs font-medium">
              التصنيع الهندسي المخصص
            </span>
          </div>

          <h2 className="text-inverse-text text-xl md:text-2xl font-bold mb-2">
            ما لقيت القطعة اللي بتدور عليها؟
          </h2>

          <p className="text-inverse-text/70 text-xs md:text-sm">
            خلينا نصمم ونصنع القطعة المناسبة لاحتياجك.
          </p>
        </div>

        <div className="w-full md:w-auto shrink-0">
          <Link to="/manufacturing">
          <Button
            onClick={onRequestCustom}
            size="md"
            shape="rounded"
          >
           
            اطلب تصميم قطعة مخصصة
          </Button>
           </Link>
        </div>
      </div>
    </section>
  );
}
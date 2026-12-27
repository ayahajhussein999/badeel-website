import StepCard from "./step-card";
import {
  ImagePlus,
  Ruler,
  Printer,
  PackageCheck,
} from "lucide-react";

const steps = [
  {
    number: "01",
    icon: ImagePlus,
    title: "اختر قطعة أو ارفع صورتها",
    description:
      "حدد القطعة المطلوبة من المكتبة الجاهزة أو أرسل صوراً وأبعاداً للقطعة المفقودة.",
  },
  {
    number: "02",
    icon: Ruler,
    title: "راجع التصميم والخامة",
    description:
      "يضبط فريقنا الهندسي القياسات ويختار مادة التصنيع الأنسب لبيئة التشغيل.",
  },
  {
    number: "03",
    icon: Printer,
    title: "التصنيع والفحص الدقيق",
    description:
      "تتم الطباعة ثلاثية الأبعاد وفحص التفاوتات الهندسية قبل اعتماد الشحن.",
  },
  {
    number: "04",
    icon: PackageCheck,
    title: "استلم قطعتك جاهزة",
    description:
      "تغليف صناعي آمن وتوصيل مباشر إلى ورشتك أو مقر عملك.",
  },
];

function StepsSection() {
  return (
    <section className="w-full bg-bg py-24 ">
      <div className="container  mx-auto  flex w-full flex-col gap-14">
        <div className="flex flex-col items-start gap-2">
          <div className="flex items-center gap-1">
            
            <span className="h-0.5 w-6 bg-accent" />
             <span className="h-1.5 w-1.5 rounded-full bg-secondary" />
            <span className="text-sm text-[#003549]">
              مسار التنفيذ الهندسي
            </span>
           
          </div>

          <h2 className="max-w-2xl text-3xl font-semibold leading-[1.85] text-text">
            بخطوات هندسية واضحة، احصل على قطعتك.
          </h2>
        </div>

        <div className="grid w-full grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step) => (
            <StepCard key={step.number} {...step} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default StepsSection;
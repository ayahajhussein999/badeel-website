import SectionLabel from "../common/section-label";
import SectionHeading from "../common/section-heading";
import ServiceCard from "./service-card";
import { Printer, Settings } from "lucide-react";
import im3 from "../../assets/images/image 3.png";
import im4 from "../../assets/images/image 4.png";
function HelpSection() {
  return (
    <section className="py-16">
      <div className="container mx-auto px-0">
        <div className="mb-8">
             <div className="mt-3">
            <SectionLabel
              text="خدمات بديل الهندسية"
              textColor="text-text"
            />
          </div>
          <SectionHeading
            firstText="كيف يمكن لبديل مساعدتك؟"
            titleSize="text-4xl"
            description="  سواء كنت تبحث عن قطعة جاهزة أو تحتاج إلى تصنيع قطعة خاصة، لدينا الحل. "
             descriptionSize="text-s"
          />

         
        </div>

        <div className="grid grid-cols-1 items-stretch gap-6 md:grid-cols-2">
          <ServiceCard
            image={im3}
            imageAlt="تصميم وتصنيع مخصص"
            label="الهندسة والتصنيع"
            icon={Printer}
            iconColor="text-accent"
            title="تصميم وتصنيع"
            secondLineText="مخصص"
            description="نصمم ونصنع القطع حسب احتياجاتك ومواصفاتك لنقدم لك حلولاً هندسية مناسبة."
            backgroundColor="bg-inverse-bg"
            textColor="text-inverse-text"
            descriptionColor="text-inverse-text"
            iconBackground="bg-white/5"
            iconBorder="border-secondary"
            buttonText="اطلب تصميم قطعتك"
            buttonColor="bg-accent"
            buttonTextColor="text-primary"
            path="/manufacturing" 
          />

          <ServiceCard
            image={im4}
            imageAlt="قطع الغيار الجاهزة"
            label="قطع الغيار"
            iconColor="text-primary"
            icon={Settings}
            title="قطع الغيار"
            secondLineText="الجاهزة"
            description="تصفح قطع الغيار المتوفرة لدينا واختر القطعة المناسبة لاحتياجك."
            backgroundColor="bg-surface"
            textColor="text-text"
            descriptionColor="text-muted"
            iconBackground="bg-bg"
            iconBorder="border-secondary"
            buttonText="تصفح قطع الغيار"
            buttonColor="bg-primary"
            buttonTextColor="text-white"
            path="/manufacturing" 
          />
        </div>
      </div>
    </section>
  );
}

export default HelpSection;
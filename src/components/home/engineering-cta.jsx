import SectionLabel from "../common/section-label";
import SectionHeading from "../common/section-heading";
import Image5 from "../../assets/images/image 5.png";
import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
function EngineeringCta() {
  return (
    <section className="relative w-full overflow-hidden border-b border-secondary/30 bg-inverse-bg">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_22%_50%,rgba(0,135,181,0.15),transparent_72%)]" />
      <div className="relative bg-gradient-to-r from-primary via-primary to-secondary/10">
        <div className="container mx-auto max-w-[1280px] px-6 py-20 lg:px-0 lg:py-24">
          <div className="grid min-w-0 grid-cols-[1.2fr_0.8fr] items-center gap-10 lg:grid-cols-2 lg:gap-12">

         
            <div className="flex h-full flex-col justify-between text-right">
  <div className="flex flex-col items-start gap-6">
              <SectionLabel
                text="استشارة هندسية وتصنيع فوري"
                textColor="text-inverse-text"
              />

              <SectionHeading
                firstText="هل لديك قطعة تالفة "
                secondLineText="أو فكرة "
                highlightText="لتصميم خاص؟"
                description="أرسل المواصفات لفريق بديل الهندسي واحصل على تقييم أولي وعرض مناسب لاحتياجك."
                titleSize="text-[30px]"
                descriptionSize="text-xs"
                firstTextColor="text-inverse-text"
                secondLineTextColor="text-inverse-text"
                highlightTextColor="text-accent"
                descriptionColor="text-inverse-text"
              />
</div>
              <div className="flex w-full justify-center">
                <Link to="/manufacturing">
                <button className="flex min-h-[46px] min-w-[210px] items-center justify-center gap-2 rounded-[10px] bg-accent px-8 py-2 text-base text-primary">
                  <ArrowLeft size={14} />
                  <span>اطلب تصميم قطعتك</span>
                </button>
                </Link>
              </div>
            </div>

           
            <div className="relative flex w-full min-w-0 items-center justify-center">
              <div className="relative aspect-[380/277] w-full max-w-[380px] rounded-lg border border-secondary/35 bg-primary/50 p-6">
                <img
                  src={Image5}
                  alt="رسم هندسي لقطعة ميكانيكية"
                  className="h-full w-full rounded object-contain"
                />

             
                <span className="absolute -right-1 -top-1 h-4 w-4 border-r-2 border-t-2 border-accent" />

              
                <span className="absolute -bottom-1 -left-1 h-4 w-4 border-b-2 border-l-2 border-secondary" />
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}

export default EngineeringCta;
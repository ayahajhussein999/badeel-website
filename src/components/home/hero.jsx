import SectionLabel from "../common/section-label";
import SectionHeading from "../common/section-heading";
import heroImage from "../../assets/images/image 1.png";
import { Printer, Settings , Wrench } from "lucide-react";
import FeatureItem from "./feature-item";
import { Link } from "react-router-dom";

function Hero() {
  return (
    <section className="relative w-full overflow-hidden bg-inverse-bg">
  <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_22%_50%,rgba(0,135,181,0.28),transparent_72%)]" />
  <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary to-secondary/30" />
      <div className="container relative z-10 mx-auto  px-6 py-20 lg:px-0 lg:pt-[128px] lg:pb-[56px]">
        <div className="grid min-w-0 grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-12">

         
          <div className="flex w-full min-w-0 flex-col items-start gap-6 text-right">

            <SectionLabel
              text="حلول هندسية وتصنيع بالطباعة ثلاثية الأبعاد"
              textColor="text-inverse-text"
            />

            <SectionHeading
              firstText="من قطعة مفقودة ..."
              secondLineText="لبديل مصنوع "
              highlightText=" خصيصاً إلك"
              description="في بديل، نوفر قطع الغيار الجاهزة ونصمم ونصنع القطع المخصصة لنمنحك حلولاً عملية تعيد الأشياء إلى العمل."
              titleSize="text-[48px]"
              descriptionSize="text-xs"
              firstTextColor="text-inverse-text"
              secondLineTextColor="text-inverse-text"
              highlightTextColor="text-accent"
              descriptionColor="text-inverse-text"
            />

           
            <div className="flex w-full flex-wrap items-center justify-start gap-4">
              <Link to="/manufacturing">
              <button className="flex h-[50px] w-[186px] shrink-0 items-center justify-center whitespace-nowrap rounded-[10px] border border-white/40 bg-surface px-4 text-base text-text">
                اطلب تصنيع قطعة
              </button>
              </Link> 
              <Link to="/products">
              <button className="flex h-[50px] w-[185px] shrink-0 items-center justify-center whitespace-nowrap rounded-[10px] bg-accent px-4 text-base text-primary">
                اكتشف قطع الغيار
              </button>
              </Link>
            </div>

          </div>


<div className="relative w-full min-w-0">
 
  <div className="relative aspect-[616/458] w-full rounded-lg border border-secondary/35 bg-primary/70 p-2 shadow-2xl">

    <img
      src={heroImage}
      alt="قطعة ميكانيكية"
      className="h-full w-full rounded object-cover"
    />

   
    <span className="absolute -top-2 -right-2 h-10 w-10 border-t-2 border-r-2 border-accent rounded-tr-lg" />

    <span className="absolute -top-2 -left-2 h-10 w-10 border-t-2 border-l-2 border-secondary rounded-tl-lg" />

    <span className="absolute -bottom-2 -right-2 h-10 w-10 border-b-2 border-r-2 border-secondary rounded-br-lg" />

    <span className="absolute -bottom-2 -left-2 h-10 w-10 border-b-2 border-l-2 border-accent rounded-bl-lg" />

  </div>
</div>

        </div>
       
<div className="flex flex-col border-t border-border/30 pt-8 lg:flex-row mt-15">



 

  
    <div className="flex-1 border-b border-border/30 pb-6 lg:border-b-0 lg:border-e lg:pe-8 lg:ps-9">
    <FeatureItem
      icon={Wrench}
      title="توفير قطع الغيار"
      description="مكتبة متكاملة لقطع الغيار الجاهزة للاستبدال السريع."
     
    />
  </div>
 
  <div className="flex-1 border-b border-border/30 py-6 lg:border-b-0 lg:border-e lg:px-8 lg:py-0">
    <FeatureItem
      icon={Printer}
      title="تصنيع القطع حسب الطلب"
      description="نمذجة وتصنيع مخصص وفق أبعاد ومواصفات قطعتك."
    />
  </div>
  
  <div className="flex-1 pt-6 lg:pt-0 lg:ps-8">
    <FeatureItem
      icon={Settings}
      title="حلول لإعادة الأشياء إلى العمل"
      description="بدائل عملية موثوقة تعيد معداتك للخدمة بكفاءة."
    />
  </div>
</div>

      </div>
   
    </section>
  );
}

export default Hero;
import SectionLabel from "../common/section-label";
import SectionHeading from "../common/section-heading";
import IconBadge from "../common/icon-badge";
import image6 from "../../assets/images/image 6.png";
import image9 from "../../assets/images/image 9.png";
import {
  Lightbulb,
  Settings2,
  Scan,
} from "lucide-react";

const authContent = {
  register: {
    label: "منصة بديل للتصنيع المتكامل",
    firstText: "من فكرتك تبدأ",
    secondLineText: "صناعة ",
    highlightText: "المستقبل",
    description:
      "أنشئ حسابك واكتشف عالماً من الحلول الهندسية، وقطع الغيار، والتصنيع حسب الطلب.",
    image: image9,
    features: [
      { icon: Lightbulb, text: "حلول هندسية متكاملة" },
      { icon: Settings2, text: "تصنيع حسب الطلب" },
      { icon: Scan, text: "قطع مصممة بدقة" },
    ],
  },

  login: {
    label:"منصة بديل للتصنيع المتكامل",
    firstText: "نحول احتياجك إلى ",
    highlightText: "قطعة حقيقية",
    description: "سجّل دخولك من مكتبة قطع الغيار الجاهزة إلى التصنيع الهندسي المخصص، نلبي طلباتك باحترافية وجودة عالية. رحلتك معنا.",
    image: image6,
    features: [
      { icon: Lightbulb, text: "حلول هندسية متكاملة" },
      { icon: Settings2, text: "تصنيع حسب الطلب" },
      { icon: Scan, text: "قطع مصممة بدقة" },
    ],
  },
};

export default function AuthRight({ mode = "login" }) {
  const content = authContent[mode] || authContent.login;

  return (
    <section className="relative hidden min-h-screen w-1/2 flex-col items-center justify-between overflow-hidden bg-primary px-14 py-14 text-white lg:flex">
      <div className="relative z-10 flex w-full max-w-[607px] flex-col gap-10">

        <SectionLabel
          text={content.label}
          textColor="text-white"
        />

        

        <div className="relative h-[390px] w-full rounded-lg border border-secondary/35 bg-primary/70 p-2 shadow-2xl">
  <img
    src={content.image}
    alt=""
    className="h-full w-full rounded object-cover"
  />

 
  <span className="absolute -top-2 -right-2 h-10 w-10 rounded-tr-lg border-t-2 border-r-2 border-accent" />
  <span className="absolute -bottom-2 -left-2 h-10 w-10 rounded-bl-lg border-b-2 border-l-2 border-secondary" />
</div>
<SectionHeading
          firstText={content.firstText}
          secondLineText={content.secondLineText}
          highlightText={content.highlightText}
          description={content.description}
          titleSize="text-4xl"
          descriptionSize="text-sm"
          firstTextColor="text-white"
          secondLineTextColor="text-white"
          highlightTextColor="text-accent"
          descriptionColor="text-white/80"
        />
        {content.features.length > 0 && (
          <div className="flex w-full items-center justify-between gap-4">
            {content.features.map((feature) => (
              <div
                key={feature.text}
                className="flex items-center gap-3"
              >
                
                <IconBadge
                  icon={feature.icon}
                  backgroundColor="bg-white/10"
                  borderColor="border-secondary"
                  iconColor="text-accent"
                />

                <span className="text-sm font-medium text-white">
                  {feature.text}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
import SectionLabel from "../common/section-label";
import SectionHeading from "../common/section-heading";
import IconBadge from "../common/icon-badge";
import { useNavigate } from "react-router-dom";
function ServiceCard({
  image,
  imageAlt = "",
  label,
  icon,
  iconColor,
  title,
  description,
  backgroundColor = "bg-surface",
  borderColor = "border-border",
  textColor = "text-text",
  descriptionColor = "text-muted",
  iconBackground = "bg-bg",
  iconBorder = "border-secondary",
  buttonText,
  buttonColor = "bg-primary",
  buttonTextColor = "text-white",
  path
}) 

{
  const navigate = useNavigate();
  return (
    <article
      className={`flex h-full min-w-0 min-h-[685px] flex-col gap-8 rounded-3xl border p-12 shadow-sm ${backgroundColor} ${borderColor}`}
    >
      <div className="w-full overflow-hidden rounded-[10px]">
        <img
          src={image}
          alt={imageAlt}
          className="h-[290px] w-full object-cover"
        />
      </div>

      <div className="flex flex-1 flex-col gap-8">
        <div className="flex flex-col gap-4">
          <div className="flex h-10 items-center justify-between">
            

            <SectionLabel
              text={label}
              textColor={textColor}
            />
            <IconBadge
              icon={icon}
              backgroundColor={iconBackground}
              borderColor={iconBorder}
              iconColor={iconColor}
            />
          </div>

          <div className="[&>div>h2>br]:hidden">
            <SectionHeading
              firstText={title}
              titleSize="text-2xl"
              description={description}
              descriptionSize="text-lg"
              firstTextColor={textColor}
              descriptionColor={descriptionColor}
            />
          </div>
        </div>

        <div className=" mt-auto flex w-full justify-center">
          <button
            type="button"
            onClick={() => navigate(path)}
      
            className={`flex h-12 min-w-[210px] items-center justify-center gap-2 rounded-[10px] px-8 text-base font-normal whitespace-nowrap ${buttonColor} ${buttonTextColor}`}
          >
            <span aria-hidden="true">←</span>
            <span>{buttonText}</span>
          </button>
        </div>
      </div>
    </article>
  );
}

export default ServiceCard;
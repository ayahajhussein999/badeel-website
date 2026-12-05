import IconBadge from "../common/icon-badge";

function FeatureItem({
  icon,
  title,
  description,
 
}) {
  return (
    <div className="flex min-w-0 items-start gap-4">
         <IconBadge
        icon={icon}
        backgroundColor="bg-white/5"
        borderColor="border-secondary"
      />
      <div className="flex min-w-0 flex-1 flex-col items-start gap-1">
        <h3 className="text-sm font-medium leading-[34px] text-inverse-text">
          {title}
        </h3>

        <p
          className={"leading-6 font-normal text-xs text-inverse-text"}
        >
          {description}
        </p>
      </div>

     
    </div>
  );
}

export default FeatureItem;
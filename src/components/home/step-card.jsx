import IconBadge from "../common/icon-badge";
function StepCard({ number, icon: Icon, title, description }) {
  return (
    <div className="flex h-full w-full flex-col items-stretch gap-4 rounded-lg border border-border bg-surface p-6">
      <div className="flex w-full items-center justify-between">
       <IconBadge
  icon={Icon}
  backgroundColor="bg-bg"
  borderColor="border-secondary"
/>

        <span className="text-4xl font-semibold text-text">
          {number}
        </span>
      </div>

      <h3 className="text-right text-xl font-semibold text-text">
        {title}
      </h3>

      <p className="text-right text-sm font-normal leading-[26px] text-muted">
        {description}
      </p>
    </div>
  );
}

export default StepCard;
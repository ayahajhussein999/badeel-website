function SectionLabel({ text, textColor = "text-text" }) {
  return (
    <div className="flex w-fit items-center gap-1">
      <span className="h-0.5 w-5 shrink-0 rounded-full bg-accent" />
      <span className="size-1.5 shrink-0 rounded-full bg-secondary" />
      <span className={`text-xs leading-[26px] font-normal ${textColor}`}>
        {text}
      </span>
    </div>
  );
}

export default SectionLabel;
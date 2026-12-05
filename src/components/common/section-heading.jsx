function SectionHeading({
  firstText,
  secondLineText,
  highlightText ,
  description,
  descriptionCentered = false,
  titleSize = "",
  descriptionSize = "text-xs",
  firstTextColor = "text-text",
  secondLineTextColor = "text-text",
  highlightTextColor = "text-accent",
  descriptionColor = "text-muted",
}) {
  return (
    <div className="flex  min-w-0 flex-col gap-3">
      <h2
  className={`${titleSize} w-full text-right font-semibold leading-[1.875]`}
>
  <span className={firstTextColor}>{firstText}</span>

  {secondLineText && (
    <>
      <br />
      <span className={secondLineTextColor}>
        {secondLineText}
      </span>
    </>
  )}

  {highlightText && (
    <span className={highlightTextColor}>
      {highlightText}
    </span>
  )}
</h2>

      {description && (
        <p
          className={`${descriptionSize} w-full max-w-[511px] text-right font-normal leading-[30px] ${descriptionColor} ${
            descriptionCentered ? "text-center" : ""
          }`}
        >
          {description}
        </p>
      )}
    </div>
  );
}

export default SectionHeading;
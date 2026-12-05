import SectionHeading from "../common/section-heading";

export default function ManufacturingHeader({
  title,
  description,

  highlite,
 
}) {
  return (
    <section className="flex w-full flex-col items-center justify-between gap-8 md:flex-row md:gap-[72px]">
      <div className="w-full md:w-[635px]">
        <SectionHeading
          firstText={title}
          description={description}
            highlightText={highlite}
          titleSize="text-3xl md:text-5xl"
          descriptionSize="text-base md:text-lg"
          descriptionColor="text-muted"
        />
      </div>

      <div className="w-full shrink-0 md:w-[436px]">
        
      </div>
    </section>
  );
}
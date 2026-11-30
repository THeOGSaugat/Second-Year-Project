type SectionHeadingProps = {
  title: string;
  description?: string;
};

// Centred section title with short red lines on both sides, used by About, Features and Contact.
export function SectionHeading({ title, description }: SectionHeadingProps) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <div className="flex items-center justify-center gap-4">
        <span aria-hidden className="hidden h-px w-14 bg-gym-red sm:block" />
        <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">{title}</h2>
        <span aria-hidden className="hidden h-px w-14 bg-gym-red sm:block" />
      </div>
      {description && <p className="mt-3 text-base text-gym-muted sm:text-lg">{description}</p>}
    </div>
  );
}

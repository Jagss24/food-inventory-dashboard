import { LucideProps } from "lucide-react";
import { ForwardRefExoticComponent, type ReactNode } from "react";

interface IFormSectionProps {
  eyebrow: string;
  title: string;
  description: string;
  Icon: ForwardRefExoticComponent<LucideProps>;
  children: ReactNode;
}

const UiFormSection = ({
  eyebrow,
  title,
  description,
  Icon,
  children,
}: IFormSectionProps) => {
  return (
    <section className="border-b border-border px-4 py-6 last:border-b-0 sm:px-7 sm:py-7">
      <div className="mb-6 flex items-start gap-3">
        <span
          aria-hidden="true"
          className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary-subtle text-primary"
        >
          <Icon className="size-4" />
        </span>
        <div>
          <p className="mb-1 text-xs font-semibold tracking-wider text-primary uppercase">
            {eyebrow}
          </p>
          <h2 className="text-lg font-semibold text-text-primary">{title}</h2>
          <p className="mt-0.5 text-sm  text-text-secondary">{description}</p>
        </div>
      </div>

      {children}
    </section>
  );
};

export default UiFormSection;

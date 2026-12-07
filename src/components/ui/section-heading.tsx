import React from "react";

type Props = {
  eyebrow: string;
  title: string;
  description?: React.ReactNode;
  action?: React.ReactNode;
};

export default function SectionHeading({ eyebrow, title, description, action }: Props) {
  return (
    <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div className="max-w-2xl">
        <p className="section-eyebrow">
          <span className="h-px w-8 bg-brand" />
          {eyebrow}
        </p>
        <h2 className="section-title text-balance">{title}</h2>
        {description && (
          <p className="mt-3 text-pretty text-muted-foreground">{description}</p>
        )}
      </div>
      {action}
    </div>
  );
}

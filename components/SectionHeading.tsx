interface SectionHeadingProps {
  title: string;
  description?: string;
  id?: string;
}

export function SectionHeading({ title, description, id }: SectionHeadingProps) {
  return (
    <header className="section-head" data-reveal>
      <h2 id={id}>
        <span className="section-mark" aria-hidden="true">
          <svg viewBox="0 0 24 24" focusable="false">
            <path
              d="M9 2h6v6h6v6h-6v6H9v-6H3V8h6z"
              fill="currentColor"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinejoin="miter"
            />
          </svg>
        </span>
        {title}
      </h2>
      {description && <p className="section-desc">{description}</p>}
    </header>
  );
}

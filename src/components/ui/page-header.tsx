interface PageHeaderProps {
  title: string;
  subtitle?: string;
}

export function PageHeader({ title, subtitle }: PageHeaderProps) {
  return (
    <header className="mb-10 text-center">
      <h1 className="font-display text-3xl font-bold tracking-tight text-text sm:text-4xl">
        {title}
      </h1>
      {subtitle ? (
        <p className="mx-auto mt-3 max-w-xl text-base text-muted">
          {subtitle}
        </p>
      ) : null}
    </header>
  );
}

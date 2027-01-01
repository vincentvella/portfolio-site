type StampedHeaderProps = {
  title: string;
  subtitle?: string;
};

export function StampedHeader({ title, subtitle }: StampedHeaderProps) {
  return (
    <header className="mt-10 mb-12">
      <h1 className="text-5xl font-bold md:text-7xl">{title}</h1>
      {subtitle ? (
        <p className="text-muted-foreground mt-3 text-lg">{subtitle}</p>
      ) : null}
    </header>
  );
}

type ActionLink = {
  href: string;
  label: string;
};

type PageHeroProps = {
  eyebrow: string;
  title: string;
  description: string;
  primaryAction?: ActionLink;
  secondaryAction?: ActionLink;
  highlights?: readonly string[];
  children?: React.ReactNode;
};

export function PageHero({
  eyebrow,
  title,
  description,
  primaryAction,
  secondaryAction,
  highlights,
  children,
}: PageHeroProps) {
  return (
    <div className="page-hero-grid">
      <div className="page-hero-copy">
        <p className="eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        <p className="hero-description">{description}</p>
        {primaryAction || secondaryAction ? (
          <div className="hero-actions">
            {primaryAction ? (
              <a className="button button-primary" href={primaryAction.href}>
                {primaryAction.label}
              </a>
            ) : null}
            {secondaryAction ? (
              <a className="button button-secondary" href={secondaryAction.href}>
                {secondaryAction.label}
              </a>
            ) : null}
          </div>
        ) : null}
        {highlights?.length ? (
          <ul className="hero-highlights">
            {highlights.map((highlight) => (
              <li key={highlight}>{highlight}</li>
            ))}
          </ul>
        ) : null}
      </div>
      {children ? <aside className="page-hero-aside">{children}</aside> : null}
    </div>
  );
}

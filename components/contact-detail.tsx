type ContactDetailProps = {
  label: string;
  value: string;
  href: string;
};

export function ContactDetail({ label, value, href }: ContactDetailProps) {
  return (
    <article className="contact-card">
      <span className="contact-label">{label}</span>
      <a className="contact-link" href={href}>
        {value}
      </a>
    </article>
  );
}

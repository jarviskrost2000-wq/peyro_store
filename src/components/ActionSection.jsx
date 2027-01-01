export default function ActionSection({
  title,
  subtitle,
  isOpen,
  onToggle,
  children,
}) {
  return (
    <section className="accordion">
      <button type="button" className="accordion-trigger" onClick={onToggle}>
        <div>
          <div>{title}</div>
          {subtitle && <div className="accordion-sub">{subtitle}</div>}
        </div>
        <span className={`accordion-chevron ${isOpen ? "open" : ""}`}>▼</span>
      </button>
      {isOpen && <div className="accordion-body">{children}</div>}
    </section>
  );
}

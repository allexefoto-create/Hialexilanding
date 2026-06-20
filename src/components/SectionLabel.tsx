type SectionLabelProps = {
  index: string;
  title?: string;
};

export default function SectionLabel({ index, title }: SectionLabelProps) {
  return (
    <div className="section-label">
      <span>{index}</span>
      <i />
      {title ? <small>{title}</small> : null}
    </div>
  );
}

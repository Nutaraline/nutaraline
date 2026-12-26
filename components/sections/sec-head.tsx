import { Reveal } from "@/components/ui/reveal";

export function SecHead({
  eyebrow,
  title,
  idx,
  id,
}: {
  eyebrow?: string;
  title: string;
  idx?: string;
  id?: string;
}) {
  return (
    <Reveal>
      <div className="head">
        <div>
          {eyebrow && <p className="eyebrow">{eyebrow}</p>}
          <h2 id={id}>{title}</h2>
        </div>
        {idx && <span className="idx">{idx}</span>}
      </div>
    </Reveal>
  );
}

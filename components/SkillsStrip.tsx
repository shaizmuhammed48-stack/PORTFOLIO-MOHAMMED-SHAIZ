import { site } from "@/data/content";

export default function SkillsStrip() {
  const items = [...site.marquee, ...site.marquee, ...site.marquee, ...site.marquee];
  return (
    <div className="marquee" aria-hidden="true">
      <div className="mq">
        {items.flatMap((item, i) => [
          <span key={`t-${i}`}>{item}</span>,
          <span key={`s-${i}`}>{"\u2726"}</span>,
        ])}
      </div>
    </div>
  );
}

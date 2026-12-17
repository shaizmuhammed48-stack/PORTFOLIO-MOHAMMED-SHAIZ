import { site } from "@/data/content";

export default function Quote() {
  return (
    <section id="skills">
      <div className="wrap">
        <div className="quote">
          <i>{"\u201C"}</i>
          <p>{site.quote}</p>
          <small>{site.strengths}</small>
        </div>
      </div>
    </section>
  );
}

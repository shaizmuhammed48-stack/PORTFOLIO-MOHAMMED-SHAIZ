import { site } from "@/data/content";

export default function About() {
  return (
    <section id="about">
      <div className="wrap about">
        <div>
          <div className="eyebrow">{site.aboutEyebrow}</div>
          <h2 className="t">
            {site.aboutHeading}
            <span className="acc">{site.aboutHeadingAccent}</span>
          </h2>
          <p>{site.aboutText}</p>
        </div>
        <div className="stats">
          {site.education.map((item) => (
            <div key={item.title}>
              <b>{item.title}</b>
              <span>{item.detail}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

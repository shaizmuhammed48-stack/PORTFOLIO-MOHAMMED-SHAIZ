import { site } from "@/data/content";

export default function Hero() {
  return (
    <div className="wrap hero">
      <div>
        <span className="pill">{site.heroPill}</span>
        <h1>
          <span className="hi">{site.heroIntro}</span>
          <span className="fl">{site.firstName}</span>{" "}
          <span className="acc fl f2">{site.lastName}.</span>
        </h1>
        <p>{site.heroDescription}</p>
        <div className="cta">
          <a href="#services" className="btn">
            {site.heroCta}
          </a>
        </div>
      </div>
      <div className="bob">
        <img src="/images/shaiz.jpg" alt="Mohammed Shaiz" />
      </div>
    </div>
  );
}

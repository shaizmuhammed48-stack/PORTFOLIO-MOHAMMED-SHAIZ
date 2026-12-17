import { site } from "@/data/content";

export default function Faq() {
  return (
    <section id="faq">
      <div className="wrap two-col">
        <div>
          <div className="eyebrow">{site.faqEyebrow}</div>
          <h2 className="t">{site.faqHeading}</h2>
          <p className="sub">{site.faqSub}</p>
        </div>
        <div>
          {site.faqs.map((faq) => (
            <details key={faq.question}>
              <summary>{faq.question}</summary>
              <p>{faq.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

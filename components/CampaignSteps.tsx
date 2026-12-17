import { site } from "@/data/content";

export default function CampaignSteps() {
  return (
    <section>
      <div className="wrap">
        <h2 className="t">
          {site.campaignHeading}
          <span className="acc">{site.campaignHeadingAccent}</span>
        </h2>
        <br />
        <div className="steps">
          {site.steps.map((step) => (
            <div className="step" key={step.number}>
              <div className="ic">{step.number}</div>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

import { site } from "@/data/content";

export default function Services() {
  return (
    <section id="services">
      <div className="wrap two-col">
        <div>
          <div className="eyebrow">{site.servicesEyebrow}</div>
          <h2 className="t">{site.servicesHeading}</h2>
          <p className="sub">{site.servicesSub}</p>
        </div>
        <div
          className="svc-cards"
          style={{ gridTemplateColumns: "repeat(auto-fit,minmax(180px,1fr))" }}
        >
          {site.services.map((service) => (
            <div className="s" key={service.title}>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

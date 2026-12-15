import { historySections } from "../data/portfolio";
export function Background() {
  return (
    <div className="bg-[#edf4ef]">
      <div className="wrap grid lg:grid-cols-2 gap-x-20">
        {historySections.map(({ name, label, entries }) => (
          <section id={name} key={name}>
            <small>{label}</small>
            <h2>{name}</h2>
            {entries.map(({ title, organization, description }) => (
              <article key={title}>
                <h3>{title}</h3>
                <b>{organization}</b>
                <p>{description}</p>
              </article>
            ))}
          </section>
        ))}{" "}
      </div>
    </div>
  );
}

import { palettes } from "../data/palettes";

export default function StylePalette() {
  return (
    <section className="section" id="palette">
      <div className="section-heading">
        <p className="section-kicker">Design palette</p>
        <h2>Choose a style for your venue</h2>
        <p>We can adapt these colours, materials and lighting ideas to your floor plan.</p>
      </div>
      <div className="project-preview-grid">
        {palettes.map(({ name, description, tones }) => (
          <article className="project-preview-card" key={name}>
            <div aria-hidden="true" style={{ height: 24, background: `linear-gradient(100deg, ${tones.join(", ")})` }} />
            <div className="project-preview-body">
              <h3>{name}</h3>
              <p>{description}</p>
              <a href="/inquiry">Discuss this style →</a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

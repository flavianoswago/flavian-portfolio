import { studioProcess } from "@/app/studioContent";

export default function HowItWorksSection() {
  return (
    <section className="studio-process studio-section" id="process" aria-labelledby="process-heading">
      <div className="studio-container">
        <div className="studio-section-intro">
          <p className="studio-eyebrow">HOW IT WORKS</p>
          <h2 id="process-heading">A clear path from idea to delivery</h2>
          <p className="studio-section-lead">A straightforward process keeps the goals, progress, and next steps easy to follow.</p>
        </div>
        <ol className="studio-process-grid" aria-label="Project steps">
          {studioProcess.map(([number, title, detail]) => (
            <li className="studio-process-card" key={number}>
              <span aria-label={"Step " + Number(number)}>{number}</span>
              <h3>{title}</h3>
              <p>{detail}</p>
            </li>
          ))}
        </ol>
        <div className="studio-process-cta">
          <p>Have an idea in mind?</p>
          <a className="studio-text-link" href="#quote">Start with a quote request <span aria-hidden="true">→</span></a>
        </div>
      </div>
    </section>
  );
}
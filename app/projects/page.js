import StudioHeader from "@/components/StudioHeader";
import StudioFooter from "@/components/StudioFooter";
import ProjectsSection from "@/components/ProjectsSection";
import { createPageMetadata } from "@/app/seo";

export const metadata = createPageMetadata({
  title: "Projects | F.O. Digital Studio",
  description: "Explore website development, dashboard development, and web application projects by F.O. Digital Studio.",
  path: "/projects",
});

export default function ProjectsPage() {
  return (
    <div className="studio-site">
      <StudioHeader/>
      <main className="studio-projects-page">
        <section className="studio-projects-page-intro">
          <p className="studio-eyebrow">F.O. DIGITAL STUDIO · PORTFOLIO</p>
          <h1>Projects built around practical ideas.</h1>
          <p>Explore websites, dashboards, and application concepts. Project status and links are shown clearly on each card.</p>
        </section>
        <section className="studio-projects studio-section" id="projects">
          <div className="studio-container"><ProjectsSection/></div>
        </section>
        <section className="studio-projects-cta">
          <div><p className="studio-eyebrow">HAVE AN IDEA?</p><h2>Let’s create something useful together.</h2><p>Tell us what you’re planning and we’ll start with a conversation.</p></div>
          <a className="studio-button" href="/#quote">Start a Project <span aria-hidden="true">↗</span></a>
        </section>
      </main>
      <StudioFooter/>
    </div>
  );
}

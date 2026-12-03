import Image from "next/image";
import profileImage from "@/app/images/profile.png";
import Icon from "@/components/Icon";
import SocialLinks from "@/components/SocialLinks";
import StudioFooter from "@/components/StudioFooter";
import ProjectsSection from "@/components/ProjectsSection";
import RequestServiceButton from "@/components/RequestServiceButton";
import StudioHeader from "@/components/StudioHeader";
import QuoteForm from "@/components/QuoteForm";
import HowItWorksSection from "@/components/HowItWorksSection";
import { contactInfo, whatsappUrl } from "@/app/siteConfig";
import { serviceDivisions, skillAreas } from "@/app/studioContent";

const practiceAreas = [
  "Programming", "Frontend development", "Web development",
  "Dashboard design", "Software development", "IT support",
];

function slugify(value) {
  return value.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

function SectionIntro({ label, title, children }) {
  return (
    <div className="studio-section-intro">
      <p className="studio-eyebrow">{label}</p>
      <h2>{title}</h2>
      {children && <p className="studio-section-lead">{children}</p>}
    </div>
  );
}

export default function HomePage() {
  return (
    <div className="studio-site">
      <StudioHeader/>
      <main>
        <section className="studio-hero" id="home">
          <div className="studio-hero-copy">
            <p className="studio-eyebrow"><span className="studio-eyebrow-dot"/> DIGITAL SOLUTIONS STUDIO · KENYA</p>
            <h1>Turning Ideas Into <span>Digital Solutions.</span></h1>
            <p className="studio-hero-lead">
              F.O. Digital Studio helps individuals, businesses and organisations turn ideas into practical digital products through web development, software solutions, dashboards and digital skills training.
            </p>
            <div className="studio-hero-actions">
              <a className="studio-button" href="#quote">Request a Quote <span aria-hidden="true">↗</span></a>
              <a className="studio-button studio-button-outline" href="#services">Explore Services <span aria-hidden="true">↓</span></a>
            </div>
            <p className="studio-hero-caption">Thoughtful technology. Practical outcomes.</p>
          </div>
          <div className="studio-hero-visual">
            <div className="studio-portrait-frame">
              <Image src={profileImage} alt="Flavian Oswago" width={1207} height={1303} priority sizes="(max-width: 760px) 78vw, 430px" className="studio-portrait"/>
              <div className="studio-portrait-caption"><span>F.O. DIGITAL STUDIO</span><b>Technology made useful.</b></div>
            </div>
            <span className="studio-hero-orbit studio-orbit-one" aria-hidden="true"/>
            <span className="studio-hero-orbit studio-orbit-two" aria-hidden="true"/>
          </div>
        </section>

        <section className="studio-about studio-section" id="about">
          <div className="studio-container studio-about-grid">
            <div className="studio-about-heading">
              <p className="studio-eyebrow">ABOUT THE STUDIO</p>
              <h2>Digital ideas, shaped into practical solutions.</h2>
              <p className="studio-about-name">F.O. Digital Studio · Flavian Oswago</p>
              <a className="studio-text-link" href="/Flavian_Adhiambo_CV.pdf" target="_blank" rel="noopener noreferrer">View Flavian’s CV <span aria-hidden="true">↗</span></a>
            </div>
            <div className="studio-about-copy">
              <p>F.O. Digital Studio is a digital solutions studio that helps individuals, businesses and organisations turn ideas into practical digital products through web development, software solutions, dashboards and digital skills training.</p>
              <p>Our approach is modern, collaborative, and focused on making technology clear and useful. We work toward accessible, user-friendly solutions shaped around the needs of each project.</p>
              <div className="studio-practice">
                <p className="studio-eyebrow">AREAS OF PRACTICE</p>
                <div className="studio-chip-list">{practiceAreas.map((area) => <span key={area}>{area}</span>)}</div>
              </div>
            </div>
          </div>
        </section>

        <section className="studio-skills studio-section" id="skills">
          <div className="studio-container">
            <SectionIntro label="SKILLS & TOOLS" title="A growing technical toolkit">Current areas of practice and learning.</SectionIntro>
            <div className="studio-skills-grid">{skillAreas.map(([title, icon, items]) => <article className="studio-skill-card" key={title}><span className="studio-skill-icon"><Icon name={icon}/></span><h3>{title}</h3><p>{items}</p></article>)}</div>
          </div>
        </section>

        <section className="studio-services studio-section" id="services">
          <div className="studio-container">
            <SectionIntro label="WHAT WE DO" title="Solutions for your next step">
              Four connected service divisions, shaped around practical digital needs.
            </SectionIntro>
            <div className="studio-service-grid">
              {serviceDivisions.map((division, index) => (
                <article className="studio-service-card" id={"division-" + slugify(division.title)} key={division.title}>
                  <div className="studio-service-top"><span className="studio-service-icon"><Icon name={division.icon}/></span><span className="studio-service-index">0{index + 1}</span></div>
                  <h3>{division.title}</h3>
                  <p className="studio-service-description">{division.description}</p>
                  <div className="studio-service-offerings"><h4>Services offered</h4><ul>{division.offerings.map((offering) => <li key={offering}>{offering}</li>)}</ul></div>
                  <div className="studio-service-benefit"><h4>How this helps</h4><p>{division.benefit}</p></div>
                  <RequestServiceButton service={division.title}/>
                </article>
              ))}
            </div>
            <div className="studio-services-cta">
              <div><p className="studio-eyebrow">HAVE A PROJECT IN MIND?</p><h3>Let’s find the right solution for you.</h3><p>Tell us what you need and we’ll use your request to start the conversation.</p></div>
              <a className="studio-button" href="#quote">Request a Quote <span aria-hidden="true">↗</span></a>
            </div>
          </div>
        </section>

        <section className="studio-projects studio-section" id="projects">
          <div className="studio-container">
            <SectionIntro label="SELECTED WORK" title="Projects and explorations">
              A selection of project work. Each project’s current details and links are shown on its card.
            </SectionIntro>
            <ProjectsSection/>
            <div className="studio-projects-more"><a className="studio-text-link" href="/projects">Explore the full portfolio <span aria-hidden="true">↗</span></a></div>
          </div>
        </section>

        <HowItWorksSection/>

        <section className="studio-quote studio-section" id="quote">
          <div className="studio-container studio-quote-grid">
            <div className="studio-quote-copy">
              <p className="studio-eyebrow">REQUEST A QUOTE</p>
              <h2>Tell us what you’re looking to create.</h2>
              <p>Share a few details about your idea and the service you need. We’ll prepare an email for you to review and send.</p>
              <div className="studio-quote-note"><span aria-hidden="true">✳</span><p>No account is needed. The request opens in your email app so you stay in control of sending it.</p></div>
            </div>
            <QuoteForm/>
          </div>
        </section>

        <section className="studio-contact studio-section" id="contact">
          <div className="studio-container studio-contact-grid">
            <div>
              <p className="studio-eyebrow">CONTACT</p>
              <h2>Let’s make your next idea practical.</h2>
              <p className="studio-section-lead">Contact F.O. Digital Studio to discuss a project, training, or support request.</p>
              <a className="studio-button" href="#quote">Request a Quote <span aria-hidden="true">↗</span></a>
            </div>
            <div className="studio-contact-card">
              <a href={"mailto:" + contactInfo.email}><Icon name="mail"/><span><small>EMAIL</small>{contactInfo.email}</span></a>
              <a href={"tel:" + contactInfo.phone}><Icon name="phone"/><span><small>PHONE</small>{contactInfo.phone}</span></a>
              <p><Icon name="pin"/><span><small>LOCATION</small>{contactInfo.country}</span></p>
              <a href={whatsappUrl} target="_blank" rel="noopener noreferrer"><Icon name="whatsapp"/><span><small>WHATSAPP</small>{contactInfo.whatsapp}</span></a>
              <SocialLinks/>
            </div>
          </div>
        </section>
      </main>

      <StudioFooter/>
    </div>
  );
}

import SocialLinks from "@/components/SocialLinks";
import { contactInfo, whatsappUrl } from "@/app/siteConfig";
import { serviceDivisions } from "@/app/studioContent";

function slugify(value) {
  return value.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

export default function StudioFooter() {
  return (
    <footer className="studio-footer">
      <div className="studio-footer-grid">
        <section className="studio-footer-group">
          <h2>F.O. Digital Studio</h2>
          <p>Turning Ideas Into Digital Solutions.</p>
          <p>Practical web, software, dashboard, and digital skills solutions.</p>
          <SocialLinks/>
        </section>
        <nav className="studio-footer-group" aria-label="Footer navigation">
          <h2>Quick Links</h2>
          <a href="/#home">Home</a><a href="/#about">About</a><a href="/#skills">Skills</a><a href="/#services">Services</a><a href="/projects">Projects</a><a href="/#process">How It Works</a><a href="/quote">Request a Quote</a><a href="/contact">Contact</a>
        </nav>
        <section className="studio-footer-group">
          <h2>Service Divisions</h2>
          {serviceDivisions.map((division) => <a key={division.title} href={"/#division-" + slugify(division.title)}>{division.title}</a>)}
        </section>
        <section className="studio-footer-group studio-footer-contact">
          <h2>Contact</h2>
          <a href={"mailto:" + contactInfo.email}>{contactInfo.email}</a>
          <a href={"tel:" + contactInfo.phone}>{contactInfo.phone}</a>
          <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">WhatsApp · {contactInfo.whatsapp}</a>
          <a href="/Flavian_Adhiambo_CV.pdf" download="Flavian_Adhiambo_CV.pdf">Download Flavian’s CV</a>
        </section>
      </div>
      <div className="studio-footer-bottom"><span>© {new Date().getFullYear()} F.O. Digital Studio</span><span>Prepared by Flavian Oswago</span><a href="/#home">Back to top ↑</a></div>
    </footer>
  );
}

import StudioHeader from "@/components/StudioHeader";
import StudioFooter from "@/components/StudioFooter";
import ContactForm from "@/components/ContactForm";
import SocialLinks from "@/components/SocialLinks";
import Icon from "@/components/Icon";
import { contactInfo, whatsappUrl } from "@/app/siteConfig";
import { createPageMetadata } from "@/app/seo";

const whatsappMessage = "Hello F.O. Digital Studio, I would like to enquire about your services.";
const contactSocialIds = ["facebook", "instagram", "linkedin", "github"];

export const metadata = createPageMetadata({
  title: "Contact | F.O. Digital Studio",
  description: "Contact F.O. Digital Studio about website development, web applications, dashboards, software solutions, digital skills training, and IT support.",
  path: "/contact",
});

export default function ContactPage() {
  const whatsappHref = whatsappUrl + "?text=" + encodeURIComponent(whatsappMessage);
  const mapLocation = contactInfo.mapLocation || contactInfo.country;
  return (
    <div className="studio-site">
      <StudioHeader/>
      <main className="studio-contact-page">
        <section className="studio-contact-intro">
          <p className="studio-eyebrow">CONTACT F.O. DIGITAL STUDIO</p>
          <h1>Get In Touch</h1>
          <p>Have a question, need a digital solution or want to discuss a project? We&apos;d love to hear from you. Contact F.O. Digital Studio and let&apos;s turn your ideas into digital solutions.</p>
        </section>
        <section className="studio-contact-options studio-container" aria-label="Contact options">
          <article className="studio-contact-option">
            <span className="studio-contact-option-icon"><Icon name="mail"/></span>
            <div><p className="studio-eyebrow">EMAIL CONTACT</p><h2>Email F.O. Digital Studio</h2><a href={"mailto:" + contactInfo.email}>{contactInfo.email}</a></div>
          </article>
          <article className="studio-contact-option studio-contact-option-whatsapp">
            <span className="studio-contact-option-icon"><Icon name="whatsapp"/></span>
            <div><p className="studio-eyebrow">WHATSAPP CONTACT</p><h2>Prefer a quick conversation?</h2><p>Start a WhatsApp conversation with a prepared enquiry.</p><a className="studio-button" href={whatsappHref} target="_blank" rel="noopener noreferrer">Chat on WhatsApp <span aria-hidden="true">&rarr;</span></a></div>
          </article>
        </section>
        <section className="studio-contact-map studio-section" aria-labelledby="contact-map-heading">
          <div className="studio-container">
            <div className="studio-contact-map-copy">
              <p className="studio-eyebrow">LOCATION</p>
              <h2 id="contact-map-heading">Find us in {mapLocation}</h2>
              <p>The map uses the location currently configured for F.O. Digital Studio.</p>
            </div>
            <div className="studio-contact-map-frame">
              <iframe src={"https://www.google.com/maps?q=" + encodeURIComponent(mapLocation) + "&output=embed"} title={"Google Map showing " + mapLocation} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen/>
            </div>
            <a className="studio-text-link" href={"https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(mapLocation)} target="_blank" rel="noopener noreferrer">Open Google Maps <span aria-hidden="true">&rarr;</span></a>
          </div>
        </section>

        <section className="studio-contact-enquiry studio-section">
          <div className="studio-container studio-contact-enquiry-grid">
            <div className="studio-contact-enquiry-copy">
              <p className="studio-eyebrow">GENERAL ENQUIRY</p>
              <h2>Send us a message</h2>
              <p>Share a question or a little context about what you need, and we&apos;ll discuss the next steps.</p>
            </div>
            <ContactForm/>
          </div>
        </section>
        <section className="studio-contact-social studio-section">
          <div className="studio-container">
            <div className="studio-section-intro">
              <p className="studio-eyebrow">SOCIAL MEDIA</p>
              <h2>Find F.O. Digital Studio online</h2>
              <p className="studio-section-lead">Profile links will appear here once they are configured.</p>
            </div>
            <SocialLinks ids={contactSocialIds} showLabels className="studio-contact-social-grid"/>
          </div>
        </section>
        <section className="studio-contact-cta">
          <div><p className="studio-eyebrow">START A PROJECT</p><h2>Let&apos;s Build Something Great Together.</h2><p>Share your idea and request a quote for the next step.</p></div>
          <a className="studio-button" href="/quote">Request a Quote <span aria-hidden="true">&rarr;</span></a>
        </section>
      </main>
      <StudioFooter/>
    </div>
  );
}

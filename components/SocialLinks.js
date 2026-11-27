import { socialLinks } from "@/app/siteConfig";
import { FaFacebookF, FaGithub, FaInstagram, FaLinkedinIn, FaTelegram, FaTiktok, FaWhatsapp } from "react-icons/fa6";

const icons = { facebook: FaFacebookF, github: FaGithub, instagram: FaInstagram, linkedin: FaLinkedinIn, telegram: FaTelegram, tiktok: FaTiktok, whatsapp: FaWhatsapp };

export default function SocialLinks({ className = "social-links", ids, showLabels = false }) {
  const visibleSocials = ids ? socialLinks.filter((social) => ids.includes(social.id)) : socialLinks;
  return (
    <div className={className} aria-label="Social media profiles">
      {visibleSocials.map((social) => {
        const BrandIcon = icons[social.id];
        const classes = "social-link social-" + social.id + (social.url ? " is-available" : " is-placeholder");
        const label = social.label + (social.handle ? ": " + social.handle : "");
        return social.url ? (
          <a className={classes} href={social.url} key={social.id} aria-label={label} title={label} target="_blank" rel="noopener noreferrer">
            <BrandIcon aria-hidden="true" />
            <span className="sr-only">{social.label}{social.handle ? " - " + social.handle : ""}</span>
            {showLabels && <span className="social-visible-label">{social.label}</span>}
          </a>
        ) : (
          <span className={classes} key={social.id} aria-label={label + "; profile URL not set"} title={social.label + " profile URL not set; add it in app/siteConfig.js"}>
            <BrandIcon aria-hidden="true" />
            <span className="sr-only">{social.label}{social.handle ? " - " + social.handle : ""} - profile URL not set</span>
            {showLabels && <span className="social-visible-label">{social.label}</span>}
            {showLabels && <small className="social-placeholder-note">Profile link to be added</small>}
          </span>
        );
      })}
    </div>
  );
}

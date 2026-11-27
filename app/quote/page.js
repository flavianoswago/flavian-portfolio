import StudioHeader from "@/components/StudioHeader";
import StudioFooter from "@/components/StudioFooter";
import QuoteForm from "@/components/QuoteForm";
import { createPageMetadata } from "@/app/seo";

export const metadata = createPageMetadata({
  title: "Request a Quote | F.O. Digital Studio",
  description: "Request a quote for website development, web applications, dashboards, software solutions, digital skills training, or IT support from F.O. Digital Studio.",
  path: "/quote",
});

export default function QuotePage() {
  return (
    <div className="studio-site">
      <StudioHeader/>
      <main className="studio-quote-page">
        <section className="studio-quote studio-section">
          <div className="studio-container studio-quote-grid">
            <div className="studio-quote-copy studio-quote-page-copy">
              <p className="studio-eyebrow">REQUEST A QUOTE</p>
              <h1>Let&apos;s Discuss Your Project</h1>
              <p>Tell us about your idea and what you need. F.O. Digital Studio will review your enquiry and discuss the next steps with you.</p>
              <div className="studio-quote-note">
                <span aria-hidden="true">*</span>
                <p>Your enquiry is prepared for email or WhatsApp. You can review it before choosing to send.</p>
              </div>
            </div>
            <QuoteForm/>
          </div>
        </section>
      </main>
      <StudioFooter/>
    </div>
  );
}

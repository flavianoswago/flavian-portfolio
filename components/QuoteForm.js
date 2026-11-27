"use client";

import { useEffect, useRef, useState } from "react";
import { contactInfo } from "@/app/siteConfig";

const services = ["Website Development", "Software Development", "Dashboard Development", "Digital Skills Training", "IT Support", "Other"];
const serviceAliases = { "Web Solutions": "Website Development", "Software & Dashboard Solutions": "Dashboard Development", "IT Support Services": "IT Support" };
function FieldError({ id, message }) { return message ? <span className="studio-field-error" id={id}>{message}</span> : null; }

export default function QuoteForm() {
  const [status, setStatus] = useState({ type: "", message: "" });
  const [selectedService, setSelectedService] = useState("");
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const formRef = useRef(null);
  useEffect(() => {
    const chooseService = (event) => setSelectedService(serviceAliases[event.detail] || (services.includes(event.detail) ? event.detail : "Other"));
    window.addEventListener("studio:request-service", chooseService);
    return () => window.removeEventListener("studio:request-service", chooseService);
  }, []);

  function validate(form) {
    const data = new FormData(form);
    const keys = ["name", "email", "phone", "service", "title", "description", "budget", "date"];
    const values = Object.fromEntries(keys.map((key) => [key, String(data.get(key) || "").trim()]));
    const nextErrors = {};
    if (!values.name) nextErrors.name = "Enter your full name.";
    if (!values.email) nextErrors.email = "Enter your email address.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) nextErrors.email = "Enter an email address in the format name@example.com.";
    if (!values.phone) nextErrors.phone = "Enter a phone or WhatsApp number.";
    if (!services.includes(values.service)) nextErrors.service = "Choose the service you need.";
    if (!values.title) nextErrors.title = "Enter a title for your project.";
    if (!values.description) nextErrors.description = "Describe your project so we can understand what you need.";
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) { setStatus({ type: "error", message: "Please correct the highlighted fields before continuing." }); form.elements.namedItem(Object.keys(nextErrors)[0])?.focus(); return null; }
    setStatus({ type: "", message: "" });
    return values;
  }
  function createMessage(v) {
    return ["Name: " + v.name, "Email: " + v.email, "Phone / WhatsApp: " + v.phone, "Service required: " + v.service, "Project title: " + v.title, v.budget ? "Estimated budget: " + v.budget : "", v.date ? "Preferred completion date: " + v.date : "", "", "Project description:", v.description].filter((line) => line !== "").join("\n");
  }
  function prepareEmail(event) {
    event.preventDefault();
    const values = validate(event.currentTarget);
    if (!values) return;
    const subject = encodeURIComponent("Project enquiry: " + values.title);
    const body = encodeURIComponent(createMessage(values));
    setIsSubmitting(true);
    setStatus({ type: "info", message: "Preparing an email draft..." });
    window.setTimeout(() => {
      window.location.href = "mailto:" + contactInfo.email + "?subject=" + subject + "&body=" + body;
      setIsSubmitting(false);
      setStatus({ type: "info", message: "If your email app opened, review the draft and press Send. Your enquiry has not been sent until you do." });
    }, 250);
  }
  function continueOnWhatsApp() {
    if (!formRef.current) return;
    const values = validate(formRef.current);
    if (!values) return;
    const number = contactInfo.whatsapp.replace(/\D/g, "");
    const message = "Hello F.O. Digital Studio, I would like to discuss a project.\n\n" + createMessage(values);
    window.open("https://wa.me/" + number + "?text=" + encodeURIComponent(message), "_blank", "noopener,noreferrer");
    setStatus({ type: "info", message: "WhatsApp opened with your enquiry. Review the message and press Send there; it has not been sent automatically." });
  }
  function fieldProps(name) { return { "aria-invalid": errors[name] ? "true" : "false", "aria-describedby": errors[name] ? name + "-error" : undefined }; }

  return (
    <form ref={formRef} className="studio-quote-form studio-quote-form-complete" onSubmit={prepareEmail} noValidate aria-busy={isSubmitting}>
      <div className="studio-form-row">
        <label htmlFor="quote-name">Full Name <span aria-hidden="true">*</span><input id="quote-name" name="name" autoComplete="name" maxLength={100} required {...fieldProps("name")} placeholder="Your full name"/><FieldError id="name-error" message={errors.name}/></label>
        <label htmlFor="quote-email">Email Address <span aria-hidden="true">*</span><input id="quote-email" name="email" type="email" autoComplete="email" maxLength={254} required {...fieldProps("email")} placeholder="you@example.com"/><FieldError id="email-error" message={errors.email}/></label>
      </div>
      <div className="studio-form-row">
        <label htmlFor="quote-phone">Phone / WhatsApp Number <span aria-hidden="true">*</span><input id="quote-phone" name="phone" type="tel" autoComplete="tel" maxLength={40} required {...fieldProps("phone")} placeholder="Your contact number"/><FieldError id="phone-error" message={errors.phone}/></label>
        <label htmlFor="quote-service">Service Required <span aria-hidden="true">*</span><select id="quote-service" name="service" value={selectedService} onChange={(event) => setSelectedService(event.target.value)} required {...fieldProps("service")}><option value="" disabled>Select a service</option>{services.map((service) => <option key={service} value={service}>{service}</option>)}</select><FieldError id="service-error" message={errors.service}/></label>
      </div>
      <label htmlFor="quote-title">Project Title <span aria-hidden="true">*</span><input id="quote-title" name="title" maxLength={160} required {...fieldProps("title")} placeholder="A short name for your project"/><FieldError id="title-error" message={errors.title}/></label>
      <label htmlFor="quote-description">Project Description <span aria-hidden="true">*</span><textarea id="quote-description" name="description" rows="6" maxLength={2500} required {...fieldProps("description")} placeholder="What would you like to build, improve, or achieve?"/><FieldError id="description-error" message={errors.description}/></label>
      <div className="studio-form-row">
        <label htmlFor="quote-budget">Estimated Budget <span className="studio-field-optional">Optional</span><input id="quote-budget" name="budget" maxLength={100} placeholder="Your estimated budget"/></label>
        <label htmlFor="quote-date">Preferred Completion Date <span className="studio-field-optional">Optional</span><input id="quote-date" name="date" type="date"/></label>
      </div>
      <div className="studio-quote-actions">
        <button className="studio-button" type="submit" disabled={isSubmitting}>{isSubmitting ? "Opening Email..." : "Prepare Email Request"}<span aria-hidden="true">&rarr;</span></button>
        <button className="studio-button studio-button-outline" type="button" onClick={continueOnWhatsApp} disabled={isSubmitting}>Continue on WhatsApp</button>
      </div>
      <p className={"studio-form-note " + (status.type ? "is-" + status.type : "")} role="status" aria-live="polite">{status.message || "Choose email or WhatsApp to prepare your enquiry. Review it and press Send in that app; this website does not submit it automatically."}</p>
    </form>
  );
}

"use client";

import { useState } from "react";
import { contactInfo } from "@/app/siteConfig";

function FieldError({ id, message }) {
  return message ? <span className="studio-field-error" id={id}>{message}</span> : null;
}

export default function ContactForm() {
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState({ type: "", message: "" });
  const [isPreparing, setIsPreparing] = useState(false);

  function submitEnquiry(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const values = {
      name: String(data.get("name") || "").trim(),
      email: String(data.get("email") || "").trim(),
      subject: String(data.get("subject") || "").trim(),
      message: String(data.get("message") || "").trim(),
    };
    const nextErrors = {};
    if (!values.name) nextErrors.name = "Enter your full name.";
    if (!values.email) nextErrors.email = "Enter your email address.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) nextErrors.email = "Enter a valid email address, such as name@example.com.";
    if (!values.subject) nextErrors.subject = "Enter a subject for your enquiry.";
    if (!values.message) nextErrors.message = "Write a message before continuing.";
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length) {
      setStatus({ type: "error", message: "Please correct the highlighted fields before continuing." });
      form.elements.namedItem(Object.keys(nextErrors)[0])?.focus();
      return;
    }

    const body = [
      "Name: " + values.name,
      "Email: " + values.email,
      "",
      "Message:",
      values.message,
    ].join("\n");
    const subject = encodeURIComponent(values.subject);
    const encodedBody = encodeURIComponent(body);
    setIsPreparing(true);
    setStatus({ type: "info", message: "Preparing an email draft..." });
    window.setTimeout(() => {
      window.location.href = "mailto:" + contactInfo.email + "?subject=" + subject + "&body=" + encodedBody;
      setIsPreparing(false);
      setStatus({ type: "info", message: "If your email app opened, review the draft and press Send. Your message has not been sent until you do." });
    }, 250);
  }

  function fieldProps(name) {
    return {
      "aria-invalid": errors[name] ? "true" : "false",
      "aria-describedby": errors[name] ? name + "-error" : undefined,
    };
  }

  return (
    <form className="studio-quote-form studio-contact-form" onSubmit={submitEnquiry} noValidate aria-busy={isPreparing}>
      <label htmlFor="contact-name">Full name <span aria-hidden="true">*</span>
        <input id="contact-name" name="name" autoComplete="name" maxLength={100} required {...fieldProps("name")} placeholder="Your full name"/>
        <FieldError id="name-error" message={errors.name}/>
      </label>
      <label htmlFor="contact-email">Email address <span aria-hidden="true">*</span>
        <input id="contact-email" name="email" type="email" autoComplete="email" maxLength={254} required {...fieldProps("email")} placeholder="you@example.com"/>
        <FieldError id="email-error" message={errors.email}/>
      </label>
      <label htmlFor="contact-subject">Subject <span aria-hidden="true">*</span>
        <input id="contact-subject" name="subject" maxLength={160} required {...fieldProps("subject")} placeholder="What is your enquiry about?"/>
        <FieldError id="subject-error" message={errors.subject}/>
      </label>
      <label htmlFor="contact-message">Message <span aria-hidden="true">*</span>
        <textarea id="contact-message" name="message" rows="6" maxLength={3000} required {...fieldProps("message")} placeholder="Write your message here..."/>
        <FieldError id="message-error" message={errors.message}/>
      </label>
      <button className="studio-button" type="submit" disabled={isPreparing}>
        {isPreparing ? "Preparing Email..." : "Prepare Email"}<span aria-hidden="true">&rarr;</span>
      </button>
      <p className={"studio-form-note " + (status.type ? "is-" + status.type : "")} role="status" aria-live="polite">
        {status.message || "This form prepares an email for you to review. It is sent only when you press Send in your email app."}
      </p>
    </form>
  );
}

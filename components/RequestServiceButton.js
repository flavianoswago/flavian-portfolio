"use client";

export default function RequestServiceButton({ service }) {
  function selectService() {
    window.dispatchEvent(new CustomEvent("studio:request-service", { detail: service }));
  }

  return (
    <a className="studio-button studio-service-request" href="#quote" onClick={selectService}>
      Request This Service <span aria-hidden="true">↗</span>
    </a>
  );
}

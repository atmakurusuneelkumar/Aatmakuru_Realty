// Update these details before launch.
const SITE_CONFIG = {
  whatsappNumber: "919848040539", // digits only, include country code
  businessName: "Aatmakuru Realty™"
};

document.getElementById("year").textContent = new Date().getFullYear();

const navToggle = document.querySelector(".nav-toggle");
const nav = document.querySelector(".nav");
if (navToggle && nav) {
  navToggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
    navToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  });
  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("is-open");
      navToggle.setAttribute("aria-expanded", "false");
      navToggle.setAttribute("aria-label", "Open navigation");
    });
  });
}

// The form deliberately opens WhatsApp; it does not claim to submit to a server.
const enquiryForm = document.getElementById("enquiry-form");
if (enquiryForm) {
  enquiryForm.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!enquiryForm.reportValidity()) return;

    const data = new FormData(enquiryForm);
    const lines = [
      `Hello ${SITE_CONFIG.businessName},`,
      "",
      `Name: ${data.get("name")}`,
      `Phone: ${data.get("phone")}`,
      `Email: ${data.get("email") || "Not provided"}`,
      `Requirement: ${data.get("interest")}`,
      `Message: ${data.get("message") || "Please contact me."}`
    ];
    const message = encodeURIComponent(lines.join("\n"));
    const url = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${message}`;
    const status = document.getElementById("form-status");
    if (status) status.textContent = "Opening WhatsApp with your enquiry details…";
    window.open(url, "_blank", "noopener,noreferrer");
  });
}

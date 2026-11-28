// Mobile menu
const toggle = document.querySelector(".nav__toggle");
const links = document.getElementById("nav-links");
if (toggle && links) {
  toggle.addEventListener("click", () => {
    const open = links.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(open));
  });
  links.addEventListener("click", (e) => {
    if (e.target.closest("a")) {
      links.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
    }
  });
}

// Footer year
const year = document.getElementById("year");
if (year) year.textContent = String(new Date().getFullYear());

// Enquiry form: prepare the customer's details in WhatsApp (no Netlify Forms needed)
const form = document.querySelector('form[name="enquiry"]');
if (form) {
  const status = form.querySelector(".form__status");
  const button = form.querySelector('button[type="submit"]');
  const whatsappNumber = "917354219291"; // K K COMPUTERS WhatsApp number, international format

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;

    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const phone = String(data.get("phone") || "").trim();
    const service = String(data.get("service") || "").trim();
    const eventDate = String(data.get("event_date") || "").trim();
    const message = String(data.get("message") || "").trim();

    const lines = [
      "नमस्ते K K COMPUTERS, मुझे आपकी सेवा के बारे में पूछताछ करनी है।",
      "",
      `नाम: ${name}`,
      `मोबाइल नंबर: ${phone}`,
      `सेवा: ${service}`,
      eventDate ? `कार्यक्रम की तारीख: ${eventDate}` : "",
      message ? `विवरण: ${message}` : "",
      "",
      "कृपया मुझे जानकारी दें।"
    ].filter(Boolean);

    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(lines.join("\n"))}`;
    const whatsappWindow = window.open(whatsappUrl, "_blank");
    if (whatsappWindow) {
      whatsappWindow.opener = null;
      status.className = "form__status is-ok";
      status.textContent = "WhatsApp खुल गया है। कृपया वहाँ Send दबाकर पूछताछ भेजें। / WhatsApp opened — press Send to submit.";
    } else {
      window.location.assign(whatsappUrl);
    }
  });
}

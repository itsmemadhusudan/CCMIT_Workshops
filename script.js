const WHATSAPP_NUMBER = "";

const form = document.querySelector("#contact-form");
const thanks = document.querySelector("#form-thanks");
const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector("#site-nav");
const year = document.querySelector("#year");
const whatsappLink = document.querySelector("#whatsapp-link");

if (year) year.textContent = new Date().getFullYear();

if (WHATSAPP_NUMBER && whatsappLink) {
  const text = encodeURIComponent("Hi Aashraya, I found your CCMIT portfolio.");
  whatsappLink.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${text}`;
}

navToggle?.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", String(open));
  navToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
});

navLinks?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    navToggle?.setAttribute("aria-expanded", "false");
    navToggle?.setAttribute("aria-label", "Open menu");
  });
});

const checks = {
  name(value) {
    if (!value.trim()) return "Please enter your name.";
    if (value.trim().length < 2) return "Name should be at least 2 characters.";
    return "";
  },
  email(value) {
    if (!value.trim()) return "Please enter your email.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())) {
      return "Please enter a valid email address.";
    }
    return "";
  },
  subject(value) {
    if (!value.trim()) return "Please enter a subject.";
    if (value.trim().length < 3) return "Subject should be at least 3 characters.";
    return "";
  },
  message(value) {
    if (!value.trim()) return "Please enter a message.";
    if (value.trim().length < 10) return "Message should be at least 10 characters.";
    return "";
  },
};

function showError(input, message) {
  const slot = form.querySelector(`[data-error-for="${input.name}"]`);
  input.classList.toggle("invalid", Boolean(message));
  input.setAttribute("aria-invalid", message ? "true" : "false");
  if (slot) slot.textContent = message;
}

form?.addEventListener("submit", (event) => {
  event.preventDefault();
  thanks.hidden = true;

  let firstInvalid = null;
  Object.keys(checks).forEach((name) => {
    const input = form.elements[name];
    const message = checks[name](input.value);
    showError(input, message);
    if (message && !firstInvalid) firstInvalid = input;
  });

  if (firstInvalid) {
    firstInvalid.focus();
    return;
  }

  const name = form.elements.name.value.trim();
  const email = form.elements.email.value.trim();
  const subject = form.elements.subject.value.trim();
  const message = form.elements.message.value.trim();
  const body = encodeURIComponent(`${message}\n\nFrom: ${name} <${email}>`);
  window.location.href = `mailto:ashrayastha11@gmail.com?subject=${encodeURIComponent(subject)}&body=${body}`;

  form.reset();
  Object.keys(checks).forEach((key) => showError(form.elements[key], ""));
  thanks.hidden = false;
});

form?.addEventListener("input", (event) => {
  const input = event.target;
  if (!checks[input.name] || !input.classList.contains("invalid")) return;
  showError(input, checks[input.name](input.value));
});

document.querySelectorAll("[data-year]").forEach(el => el.textContent = new Date().getFullYear());
const toggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
if (toggle && nav) toggle.addEventListener("click", () => { nav.classList.toggle("open"); toggle.setAttribute("aria-expanded", nav.classList.contains("open") ? "true" : "false"); });
const form = document.getElementById("feedback-form");
if (form) form.addEventListener("submit", event => {
  event.preventDefault();
  const name = document.getElementById("name").value.trim();
  const kind = document.getElementById("kind").value;
  const message = document.getElementById("message").value.trim();
  const subject = encodeURIComponent("NovaMind website feedback: " + kind);
  const body = encodeURIComponent("Name: " + (name || "Not provided") + "\nType: " + kind + "\n\n" + message);
  const url = "https://github.com/khan313-sudo/novamind-public-website/issues/new?title=" + subject + "&body=" + body;
  document.getElementById("form-status").textContent = "A prefilled GitHub issue is opening. Review it and submit it yourself; GitHub sign-in may be required.";
  window.open(url, "_blank", "noopener,noreferrer");
});

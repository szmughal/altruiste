// Mobile Navigation Toggle
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("open");
  });
  navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => navLinks.classList.remove("open"));
  });
}

// Wholesale Inquiry -> Direct WhatsApp Dispatch
const wholesaleForm = document.getElementById("wholesaleForm");
if (wholesaleForm) {
  wholesaleForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("wName").value.trim();
    const phone = document.getElementById("wPhone").value.trim();
    const area = document.getElementById("wArea").value.trim();
    const pack = document.getElementById("wPack").value;

    const msg =
      `Assalam o Alaikum Altruiste Sales Team,%0A%0A` +
      `*Wholesale Inquiry (altruisteco.com)*%0A` +
      `Name/Shop: ${encodeURIComponent(name)}%0A` +
      `Phone: ${encodeURIComponent(phone)}%0A` +
      `Karachi Area: ${encodeURIComponent(area)}%0A` +
      `Pack Interest: ${encodeURIComponent(pack)}%0A%0A` +
      `Please share wholesale rates and delivery details.`;

    window.open(`https://wa.me/923333415230?text=${msg}`, "_blank", "noopener");
  });
}

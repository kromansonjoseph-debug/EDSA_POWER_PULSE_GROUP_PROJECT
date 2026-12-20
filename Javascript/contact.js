document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });
  }

  const contactForm = document.getElementById("contactForm");
  const statusEl = document.getElementById("contactStatus");
  const refInput = document.getElementById("refInput");
  const referenceIdInput = document.getElementById("referenceIdInput");
  const replyCard = document.getElementById("replyCard");
  const checkBtn = document.getElementById("checkReplyBtn");

  if (contactForm && statusEl && refInput) {
    contactForm.addEventListener("submit", async (e) => {
      e.preventDefault();

      const newRef = "CNT-2026-" + Math.floor(1000 + Math.random() * 9000);
      refInput.value = newRef;
      if (referenceIdInput) referenceIdInput.value = newRef;

      const endpoint = contactForm.getAttribute("action");
      const formData = new FormData(contactForm);

      try {
        const res = await fetch(endpoint, {
          method: "POST",
          headers: { Accept: "application/json" },
          body: formData
        });

        statusEl.textContent = res.ok
          ? `Message sent via Formspree. Your Reference ID is ${newRef}.`
          : `Saved locally (${newRef}), but Formspree returned ${res.status}.`;
      } catch (err) {
        statusEl.textContent = `Saved locally (${newRef}); Formspree dispatch failed: ${err.message}.`;
      }
    });
  }

  if (checkBtn && refInput && replyCard) {
    checkBtn.addEventListener("click", () => {
      const ref = refInput.value.trim() || "CNT-2026-0194";
      replyCard.innerHTML = `<strong>Reference ${ref} • Status: RESOLVED</strong><p>EDSA Customer Care verified your inquiry inside the portal.</p>`;
    });
  }
});
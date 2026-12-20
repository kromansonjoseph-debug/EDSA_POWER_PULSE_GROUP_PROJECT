document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });
  }

  const outageForm = document.getElementById("outageForm");
  const ticketBox = document.getElementById("ticketBox");
  if (outageForm && ticketBox) {
    outageForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const zone = document.getElementById("meterZone").value.trim();
      const msg = document.getElementById("outageMsg").value.trim();
      const ticketId = "#PP-2026-" + Math.floor(1000 + Math.random() * 9000);
      ticketBox.innerHTML = `
        <strong>Ticket ${ticketId} • Status: Logged In-Site</strong>
        <p>Zone: ${zone}</p>
        <p>You: ${msg}</p>
        <div class="reply-box"><strong>EDSA Control Desk:</strong> Inquiry queued for dispatch verification.</div>
      `;
    });
  }

  const bindCounter = (btnId, countId) => {
    const btn = document.getElementById(btnId);
    const countEl = document.getElementById(countId);
    if (btn && countEl) {
      btn.addEventListener("click", () => {
        countEl.textContent = String(parseInt(countEl.textContent, 10) + 1);
      });
    }
  };
  bindCounter("confirmFault1", "faultCount1");
  bindCounter("confirmFault2", "faultCount2");

  const bookBtn = document.getElementById("bookCheckupBtn");
  const statusEl = document.getElementById("checkupStatus");
  if (bookBtn && statusEl) {
    bookBtn.addEventListener("click", () => statusEl.classList.remove("hidden"));
  }
});
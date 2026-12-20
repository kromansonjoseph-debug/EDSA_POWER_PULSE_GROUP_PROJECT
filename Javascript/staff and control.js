document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });
  }

  const auditList = document.getElementById("auditList");
  const broadcastForm = document.getElementById("broadcastForm");
  const surgeBtn = document.getElementById("surgeBtn");
  const statusEl = document.getElementById("broadcastStatus");

  const appendAudit = (entry) => {
    if (!auditList) return;
    const now = new Date().toISOString().slice(11, 19) + " GMT";
    const li = document.createElement("li");
    li.textContent = `[${now}] ${entry}`;
    auditList.prepend(li);
  };

  if (broadcastForm) {
    broadcastForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const feeder = document.getElementById("targetFeeder").value.trim();
      const type = document.getElementById("alertType").value.trim();
      appendAudit(`OP_KROMA_04 (Grid Dispatcher) -> Broadcast ${type} on ${feeder}`);
      if (statusEl) statusEl.textContent = `Broadcast published for ${feeder}.`;
    });
  }

  if (surgeBtn) {
    surgeBtn.addEventListener("click", () => {
      const feeder = document.getElementById("targetFeeder").value.trim();
      appendAudit(`SYS_GUARD -> Armed 2-Min Surge Guard on ${feeder}`);
      if (statusEl) statusEl.textContent = `2-Minute Surge Guard sent to ${feeder}.`;
    });
  }

  document.querySelectorAll(".reply-ticket").forEach((btn) => {
    btn.addEventListener("click", () => {
      const ticket = btn.dataset.ticket || "Ticket";
      appendAudit(`OP_KROMA_04 -> Posted in-site reply for ${ticket}`);
      btn.textContent = "Replied In-Site ✓";
    });
  });
});
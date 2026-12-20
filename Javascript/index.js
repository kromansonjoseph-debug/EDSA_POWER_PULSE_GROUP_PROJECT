document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });
  }

  const feeders = {
    wilberforce: { name: "Wilberforce Hill Station Feeder", id: "WBH-003", status: "POWER ACTIVE", window: "18:00 – 00:00 (3 hrs remaining)", voltage: "STABLE (2-Min Surge Guard Armed)" },
    lumley: { name: "Lumley & Aberdeen Feeder", id: "LMA-007", status: "15-MIN WARNING", window: "12:00 – 13:45 GMT", voltage: "PRE-OUTAGE ALERT — Unplug sensitive appliances" },
    "congo cross": { name: "Congo Cross / Kingtom Feeder", id: "CCX-002", status: "POWER ACTIVE", window: "17:00 – 23:00 GMT", voltage: "STABLE (2-Min Surge Guard Armed)" },
    kissy: { name: "Kissy / Wellington Feeder", id: "KSY-012", status: "RATIONING ACTIVE", window: "20:00 – 02:00 GMT", voltage: "SCHEDULED ROTATION" }
  };

  const form = document.getElementById("statusSearchForm");
  const input = document.getElementById("feederInput");
  const feedback = document.getElementById("searchFeedback");
  const card = document.getElementById("activeFeederCard");

  if (form && input && card) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const query = input.value.trim().toLowerCase();
      if (!query) {
        feedback.textContent = "Please enter a street or feeder name.";
        return;
      }
      const matchKey = Object.keys(feeders).find((key) => query.includes(key));
      if (matchKey) {
        const f = feeders[matchKey];
        feedback.textContent = `Showing live status for ${f.name}.`;
        card.innerHTML = `
          <span class="status-pill status-active">${f.status}</span>
          <h2>${f.name}</h2>
          <p class="meta">Feeder ID: ${f.id} | Last Verified: just now</p>
          <div class="status-details">
            <p><strong>Supply Window:</strong> ${f.window}</p>
            <p><strong>Voltage State:</strong> ${f.voltage}</p>
          </div>
        `;
      } else {
        feedback.textContent = `No exact match for "${input.value.trim()}". Try Wilberforce, Lumley, Congo Cross, or Kissy.`;
      }
    });
  }
});
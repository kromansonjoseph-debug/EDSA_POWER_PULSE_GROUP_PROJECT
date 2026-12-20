document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });
  }

  const form = document.getElementById("splitterForm");
  const totalInput = document.getElementById("totalAmount");
  const countSelect = document.getElementById("householdCount");
  const list = document.getElementById("breakdownList");
  const totalText = document.getElementById("totalAllocated");

  if (form && totalInput && countSelect && list && totalText) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const total = Math.max(0, parseFloat(totalInput.value) || 0);
      const count = parseInt(countSelect.value, 10) || 1;
      const share = (total / count).toFixed(2);
      const labels = ["A", "B", "C", "D", "E", "F"];

      list.innerHTML = "";
      for (let i = 0; i < count; i++) {
        const li = document.createElement("li");
        const status = i < Math.ceil(count / 2) ? "Paid" : "Pending";
        li.innerHTML = `Household ${labels[i] || i + 1}: <strong>${share} SLE</strong> (${status})`;
        list.appendChild(li);
      }
      totalText.textContent = `Total Allocated: ${total.toFixed(2)} SLE / ${total.toFixed(2)} SLE`;
    });
  }
});
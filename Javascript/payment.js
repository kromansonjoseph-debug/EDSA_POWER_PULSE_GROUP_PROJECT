document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });
  }

  let selectedMethod = "Orange Money";
  const paymentMethodInput = document.getElementById("paymentMethodInput");
  const methodButtons = document.querySelectorAll(".method-btn");
  methodButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      methodButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      selectedMethod = btn.dataset.method || "Orange Money";
      if (paymentMethodInput) paymentMethodInput.value = selectedMethod;
    });
  });

  const form = document.getElementById("paymentForm");
  const historyList = document.getElementById("historyList");
  const toggleBtn = document.getElementById("toggleHistoryBtn");
  const sandboxToggle = document.getElementById("sandboxApiToggle");
  const proxyInput = document.getElementById("sandboxProxyUrl");
  const formspreeStatus = document.getElementById("formspreeStatus");

  if (toggleBtn && historyList) {
    toggleBtn.addEventListener("click", () => historyList.classList.toggle("hidden"));
  }

  const saveReceipt = ({ meter, amount, method, orderId, payToken, sourceLabel }) => {
    const units = (Number(amount) * 0.4736).toFixed(1);
    const receiptId = "RCP-2026-" + Math.floor(10000 + Math.random() * 90000);
    const token = Array.from({ length: 5 }, () => Math.floor(1000 + Math.random() * 9000)).join(" - ");

    const orderIdInput = document.getElementById("orderIdInput");
    const stsTokenInput = document.getElementById("stsTokenInput");
    const receiptIdInput = document.getElementById("receiptIdInput");
    if (orderIdInput) orderIdInput.value = orderId;
    if (stsTokenInput) stsTokenInput.value = token;
    if (receiptIdInput) receiptIdInput.value = receiptId;

    document.getElementById("vaultMeta").textContent =
      `Meter: ${meter} | Paid: ${Number(amount).toFixed(2)} SLE via ${method} (${sourceLabel})`;
    document.getElementById("stsTokenBox").textContent = token;
    document.getElementById("receiptMeta").innerHTML =
      `Receipt ID: ${receiptId} • Order: ${orderId} • Token Ref: ${payToken}<br>` +
      `Status: VERIFIED IN-SITE • Units Credited: ${units} kWh`;

    if (historyList) {
      const li = document.createElement("li");
      li.textContent = `${receiptId} — ${Number(amount).toFixed(2)} SLE (${method} · ${sourceLabel})`;
      historyList.prepend(li);
    }

    return { receiptId, token };
  };

  const dispatchToFormspree = async (endpoint, payload) => {
    if (!endpoint) return;
    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: JSON.stringify(payload)
      });
      if (formspreeStatus) {
        formspreeStatus.textContent = res.ok
          ? "Receipt saved in Vault and dispatched to Formspree."
          : `Receipt saved in Vault (Formspree returned ${res.status}).`;
      }
    } catch (err) {
      if (formspreeStatus) {
        formspreeStatus.textContent = `Receipt saved in Vault (Formspree offline: ${err.message}).`;
      }
    }
  };

  if (form) {
    form.addEventListener("submit", async (e) => {
      e.preventDefault();

      const meter = document.getElementById("meterNumber").value.trim() || "04-2198-4410-9";
      const amount = parseFloat(document.getElementById("topupAmount").value) || 0;
      const walletRef = document.getElementById("walletRef").value.trim();
      const orderId = "ORD-EDSA-" + Date.now();
      const useSandboxApi = Boolean(sandboxToggle && sandboxToggle.checked);
      const proxyUrl = proxyInput ? proxyInput.value.trim() : "";
      const endpoint = form.getAttribute("action");

      let payToken = "SIM-" + Math.random().toString(36).slice(2, 10).toUpperCase();
      let sourceLabel = selectedMethod === "Orange Money" ? "Local Sandbox Sim" : "Portal Demo";

      if (selectedMethod === "Orange Money" && useSandboxApi && proxyUrl) {
        try {
          const response = await fetch(proxyUrl, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              order_id: orderId,
              amount,
              currency: "OUV",
              meter_number: meter,
              wallet_ref: walletRef
            })
          });

          if (!response.ok) {
            throw new Error(`Sandbox proxy returned ${response.status}`);
          }

          const data = await response.json();
          payToken = data.pay_token || "SANDBOX-TOKEN";
          sourceLabel = "Orange Sandbox API";

          if (data.payment_url) {
            window.open(data.payment_url, "_blank", "noopener,noreferrer");
          }
        } catch (err) {
          document.getElementById("receiptMeta").textContent =
            `Sandbox API unavailable (${err.message}). Falling back to local sandbox simulation.`;
        }
      }

      const { receiptId, token } = saveReceipt({
        meter,
        amount,
        method: selectedMethod,
        orderId,
        payToken,
        sourceLabel
      });

      await dispatchToFormspree(endpoint, {
        payment_method: selectedMethod,
        meter_number: meter,
        topup_amount_sle: Number(amount).toFixed(2),
        wallet_ref: walletRef,
        order_id: orderId,
        receipt_id: receiptId,
        pay_token: payToken,
        sts_token: token,
        source: sourceLabel
      });
    });
  }
});
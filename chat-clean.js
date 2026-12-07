(function () {
  const ADMIN_EMAIL = "gameceo53@gmail.com";
  const WALLET_ADDR = "0x594e3327717efECB8A96E747fC714bCAE4D71Dc5";
  let welcomeShown = false;

  function isAdmin() {
    const u = typeof auth !== "undefined" && auth ? auth.currentUser : null;
    return Boolean(u && u.email && u.email.toLowerCase() === ADMIN_EMAIL.toLowerCase());
  }

  function syncRoleRow() {
    const row = document.getElementById("chatSenderSwitchRow");
    if (!row) return;
    if (isAdmin()) {
      row.classList.remove("hidden");
      row.classList.add("flex");
    } else {
      row.classList.add("hidden");
      row.classList.remove("flex");
      if (typeof setChatSenderRole === "function") setChatSenderRole("buyer");
    }
  }

  function getSmartReply(text) {
    const t = String(text || "").trim().toLowerCase();
    if (!t || t.length <= 3) return null;

    if (t.includes("price") || t.includes("$2.99") || t.includes("2.99") || t.includes("cost")) {
      return "All listed Game Accounts are $2.99 flat with 0% buyer commission and a 2-Day Hold.";
    }
    if (t.includes("wallet") || t.includes("payment") || t.includes("pay") || t.includes("crypto") || t.includes("usdt")) {
      return "Payments go through our checkout flow or wallet " + WALLET_ADDR + " with a 2-Day Hold.";
    }
    if (t.includes("commission") || t.includes("0%") || t.includes("fee")) {
      return "Buyers pay 0% commission on GameVault_PCc orders.";
    }
    if (t.includes("2-day") || t.includes("2 day") || t.includes("hold") || t.includes("refund")) {
      return "Orders include a 2-Day Hold. Ask here in live chat if you need support.";
    }
    return null;
  }

  window.gvCleanChat = { isAdmin, syncRoleRow, getSmartReply, showWelcomeOnce(fn) {
    if (welcomeShown) return;
    welcomeShown = true;
    if (typeof fn === "function") {
      fn("Welcome to GameVault_PCc Live Chat. Ask about $2.99 pricing, 0% commission, payment/wallet, or the 2-Day Hold.");
    }
  }};

  setInterval(syncRoleRow, 1000);
  document.addEventListener("DOMContentLoaded", syncRoleRow);
})();

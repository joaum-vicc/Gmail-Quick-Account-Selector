const COLORS = ["#d93025", "#e8710a", "#188038", "#1a73e8", "#9334e6", "#d01884", "#007b83", "#5f6368"];

function colorFor(text) {
  let h = 0;
  for (const c of text) h = (h * 31 + c.charCodeAt(0)) >>> 0;
  return COLORS[h % COLORS.length];
}

function makeAvatar(account) {
  if (account.photo) {
    const img = document.createElement("img");
    img.className = "avatar";
    img.src = account.photo;
    img.alt = "";
    return img;
  }
  const div = document.createElement("div");
  div.className = "avatar";
  div.style.background = colorFor(account.email);
  div.textContent = (account.name || account.email)[0].toUpperCase();
  return div;
}

async function loadAccounts() {
  const { accounts } = await chrome.storage.local.get("accounts");
  return accounts || [];
}

function saveAccounts(accounts) {
  return chrome.storage.local.set({ accounts });
}

(async () => {
  const grid = document.getElementById("grid");
  const accounts = await loadAccounts();

  if (accounts.length === 0) {
    grid.innerHTML = '<p class="msg">Nenhuma conta cadastrada ainda. Clique em "Gerenciar contas" abaixo.</p>';
    return;
  }

  accounts.forEach((acc) => {
    const a = document.createElement("a");
    a.className = "card";
    a.href = "https://mail.google.com/mail/?authuser=" + encodeURIComponent(acc.email);
    a.appendChild(makeAvatar(acc));

    const name = document.createElement("div");
    name.className = "name";
    name.textContent = acc.name || acc.email.split("@")[0];
    const email = document.createElement("div");
    email.className = "email";
    email.textContent = acc.email;

    a.append(name, email);
    grid.appendChild(a);
  });
})();

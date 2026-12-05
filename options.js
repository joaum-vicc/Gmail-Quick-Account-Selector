const $ = (id) => document.getElementById(id);

// Reduz a foto para 128x128 (recorte central) e guarda como texto
function resizePhoto(file) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      const size = 128;
      const canvas = document.createElement("canvas");
      canvas.width = canvas.height = size;
      const side = Math.min(img.width, img.height);
      const sx = (img.width - side) / 2;
      const sy = (img.height - side) / 2;
      canvas.getContext("2d").drawImage(img, sx, sy, side, side, 0, 0, size, size);
      resolve(canvas.toDataURL("image/jpeg", 0.85));
    };
    img.onerror = reject;
    img.src = URL.createObjectURL(file);
  });
}

async function render() {
  const list = $("list");
  list.innerHTML = "";
  const accounts = await loadAccounts();

  if (accounts.length === 0) {
    list.innerHTML = '<p class="msg">Nenhuma conta ainda.</p>';
    return;
  }

  accounts.forEach((acc, i) => {
    const row = document.createElement("div");
    row.className = "row";
    row.appendChild(makeAvatar(acc));

    const info = document.createElement("div");
    info.className = "info";
    const name = document.createElement("div");
    name.className = "name";
    name.textContent = acc.name || acc.email.split("@")[0];
    const email = document.createElement("div");
    email.className = "email";
    email.textContent = acc.email;
    info.append(name, email);

    const del = document.createElement("button");
    del.className = "danger";
    del.textContent = "Remover";
    del.onclick = async () => {
      const current = await loadAccounts();
      current.splice(i, 1);
      await saveAccounts(current);
      render();
    };

    row.append(info, del);
    list.appendChild(row);
  });
}

$("add").onclick = async () => {
  const status = $("status");
  const email = $("email").value.trim().toLowerCase();
  const name = $("name").value.trim();
  const file = $("photo").files[0];

  if (!email || !email.includes("@")) {
    status.textContent = "Digite um e-mail válido.";
    return;
  }

  const accounts = await loadAccounts();
  if (accounts.some((a) => a.email === email)) {
    status.textContent = "Essa conta já está cadastrada.";
    return;
  }

  let photo = null;
  if (file) {
    try { photo = await resizePhoto(file); }
    catch { status.textContent = "Não consegui ler essa imagem."; return; }
  }

  accounts.push({ email, name, photo });
  await saveAccounts(accounts);
  $("email").value = $("name").value = $("photo").value = "";
  status.textContent = "Conta adicionada!";
  render();
};

render();

# Gmail Quick Account Selector

Extensão para Chrome/Brave que mostra uma tela de escolha de conta sempre que você abre o Gmail
(`mail.google.com`), em vez de entrar direto na última conta usada.

## Como funciona

- O `background.js` observa quando você abre o Gmail digitando o endereço, por favorito ou pela barra de endereço, e redireciona para a página `chooser.html` da extensão. Cliques em links (como links de e-mails) não são afetados.
- Você cadastra suas contas na página de opções (e-mail, nome e foto opcionais). Os dados ficam só no seu navegador (`chrome.storage.local`).
- Ao clicar em uma conta, a extensão abre `https://mail.google.com/mail/?authuser=SEU_EMAIL`.

## Instalação (modo desenvolvedor)

1. Abra `brave://extensions` (ou `chrome://extensions`).
2. Ative o **Modo do desenvolvedor**.
3. Clique em **Carregar sem compactação** e selecione esta pasta.
4. Cadastre suas contas na página que abrir.

## Observações

- Você precisa já estar logado nas contas no navegador. A extensão só escolhe qual abrir.
- Links clicados em outras páginas ou em e-mails abrem o Gmail normalmente, sem a tela de escolha.
- O link "Abrir Gmail normalmente" na tela de escolha é uma saída de emergência.

## Licença

MIT

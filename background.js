// Clicar no ícone da extensão abre a página de gerenciar contas
chrome.action.onClicked.addListener(() => chrome.runtime.openOptionsPage());

// Na primeira instalação, já abre a página para cadastrar as contas
chrome.runtime.onInstalled.addListener((details) => {
  if (details.reason === "install") chrome.runtime.openOptionsPage();
});

// Formas de abrir uma página que contam como "abri o Gmail de propósito":
// digitar na barra de endereço, favoritos, página inicial, etc.
// Clicar em link ("link") fica de fora, assim o cartão da tela de escolha
// e os links de e-mail funcionam normalmente.
const OPENED_ON_PURPOSE = [
  "typed",
  "generated",
  "auto_bookmark",
  "start_page",
  "keyword",
  "keyword_generated",
];

// Só a caixa de entrada "pura": /mail, /mail/ ou /mail/u/N/ (o #inbox não conta)
function isGmailHome(urlString) {
  const url = new URL(urlString);
  return (
    url.hostname === "mail.google.com" &&
    /^\/mail(\/u\/\d+)?\/?$/.test(url.pathname)
  );
}

chrome.webNavigation.onCommitted.addListener((details) => {
  if (details.frameId !== 0) return; // só a página principal
  if (!OPENED_ON_PURPOSE.includes(details.transitionType)) return;
  if (!isGmailHome(details.url)) return;

  chrome.tabs.update(details.tabId, {
    url: chrome.runtime.getURL("chooser.html"),
  });
});

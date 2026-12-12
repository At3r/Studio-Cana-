const pages = [
  ["Início","index.html"],["Nutrição","nutricao.html"],["IMC","imc.html"],["Loja","loja.html"],
  ["Entrar","login.html"],["Sugestões","sugestoes.html"],["Chat","chat.html"],["Novidades","novidades.html"],
  ["Treinos","treinos.html"],["Agendamento","agendamento.html"],["Admin","admin.html"]
];
const currentFile = location.pathname.split("/").pop() || "index.html";
function renderShell() {
  const header = document.querySelector("[data-header]");
  if (header) {
    header.innerHTML = `<div class="container header-inner">
      <a class="brand" href="index.html"><span class="brand-mark"><img src="img/logo.webp" alt="Logo Studio Canaã"></span><span>STUDIO CANAÃ</span></a>
      <button class="menu-toggle secondary" type="button" aria-expanded="false">Menu ☰</button>
      <nav class="nav" aria-label="Navegação principal">${pages.map(([name,url]) => `<a href="${url}" class="${currentFile===url?'active':''}">${name}</a>`).join("")}</nav>
    </div>`;
    const toggle = header.querySelector(".menu-toggle");
    toggle.addEventListener("click", () => {
      const nav = header.querySelector(".nav");
      nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", nav.classList.contains("open") ? "true" : "false");
    });
  }
  const footer = document.querySelector("[data-footer]");
  if (footer) footer.innerHTML = `<div class="container footer-inner"><div><a class="brand" href="index.html"><span class="brand-mark"><img src="img/logo.webp" alt="Logo Studio Canaã"></span><span>STUDIO CANAÃ</span></a><p>Treino, constância e comunidade.</p></div><div><p>Projeto demonstrativo frontend.</p><p>Não insira senhas reais nem dados sensíveis.</p></div></div>`;
}
function readStore(key, fallback=[]) {
  try { const value = JSON.parse(localStorage.getItem(key)); return value ?? fallback; } catch { return fallback; }
}
function writeStore(key, value) { localStorage.setItem(key, JSON.stringify(value)); }
function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
}
function money(value) { return Number(value).toLocaleString("pt-BR", {style:"currency",currency:"BRL"}); }
document.addEventListener("DOMContentLoaded", renderShell);

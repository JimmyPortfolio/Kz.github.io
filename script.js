/*
  AJOUTER OU MODIFIER DES PROJETS :
  Copie un bloc dans le tableau projects ci-dessous et modifie title, description,
  tags, icon, status et link. Laisse link vide si le projet n'est pas publié.
*/
const projects = [
  {
    title: "SIO Flashcards",
    description: "Une application de révision pensée pour le BTS SIO : flashcards, matières, quiz et parcours pour progresser en informatique et cybersécurité.",
    tags: ["Application web", "BTS SIO", "Révision", "Cyber"],
    icon: "📱",
    status: "Application disponible",
    link: "https://jimmyportfolio.github.io/sio-flashcard/",
    kind: "phone",
    featured: true
  },
  {
    title: "QR Code & identité numérique",
    description: "Un QR Code qui mène vers mon espace d’identité numérique : une manière simple et rapide de retrouver ma présentation et mes informations en ligne.",
    tags: ["QR Code", "Identité numérique", "Web"],
    icon: "▦",
    status: "Projet disponible",
    link: "https://jimmyportfolio.github.io/QRCODECV/",
    kind: "qr",
    featured: false
  }
];

const grid = document.getElementById("projects-grid");
const count = document.getElementById("project-count");
count.textContent = String(projects.length).padStart(2, "0");

projects.forEach((project, index) => {
  const card = document.createElement("article");
  card.className = `project-card project-card-${project.kind}`;
  const preview = project.kind === "phone" ? `
    <div class="project-preview phone-project-preview">
      <div class="preview-top"><span>PROJECT_01</span><span class="preview-status"><i></i>APPLICATION EN LIGNE</span></div>
      <div class="phone-stage">
        <div class="mini-phone">
          <div class="mini-phone-island"></div>
          <div class="mini-phone-screen">
            <div class="mini-phone-status"><span>9:41</span><span>●●● ▰</span></div>
            <div class="mini-app-brand"><span class="mini-app-logo">⌘</span><span>SIO<span>FLASHCARDS</span></span></div>
            <div class="mini-app-greeting">Révise. Progresse.<br><b>Réussis ton BTS.</b></div>
            <div class="mini-app-tile"><span>▤</span><div><b>Mes flashcards</b><small>Apprendre à son rythme</small></div><strong>›</strong></div>
            <div class="mini-app-tile"><span>⚡</span><div><b>Quiz & défis</b><small>Teste tes connaissances</small></div><strong>›</strong></div>
            <div class="mini-app-nav"><span>⌂</span><span>▤</span><span>◎</span><span>⚙</span></div>
          </div>
        </div>
        <div class="phone-glow"></div>
        <span class="phone-float-label">APPLICATION INTERACTIVE ↗</span>
      </div>
      <div class="preview-footer"><span>CYBERLAB / MOBILE APP</span><span>↗</span></div>
    </div>` : `
    <div class="project-preview qr-project-preview">
      <div class="preview-top"><span>PROJECT_02</span><span class="preview-status"><i></i>IDENTITÉ EN LIGNE</span></div>
      <div class="qr-stage">
        <div class="qr-card-art">
          <div class="qr-code-frame">
            <img src="https://api.qrserver.com/v1/create-qr-code/?size=180x180&margin=8&data=https%3A%2F%2Fjimmyportfolio.github.io%2FQRCODECV%2F" alt="QR Code vers l’identité numérique de Jimmy" loading="lazy">
          </div>
          <span class="qr-caption">SCAN ME</span>
        </div>
        <div class="qr-copy"><span class="qr-kicker">DIGITAL IDENTITY</span><b>Une identité.<br>Un scan.</b><small>Mon profil numérique accessible en un instant.</small><span class="qr-arrow">↗</span></div>
      </div>
      <div class="preview-footer"><span>CYBERLAB / DIGITAL ID</span><span>↗</span></div>
    </div>`;
  card.innerHTML = `
    ${preview}
    <div class="project-content">
      <div class="project-meta"><span>${project.featured ? "✦ PROJET PRINCIPAL" : "PROJET PERSONNEL"}</span><span>${String(index + 1).padStart(2, "0")}</span></div>
      <h3>${escapeHTML(project.title)}</h3>
      <p>${escapeHTML(project.description)}</p>
      <div class="project-tags">${project.tags.map(tag => `<span>${escapeHTML(tag)}</span>`).join("")}</div>
      <div class="project-actions">
        ${project.kind === "phone" ? `<button class="project-link phone-launch" type="button" data-app-url="${escapeAttr(project.link)}">Essayer sur le téléphone <span>↗</span></button>` : ""}
        <a class="project-link" href="${escapeAttr(project.link)}" target="_blank" rel="noopener noreferrer">${project.kind === "qr" ? "Voir mon identité numérique" : "Ouvrir l’application"} <span>↗</span></a>
      </div>
    </div>`;
  grid.appendChild(card);
});

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({"&":"&amp;", "<":"&lt;", ">":"&gt;", "\"":"&quot;", "'":"&#39;"}[char]));
}
function escapeAttr(value) { return escapeHTML(value); }

// Aperçu intégré dans un téléphone. Le site reste accessible dans un nouvel onglet si
// l’hébergement distant interdit l’affichage dans une iframe.
const appDialog = document.getElementById("app-dialog");
const appFrame = document.getElementById("app-frame");
document.querySelectorAll(".phone-launch").forEach(button => {
  button.addEventListener("click", () => {
    appFrame.src = button.dataset.appUrl;
    if (typeof appDialog.showModal === "function") appDialog.showModal();
    else window.open(button.dataset.appUrl, "_blank", "noopener,noreferrer");
  });
});
document.querySelector(".app-dialog-close")?.addEventListener("click", () => appDialog.close());
appDialog?.addEventListener("click", event => {
  if (event.target === appDialog) appDialog.close();
});
appDialog?.addEventListener("close", () => { appFrame.src = "about:blank"; });

// Navigation active selon la section visible.
const sections = document.querySelectorAll("main section[id]");
const navLinks = document.querySelectorAll("header nav a");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navLinks.forEach(link => link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`));
      }
    });
  }, { threshold: 0.3 });
  sections.forEach(section => observer.observe(section));
}

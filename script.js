/*
  AJOUTER OU MODIFIER DES PROJETS :
  Copie un bloc dans le tableau projects ci-dessous et modifie title, description,
  tags, icon, status et link. Laisse link vide si le projet n'est pas publié.
*/
const projects = [
  {
    title: "Cyberlab by Jim",
    description: "Une application de révision informatique avec quiz, flashcards, défis CTF et exercices de code. Projet personnel pour apprendre et expérimenter.",
    tags: ["HTML", "CSS", "JavaScript", "Python"],
    icon: "⌘",
    status: "Projet personnel",
    link: "", // Mets ici le lien GitHub du projet ou du site quand il sera publié.
    featured: true
  }
  // Exemple de projet à ajouter :
  // {
  //   title: "Nom du projet",
  //   description: "Explique en quelques lignes ce que tu as créé et ce que tu as appris.",
  //   tags: ["HTML", "CSS"],
  //   icon: "</>",
  //   status: "Projet de cours",
  //   link: "https://github.com/ton-pseudo/ton-projet",
  //   featured: false
  // }
];

const grid = document.getElementById("projects-grid");
const count = document.getElementById("project-count");
count.textContent = String(projects.length).padStart(2, "0");

projects.forEach((project, index) => {
  const card = document.createElement("article");
  card.className = "project-card";
  card.innerHTML = `
    <div class="project-preview">
      <div class="preview-top"><span class="preview-label">PROJECT_${String(index + 1).padStart(2, "0")}</span><span class="preview-status"><i></i>${escapeHTML(project.status || "Projet")}</span></div>
      <div class="preview-symbol">${escapeHTML(project.icon || "⌁")}</div>
      <div class="preview-lines"><span></span><span></span><span></span></div>
      <div class="preview-footer"><span>CYBERLAB / PORTFOLIO</span><span>↗</span></div>
    </div>
    <div class="project-content"><div class="project-meta"><span>${project.featured ? "✦ PROJET PRINCIPAL" : "PROJET"}</span><span>${String(index + 1).padStart(2, "0")}</span></div><h3>${escapeHTML(project.title)}</h3><p>${escapeHTML(project.description)}</p><div class="project-tags">${(project.tags || []).map(tag => `<span>${escapeHTML(tag)}</span>`).join("")}</div>${project.link ? `<a class="project-link" href="${escapeAttr(project.link)}" target="_blank" rel="noreferrer">Voir le projet <span>↗</span></a>` : `<span class="project-link disabled">Lien à ajouter prochainement <span>⌁</span></span>`}</div>`;
  grid.appendChild(card);
});

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({"&":"&amp;", "<":"&lt;", ">":"&gt;", "\"":"&quot;", "'":"&#39;"}[char]));
}
function escapeAttr(value) { return escapeHTML(value); }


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

// Données de démonstration des formations
const formations = [
  {id:1, name:"Développement Web", domain:"Développement", duration:"30 heures", price:450, description:"Créez des sites web modernes et interactifs avec HTML, CSS et JavaScript."},
  {id:2, name:"Python pour débutants", domain:"Développement", duration:"25 heures", price:400, description:"Découvrez la programmation et apprenez les bases du langage Python."},
  {id:3, name:"UI / UX Design", domain:"Design", duration:"24 heures", price:380, description:"Concevez des interfaces simples, attractives et faciles à utiliser."},
  {id:4, name:"Pack Office", domain:"Bureautique", duration:"20 heures", price:250, description:"Maîtrisez Word, Excel et PowerPoint pour vos projets."},
  {id:5, name:"Marketing Digital", domain:"Marketing", duration:"28 heures", price:420, description:"Apprenez à construire une stratégie de communication digitale."},
  {id:6, name:"Réseaux Informatiques", domain:"Réseaux", duration:"32 heures", price:500, description:"Comprenez les bases des réseaux et leur fonctionnement."}
];

let selectedCourses = [];
try {
  const savedSelection = JSON.parse(localStorage.getItem("formaPlusSelection") || "[]");
  if (Array.isArray(savedSelection)) {
    selectedCourses = savedSelection.filter(id => formations.some(course => course.id === id));
  }
} catch {
  localStorage.removeItem("formaPlusSelection");
}

function saveSelection() {
  localStorage.setItem("formaPlusSelection", JSON.stringify(selectedCourses));
  updateSelectionSummary();
}
function updateSelectionSummary() {
  const count = document.getElementById("selectionCount");
  const total = document.getElementById("selectionTotal");
  if (!count || !total) return;
  count.textContent = `${selectedCourses.length} formation${selectedCourses.length > 1 ? "s" : ""} sélectionnée${selectedCourses.length > 1 ? "s" : ""}`;
  const sum = selectedCourses.reduce((acc, id) => {
    const course = formations.find(item => item.id === id);
    return acc + (course ? course.price : 0);
  }, 0);
  total.textContent = `Coût total : ${sum} DT`;
}
function renderFormations(domain = "Tous") {
  const container = document.getElementById("formationList");
  if (!container) return;
  container.innerHTML = "";
  const visibleCourses = formations.filter(course => domain === "Tous" || course.domain === domain);
  if (visibleCourses.length === 0) {
    container.innerHTML = '<div class="empty-state">Aucune formation dans ce domaine.</div>';
    return;
  }
  visibleCourses.forEach(course => {
    const isSelected = selectedCourses.includes(course.id);
    const card = document.createElement("article");
    card.className = "course-card";
    card.innerHTML = `
      <div class="course-icon ${course.domain === "Design" ? "orange" : course.domain === "Bureautique" ? "green" : "purple"}">✦</div>
      <span class="course-category">${course.domain}</span>
      <h3>${course.name}</h3><p>${course.description}</p>
      <div class="course-meta"><span>⏱ ${course.duration}</span><strong>${course.price} DT</strong></div>
      <button class="details-btn" type="button">Voir les détails ↓</button>
      <div class="course-details" hidden><p>${course.description} Cette formation comprend des explications et des exercices pratiques.</p></div>
      <button class="btn ${isSelected ? "btn-outline" : "btn-primary"} select-course" type="button">${isSelected ? "Retirer de ma sélection" : "Ajouter à ma sélection"}</button>`;
    card.querySelector(".details-btn").addEventListener("click", () => {
      const details = card.querySelector(".course-details");
      details.hidden = !details.hidden;
      card.querySelector(".details-btn").textContent = details.hidden ? "Voir les détails ↓" : "Masquer les détails ↑";
    });
    card.querySelector(".select-course").addEventListener("click", () => {
      if (selectedCourses.includes(course.id)) {
        selectedCourses = selectedCourses.filter(id => id !== course.id);
      } else {
        selectedCourses.push(course.id);
      }
      saveSelection();
      renderFormations(domain);
    });
    container.appendChild(card);
  });
  updateSelectionSummary();
}

document.addEventListener("DOMContentLoaded", () => {
  const filter = document.getElementById("domainFilter");
  if (filter) {
    renderFormations();
    filter.addEventListener("change", event => renderFormations(event.target.value));
  }
  document.querySelectorAll(".details-toggle").forEach(button => {
    button.setAttribute("aria-expanded", "false");
    button.addEventListener("click", () => {
      const conditions = button.nextElementSibling;
      conditions.classList.toggle("open");
      button.setAttribute("aria-expanded", conditions.classList.contains("open"));
      button.textContent = conditions.classList.contains("open") ? "Conditions d'accès −" : "Conditions d'accès +";
    });
  });
  const menuButton = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".nav");
  if (menuButton && nav) {
    menuButton.addEventListener("click", () => {
      nav.classList.toggle("open");
      const isOpen = nav.classList.contains("open");
      menuButton.setAttribute("aria-expanded", isOpen);
      menuButton.setAttribute("aria-label", isOpen ? "Fermer le menu" : "Ouvrir le menu");
    });
  }

  const chosenCourse = document.getElementById("chosenCourse");
  if (chosenCourse && selectedCourses.length) {
    const firstSelectedCourse = formations.find(course => course.id === selectedCourses[0]);
    if (firstSelectedCourse && [...chosenCourse.options].some(option => option.value === firstSelectedCourse.name)) {
      chosenCourse.value = firstSelectedCourse.name;
    }
  }
});

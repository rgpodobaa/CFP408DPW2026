/* ==========================================================================
   CFP N° 408 — Gestión de Cursos e Inscripción
   ========================================================================== */

const courseAvailability = {
  "modelado-3d": false,
};

const selectCourseInForm = (courseId) => {
  const courseSelect = document.querySelector("#contact-course");
  if (!courseSelect || !courseId) {
    return;
  }

  for (const option of courseSelect.options) {
    if (option.dataset.courseId === courseId && !option.disabled) {
      courseSelect.value = option.value;
      courseSelect.dispatchEvent(new Event("change", { bubbles: true }));
      break;
    }
  }
};

document.querySelectorAll("[data-course-id]").forEach((card) => {
  const courseId = card.dataset.courseId;
  const isAvailable = courseAvailability[courseId] !== undefined
    ? courseAvailability[courseId]
    : true;

  card.dataset.available = String(isAvailable);
  card.classList.toggle("is-unavailable", !isAvailable);

  const detailLink = card.querySelector(".course-card__button--detail");
  const registrationLink = card.querySelector("[data-course-registration]");

  if (detailLink && !isAvailable) {
    detailLink.removeAttribute("href");
    detailLink.setAttribute("aria-disabled", "true");
  }

  if (registrationLink) {
    if (isAvailable) {
      registrationLink.href = "#inscripcion";
      registrationLink.removeAttribute("aria-disabled");
      registrationLink.textContent = "Inscribirme";
    } else {
      registrationLink.removeAttribute("href");
      registrationLink.setAttribute("aria-disabled", "true");
      registrationLink.removeAttribute("aria-label");
      registrationLink.textContent = "No disponible";
    }
  }
});

// Al hacer clic en inscribirme en una tarjeta, sincroniza el formulario de contacto
document.querySelectorAll("[data-course-registration][href]").forEach((link) => {
  link.addEventListener("click", () => {
    const card = link.closest(".course-card");
    const courseId = card ? card.dataset.courseId : "";
    selectCourseInForm(courseId);
  });
});

// Preselecciona el curso si llega desde curso.html (?curso=...)
const initialCourseId = new URLSearchParams(window.location.search).get("curso");
if (initialCourseId) {
  selectCourseInForm(initialCourseId);
}

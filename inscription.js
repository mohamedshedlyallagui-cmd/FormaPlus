document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("registrationForm");
  if (!form) return;

  form.addEventListener("submit", event => {
    event.preventDefault();
    const lastName = document.getElementById("lastName").value.trim();
    const firstName = document.getElementById("firstName").value.trim();
    const email = document.getElementById("email").value.trim();
    const course = document.getElementById("chosenCourse").value;
    const message = document.getElementById("formMessage");
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!lastName || !firstName || !email || !course) {
      message.textContent = "Veuillez remplir tous les champs obligatoires (*).";
      message.className = "form-message error";
      return;
    }
    if (!emailPattern.test(email)) {
      message.textContent = "Veuillez saisir une adresse e-mail valide.";
      message.className = "form-message error";
      return;
    }

    message.textContent = `Merci ${firstName} ${lastName} ! Votre demande de préinscription pour « ${course} » a été enregistrée (simulation).`;
    message.className = "form-message success";
    form.reset();
  });
});

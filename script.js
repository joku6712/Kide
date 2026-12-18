const descriptionToggle = document.getElementById("descriptionToggle");
const description = document.getElementById("description");

descriptionToggle.addEventListener("click", () => {
  const isOpen = descriptionToggle.getAttribute("aria-expanded") === "true";
  descriptionToggle.setAttribute("aria-expanded", String(!isOpen));
  description.hidden = isOpen;
  descriptionToggle.lastChild.textContent = isOpen ? " Show description" : " Hide description";
});

document.getElementById("sendTicket").addEventListener("click", () => {
  alert("Tämä on harjoitusdemo: lipun lähettämistä ei ole kytketty palveluun.");
});

document.getElementById("addCalendar").addEventListener("click", () => {
  alert("Tapahtuman päivämäärää ei ole annettu, joten kalenterimerkintää ei voida luoda.");
});

import "./styles.css";

const mainMenu = document.querySelector(".hover_item");
const panel = document.querySelectorAll(".visible");

mainMenu.addEventListener("click", () => {
  panel.forEach((element) => {
    element.classList.toggle("visible");
  });
});

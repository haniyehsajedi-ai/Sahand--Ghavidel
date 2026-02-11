import "./style.css";
const icon = document.getElementById("icon");
const sidebar = document.getElementById("sidebar");
const close = document.getElementById("close");
console.log("icon");
console.log("sidebar");
console.log("close");

icon.addEventListener("click", () => {
  sidebar.classList.toggle("show-sidebar");
});

close.addEventListener("click", () => {
  sidebar.classList.remove("show-sidebar");
});
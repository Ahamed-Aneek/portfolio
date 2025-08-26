const menuEL = [...document.querySelector(".about").children];
const me = document.querySelector(".me");
const aboutMe = document.querySelector(".about-me");
const skills = document.querySelector(".skills");
const projects = document.querySelector(".my-projects");
const contact = document.querySelector(".get-in-touch");
menuEL.forEach((e) => {
  e.addEventListener("click", function () {
    e.textContent === "home" && me.scrollIntoView({ behavior: "smooth" });
    e.textContent === "about" && aboutMe.scrollIntoView({ behavior: "smooth" });
    e.textContent === "skills" && skills.scrollIntoView({ behavior: "smooth" });
    e.textContent === "project" &&
      projects.scrollIntoView({ behavior: "smooth" });
    e.textContent === "contact" &&
      contact.scrollIntoView({ behavior: "smooth" });
  });
});

const sections = document.querySelectorAll("section");

window.addEventListener("scroll", () => {
  const triggerBottom = window.innerHeight * 0.85;

  sections.forEach(section => {
    const sectionTop = section.getBoundingClientRect().top;

    if(sectionTop < triggerBottom){
      section.style.opacity = 1;
      section.style.transform = "translateY(0)";
    }
  });
});
window.addEventListener("load", () => {
  document.getElementById("loader").style.display = "none";
});
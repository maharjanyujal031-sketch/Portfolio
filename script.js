const header = document.querySelector("#header");
const navToggle = document.querySelector(".nav-toggle");
const navLinks = document.querySelector(".nav-links");
const navItems = document.querySelectorAll(".nav-links a");
const revealItems = document.querySelectorAll(".reveal");

document.querySelector("#currentYear").textContent = new Date().getFullYear();

window.addEventListener("scroll", () => {
  header.classList.toggle("scrolled", window.scrollY > 20);
});

navToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  navToggle.classList.toggle("active", isOpen);
  navToggle.setAttribute("aria-expanded", String(isOpen));
  navToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
});

navItems.forEach((item) => {
  item.addEventListener("click", () => {
    navLinks.classList.remove("open");
    navToggle.classList.remove("active");
    navToggle.setAttribute("aria-expanded", "false");
  });
});

const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.12
});

revealItems.forEach((item) => revealObserver.observe(item));

const ideaForm = document.querySelector("#ideaForm");
const ideaStatus = document.querySelector("#ideaStatus");

ideaForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const formData = new FormData(ideaForm);
  const idea = {
    name: formData.get("name").trim(),
    category: formData.get("category"),
    idea: formData.get("idea").trim(),
    submittedAt: new Date().toISOString()
  };

  try {
    const savedIdeas = JSON.parse(localStorage.getItem("portfolioIdeas") || "[]");
    savedIdeas.push(idea);
    localStorage.setItem("portfolioIdeas", JSON.stringify(savedIdeas));
    ideaStatus.textContent = `Thanks, ${idea.name}! Your idea has been saved.`;
    ideaForm.reset();
  } catch (error) {
    console.error("Could not save the portfolio idea:", error);
    ideaStatus.textContent = "Your browser could not save this idea. Please try again.";
  }
});

/*
  LESSON 3: JavaScript is the BEHAVIOUR of the page (things that react to the visitor).
  The page works without it. JS only adds three small extras:
    1. the current year in the footer
    2. project filter buttons
    3. sections that fade in as you scroll
*/

// 1. Put the current year in the footer, so you never have to update it by hand
document.getElementById("year").textContent = new Date().getFullYear();

// 2. Project filters
// querySelectorAll finds every element that matches a CSS selector
const filterButtons = document.querySelectorAll(".filter");
const projects = document.querySelectorAll(".project");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    // highlight the button that was clicked
    filterButtons.forEach((b) => b.classList.remove("active"));
    button.classList.add("active");

    const choice = button.dataset.filter; // reads data-filter="..." from the HTML

    projects.forEach((project) => {
      const tags = project.dataset.tags.split(" "); // reads data-tags="java web"
      const show = choice === "all" || tags.includes(choice);
      project.classList.toggle("hidden", !show);
    });
  });
});

// 3. Fade sections in when they scroll into view
// IntersectionObserver tells us when an element appears on screen
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target); // only animate once
      }
    });
  },
  { threshold: 0.1 }
);

document.querySelectorAll(".section").forEach((section) => {
  section.classList.add("reveal");
  observer.observe(section);
});

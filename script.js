/* =====================================================================
   Mahmoud Omran - portfolio behaviour
   ---------------------------------------------------------------------
   This file only does four small things. You can safely ignore it while
   you edit the text of the site, which lives in index.html.
     1. Opens and closes the menu on a phone
     2. Adds a shadow to the header once you scroll down
     3. Fades each section in when it reaches the screen
     4. Writes the current year in the footer
   ===================================================================== */

/* 1. MOBILE MENU ------------------------------------------------------ */
const navToggle = document.getElementById("navToggle");
const navMenu = document.getElementById("navMenu");

navToggle.addEventListener("click", () => {
  const open = navMenu.classList.toggle("is-open");
  navToggle.setAttribute("aria-expanded", open ? "true" : "false");
  navToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
});

/* tapping a link on the phone closes the menu again */
navMenu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
  });
});

/* 2. HEADER SHADOW ---------------------------------------------------- */
const header = document.querySelector(".site-header");

function updateHeader() {
  header.classList.toggle("is-stuck", window.scrollY > 8);
}
updateHeader();
window.addEventListener("scroll", updateHeader, { passive: true });

/* 3. FADE SECTIONS IN ------------------------------------------------- */
/* Every <section class="section"> gets the "reveal" class here, so the
   HTML stays clean. If the browser does not support IntersectionObserver
   (very old phones), the sections simply stay visible. */
const sections = document.querySelectorAll(".section");

if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { rootMargin: "0px 0px -80px 0px" }
  );

  sections.forEach((section) => {
    section.classList.add("reveal");
    observer.observe(section);
  });
}

/* 4. FOOTER YEAR ------------------------------------------------------ */
const yearSpan = document.getElementById("year");
if (yearSpan) {
  yearSpan.textContent = new Date().getFullYear();
}

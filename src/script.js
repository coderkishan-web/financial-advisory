AOS.init({
    once: true,       // animate only once
    duration: 800,    // default duration
    easing: 'ease-out-cubic',
  });

// Mobile menu toggle
// document.getElementById('menu-toggle').addEventListener('click', () => {
//   const menu = document.getElementById('mobile-menu');
//   menu.classList.toggle('hidden');
// });


//<!-- Counter Script ---------------------------------------------------->
  document.addEventListener("DOMContentLoaded", () => {
    const counters = document.querySelectorAll(".counter");
    const speed = 100; // smaller = faster

    const startCounting = (entry) => {
      const counter = entry.target;
      const target = +counter.getAttribute("data-target");
      const suffix = counter.getAttribute("data-suffix") || "";
      const prefix = counter.getAttribute("data-prefix") || "";

      let count = 0;
      const increment = Math.ceil(target / speed);

      const updateCount = () => {
        if (count < target) {
          count += increment;
          if (count > target) count = target; // avoid overshoot
          counter.innerText = prefix + count + suffix;
          requestAnimationFrame(updateCount);
        } else {
          counter.innerText = prefix + target + suffix; // final value
        }
      };

      updateCount();
    };

    const observer = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            startCounting(entry);
            observer.unobserve(entry.target); // run only once
          }
        });
      },
      { threshold: 0.5 }
    );

    counters.forEach(counter => observer.observe(counter));
  });




// Mobile Menu Toggle ----------------------------------------------------------------
const menuToggle = document.getElementById("menu-toggle");
const mobileMenu = document.getElementById("mobile-menu");

if (menuToggle && mobileMenu) {
  menuToggle.addEventListener("click", () => {
    mobileMenu.classList.toggle("hidden");
  });
}

// Active link underline effect ------------------------------------------------------------
const navLinks = document.querySelectorAll(".nav-link");

// Get the current filename (last part of URL)
let currentPage = window.location.pathname.split("/").pop();

// Default root → index.html
if (!currentPage || currentPage === "/") {
  currentPage = "index.html";
}

navLinks.forEach(link => {
  // Normalize link filename
  let linkPage = link.getAttribute("href").split("/").pop();

  if (linkPage === currentPage) {
    link.classList.add("active-link");
  }
});

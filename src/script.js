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


//card tilt ----------------------------------------------------------
const wrapper = document.getElementById("ctaWrapper");
  const backCard = document.getElementById("backCard");

  // Hover tilt effect
  wrapper.addEventListener("mouseenter", () => {
    backCard.style.transform = "rotateY(-7deg) rotateX(4deg) scale(0.97)";
  });

  wrapper.addEventListener("mouseleave", () => {
    backCard.style.transform = "rotateY(0deg) rotateX(0deg) scale(1)";
  });

  // Click toggle tilt
  wrapper.addEventListener("click", () => {
    if (backCard.style.transform.includes("rotateY")) {
      backCard.style.transform = "rotateY(0deg) rotateX(0deg) scale(1)";
    } else {
      backCard.style.transform = "rotateY(-7deg) rotateX(4deg) scale(0.97)";
    }
  });




//<!-- JS for Mobile Menu + Active Links -->

  const menuToggle = document.getElementById("menu-toggle");
  const mobileMenu = document.getElementById("mobile-menu");

  menuToggle.addEventListener("click", () => {
    mobileMenu.classList.toggle("hidden");
  });

  // Active link underline effect
  const navLinks = document.querySelectorAll(".nav-link");
  const currentPath = window.location.pathname;

  navLinks.forEach(link => {
    if (link.getAttribute("href") && currentPath.includes(link.getAttribute("href"))) {
      link.classList.add("active-link");
    }
  });











// ================= NAVBAR SHADOW ON SCROLL =================

window.addEventListener("scroll", function () {

  const navbar = document.querySelector(".navbar");

  if (window.scrollY > 50) {

    navbar.style.boxShadow =
      "0 4px 20px rgba(0,0,0,0.1)";

  }

  else {

    navbar.style.boxShadow =
      "0 2px 10px rgba(0,0,0,0.05)";

  }

});


// ================= SMOOTH SCROLL =================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

  anchor.addEventListener("click", function (e) {

    const targetId = this.getAttribute("href");

    if (targetId !== "#") {

      e.preventDefault();

      const target =
        document.querySelector(targetId);

      if (target) {

        target.scrollIntoView({
          behavior: "smooth"
        });

      }

    }

  });

});


// ================= CONTACT FORM ALERT =================

const contactForm =
  document.querySelector("form");

if (contactForm) {

  contactForm.addEventListener("submit", function (e) {

    e.preventDefault();

    alert(
      "Thank you! Your message has been sent."
    );

    contactForm.reset();

  });

}


// ================= FADE-IN ANIMATION =================

const cards =
  document.querySelectorAll(".feature-card");

window.addEventListener("scroll", function () {

  cards.forEach(card => {

    const cardTop =
      card.getBoundingClientRect().top;

    const triggerPoint =
      window.innerHeight - 100;

    if (cardTop < triggerPoint) {

      card.style.opacity = "1";
      card.style.transform = "translateY(0)";

    }

  });

});


// ================= INITIAL CARD STYLES =================

cards.forEach(card => {

  card.style.opacity = "0";

  card.style.transform =
    "translateY(40px)";

  card.style.transition =
    "all 0.6s ease";

});
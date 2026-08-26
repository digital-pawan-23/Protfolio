// MENU SHOW & HIDDEN

const menu = document.getElementById("nav-menu"),
  navtoggle = document.getElementById("nav-toggle"),
  navclose = document.getElementById("nav-close");

// Show Menu

navtoggle.addEventListener("click", function () {
  menu.classList.add("show-menu");
});

// Hide Menu

navclose.addEventListener("click", function () {
  menu.classList.remove("show-menu");
});

// REMOVE MENU MOBILE

const navlink = document.querySelectorAll(".nav-link");

function linkAction() {
  const navmenu = document.getElementById("nav-menu");
  navmenu.classList.remove("show-menu");
}

navlink.forEach((n) => n.addEventListener("click", linkAction));

// Change background header

const scrollHeader = () => {
  const header = document.getElementById("header");

  this.scrollY >= 20
    ? header.classList.add("scroll-header")
    : header.classList.remove("scroll-header");
};

window.addEventListener("scroll", scrollHeader);

// Scroll section active link

const sections = document.querySelectorAll("section[id]");

const scrollActive = () => {
  const scrollY = window.pageYOffset;

  let currentSection = "";

  sections.forEach((section) => {
    const sectionTop = section.offsetTop;
    const sectionId = section.getAttribute("id");

    if (scrollY + 150 >= sectionTop) {
      currentSection = sectionId;
    }
  });

  document.querySelectorAll(".nav-menu a").forEach((link) => {
    link.classList.remove("active-link");
  });

  const activeLink = document.querySelector(
    '.nav-menu a[href="#' + currentSection + '"]',
  );

  if (activeLink) {
    activeLink.classList.add("active-link");
  }
};

window.addEventListener("scroll", scrollActive);

/*====================== DARK LIGHT THEME ======================*/
window.addEventListener("DOMContentLoaded", () => {
  const toggleBtn = document.getElementById("theme-toggle");

  function applyTheme(theme) {
    if (theme === "light") {
      document.body.classList.add("light-theme");
      toggleBtn.classList.remove("ri-sun-fill");
      toggleBtn.classList.add("ri-moon-fill");
    } else {
      document.body.classList.remove("light-theme");
      toggleBtn.classList.add("ri-sun-fill");
      toggleBtn.classList.remove("ri-moon-fill");
    }
 
    localStorage.setItem('theme' , theme);

  }

  const savedTheme = localStorage.getItem('theme')  || 'dark';
  applyTheme(savedTheme); 

  toggleBtn.addEventListener("click", () => {
    const isLight = document.body.classList.contains("light-theme");
    applyTheme(isLight ? "dark" : "light");
  });
});

/*====================== SCROLL REVEAL ANIMATION ======================*/

const sr = ScrollReveal({
  origin: "top",
  distance: "60px",
  duration: 2500,
  delay: 100,
});

sr.reveal(".home-data");
sr.reveal(".home-img-wrapper", { delay: 200 });
sr.reveal(".home-social-link", { delay: 250 });
sr.reveal(".services-card, .mix", { interval: 100 });
sr.reveal(".skills-developer, .resume-left, .contact-group", {
  origin: "left",
});
sr.reveal(".skills-designer, .resume-right, .contact-form", {
  origin: "right",
});
sr.reveal(".skills-middle");

// Scroll trigger plugin

gsap.registerPlugin(ScrollTrigger);

gsap.to(".text-gradient", {
  backgroundSize: "100% 100%",

  scrollTrigger: {
    trigger: ".text-gradient",
    start: "top bottom",
    end: "top center",
    scrub: true,
  },
});

// MixItUp
var mixer = mixitup(".work-container", {
  selectors: {
    target: ".mix",
  },
  animation: {
    duration: 300,
  },
});

// Active Work

const workItem = document.querySelectorAll(".work-item");

function activework() {
  workItem.forEach(function (val) {
    val.classList.remove("active-work");
  });
  this.classList.add("active-work");
}

workItem.forEach(function (elem) {
  elem.addEventListener("click", activework);
});

/*====================== EMAIL JS ======================*/

const contactForm = document.getElementById("contact-form"),
  contactName = document.getElementById("contact-name"),
  contactEmail = document.getElementById("contact-email"),
  contactMessage = document.getElementById("contact-message"),
  message = document.getElementById("message");

const sendEmail = (e) => {
  e.preventDefault();

  if (
    contactName.value === "" ||
    contactEmail.value === "" ||
    contactMessage.value === ""
  ) {
    message.textContent = "Write all the input fields";

    setTimeout(() => {
      message.textContent = "";
    }, 3000);
  } else {
    emailjs
      .sendForm(
        "service_60ae1dm",
        "template_khuz2rd",
        "#contact-form",
        "C-n4_26P10sV8gO1e",
      )
      .then(
        () => {
          message.textContent = "Message sent ✓";

          setTimeout(() => {
            message.textContent = "";
          }, 3000);
        },

        (error) => {
          alert("OOPs! SOMETHING WENT WRONG...", error);
        },
      );

    contactName.value = "";
    contactEmail.value = "";
    contactMessage.value = "";
  }
};
contactForm.addEventListener("submit", sendEmail);

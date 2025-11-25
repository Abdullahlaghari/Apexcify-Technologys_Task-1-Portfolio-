// Mobile menu toggle
const mobileMenu = document.getElementById("mobile-menu");
const navbar = document.querySelector(".navbar");

mobileMenu.addEventListener("click", () => {
  navbar.classList.toggle("open");
});

// Typewriter / typing effect
const typingElement = document.querySelector(".typing");
const words = ["Frontend Developer", "Web Designer", "Freelancer"];
let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typeSpeed = 200;

function type() {
  const current = wordIndex % words.length;
  const fullText = words[current];

  if (isDeleting) {
    typingElement.textContent = fullText.substring(0, charIndex - 1);
    charIndex--;
  } else {
    typingElement.textContent = fullText.substring(0, charIndex + 1);
    charIndex++;
  }

  if (!isDeleting && charIndex === fullText.length) {
    // Pause at end
    setTimeout(() => (isDeleting = true), 1000);
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    wordIndex++;
  }

  const speed = isDeleting ? 100 : 200;
  setTimeout(type, speed);
}

// Start typing effect
document.addEventListener("DOMContentLoaded", function () {
  type();
});

// Smooth scroll & active link highlight
const navLinks = document.querySelectorAll(".navbar ul li a");

function changeActiveLink() {
  let index = sections.length;

  while (--index && window.scrollY + 50 < sections[index].offsetTop) {}
  navLinks.forEach((link) => link.classList.remove("active"));
  navLinks[index].classList.add("active");
}

const sections = document.querySelectorAll("section");

window.addEventListener("scroll", changeActiveLink);

// Optional: handle form submit
const contactForm = document.getElementById("contact-form");
contactForm && contactForm.addEventListener("submit", (e) => {
  e.preventDefault();
  alert("Thanks for your message!");
  contactForm.reset();
});
const progressBars = document.querySelectorAll('.progress-bar');

window.addEventListener('scroll', () => {
  const triggerBottom = window.innerHeight / 5 * 4;

  progressBars.forEach(bar => {
    const top = bar.getBoundingClientRect().top;
    if (top < triggerBottom) {
      bar.style.width = bar.getAttribute('style').split(':')[1];
    }
  });
});

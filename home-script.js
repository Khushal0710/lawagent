// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  });
});

// Navbar background opacity on scroll
window.addEventListener("scroll", () => {
  const navbar = document.querySelector(".navbar");
  if (window.scrollY > 50) {
    navbar.style.background = "rgba(0, 0, 0, 0.98)";
  } else {
    navbar.style.background = "rgba(0, 0, 0, 0.95)";
  }
});

// Intersection Observer for animations
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px",
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = "1";
      entry.target.style.transform = "translateY(0)";
    }
  });
}, observerOptions);

// Observe elements for scroll animations
document.addEventListener("DOMContentLoaded", () => {
  const animatedElements = document.querySelectorAll(
    ".feature-card, .stat-item, .tech-item"
  );

  animatedElements.forEach((el) => {
    el.style.opacity = "0";
    el.style.transform = "translateY(20px)";
    el.style.transition = "opacity 0.6s ease, transform 0.6s ease";
    observer.observe(el);
  });
});

// Email form submission
document.querySelector(".contact-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const email = document.querySelector(".email-input").value;

  if (email && email.includes("@")) {
    // Simulate form submission
    const submitBtn = document.querySelector(".submit-btn");
    const originalText = submitBtn.textContent;

    submitBtn.textContent = "Submitting...";
    submitBtn.disabled = true;

    setTimeout(() => {
      submitBtn.textContent = "Thank You!";
      setTimeout(() => {
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
        document.querySelector(".email-input").value = "";
      }, 2000);
    }, 1000);
  } else {
    alert("Please enter a valid email address");
  }
});

// Floating card animation enhancement
document.addEventListener("DOMContentLoaded", () => {
  const floatingCard = document.querySelector(".floating-card");
  if (floatingCard) {
    let mouseX = 0;
    let mouseY = 0;

    document.addEventListener("mousemove", (e) => {
      mouseX = (e.clientX / window.innerWidth) * 2 - 1;
      mouseY = (e.clientY / window.innerHeight) * 2 - 1;

      const rotateX = mouseY * 5;
      const rotateY = mouseX * 5;

      floatingCard.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    });
  }
});

// Tech grid interactive hover effect
document.querySelectorAll(".tech-item").forEach((item) => {
  item.addEventListener("mouseenter", () => {
    item.style.transform = "scale(1.05)";
    item.style.background = "rgba(255, 255, 255, 0.2)";
  });

  item.addEventListener("mouseleave", () => {
    item.style.transform = "scale(1)";
    item.style.background = "rgba(255, 255, 255, 0.1)";
  });
});

// Progress bar animation on scroll
const progressObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const progressFill = entry.target.querySelector(".progress-fill");
        if (progressFill) {
          progressFill.style.animation = "progressFill 2s ease-in-out";
        }
      }
    });
  },
  { threshold: 0.5 }
);

document.addEventListener("DOMContentLoaded", () => {
  const floatingCard = document.querySelector(".floating-card");
  if (floatingCard) {
    progressObserver.observe(floatingCard);
  }
});

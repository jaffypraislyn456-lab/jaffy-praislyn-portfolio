// Personalized Greeting in Console
window.addEventListener("DOMContentLoaded", () => {
  console.log("Welcome to Jaffy Praislyn 's Portfolio ✨");

  // Hero section greeting effect
  const hero = document.querySelector(".hero h2");
  setTimeout(() => {
    hero.innerHTML = `Hi, I'm <span style="color:#ffd700">Jaffy Praislyn</span> 👋`;
  }, 1000);
});

// Scroll effect - change title
window.addEventListener("scroll", () => {
  if (window.scrollY > 100) {
    document.title = "Jaffy Praislyn | Portfolio";
  } else {
    document.title = "Welcome ✨";
  }
});

// Contact Form Submission
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("contactForm");

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    alert("Thank you for contacting Jaffy Praislyn 💌. She will get back to you soon!");
    form.reset();
  });
});

// Floating name animation (Jaffy Praislyn)
const body = document.querySelector("body");

function createFloatingName() {
  const span = document.createElement("span");
  span.textContent = "Jaffy Praislyn";
  span.style.position = "absolute";
  span.style.left = Math.random() * window.innerWidth + "px";
  span.style.top = Math.random() * window.innerHeight + "px";
  span.style.fontSize = "16px";
  span.style.color = "#ffd700";
  span.style.opacity = 0.6;
  span.style.animation = "floatName 5s linear forwards";

  body.appendChild(span);

  setTimeout(() => {
    span.remove();
  }, 5000);
}

// Create floating names every 2 seconds
setInterval(createFloatingName, 2000);
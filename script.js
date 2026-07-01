// ===== Step 3: Basic Interactivity =====

// Toggle navigation menu (hamburger)
function toggleMenu() {
  const nav = document.querySelector("nav ul");
  nav.classList.toggle("show");
  console.log("Menu toggled");
}

// Smooth scrolling for nav links
document.querySelectorAll("nav a").forEach((link) => {
  link.addEventListener("click", function (e) {
    e.preventDefault();
    const targetId = this.getAttribute("href").substring(1);
    const targetSection = document.getElementById(targetId);
    targetSection.scrollIntoView({ behavior: "smooth" });
  });
});

// ===== Step 4: Portfolio Section Interactivity =====

// Filter projects by category
function filterProjects(category) {
  const projects = document.querySelectorAll("#projects article");
  projects.forEach((project) => {
    if (category === "all" || project.dataset.category === category) {
      project.style.display = "block";
    } else {
      project.style.display = "none";
    }
  });
}

// Lightbox effect for project images
const images = document.querySelectorAll("#projects img");
images.forEach((img) => {
  img.addEventListener("click", () => {
    const modal = document.createElement("div");
    modal.classList.add("lightbox");
    modal.innerHTML = `
      <div class="lightbox-content">
        <img src="${img.src}" alt="${img.alt}">
        <span class="close">&times;</span>
      </div>
    `;
    document.body.appendChild(modal);

    modal.querySelector(".close").addEventListener("click", () => {
      modal.remove();
    });

    modal.addEventListener("click", (e) => {
      if (e.target === modal) {
        modal.remove();
      }
    });
  });
});

// ===== Step 5: Contact Form Validation =====
const form = document.getElementById("form-contact");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name");
  const email = document.getElementById("email");
  const message = document.getElementById("message");

  let valid = true;

  if (!name.value.trim()) {
    alert("Please enter your name.");
    valid = false;
  }

  if (!email.value.includes("@") || !email.value.includes(".")) {
    alert("Please enter a valid email address.");
    valid = false;
  }

  if (!message.value.trim()) {
    alert("Please enter a message.");
    valid = false;
  }

  if (valid) {
    alert("Form submitted successfully!");
    form.reset();
  }
});

// ===== Step 6: Debugging Helpers =====
// Use console logs to trace behavior
console.log("script.js loaded successfully");

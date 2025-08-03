// script.js — Handles test
  document.addEventListener("DOMContentLoaded", function () {
  const testimonials = document.querySelectorAll(".testimonial");
  let currentIndex = 0;

  function showTestimonial(index) {
    testimonials.forEach((t, i) => {
      t.classList.remove("active");
    });
    testimonials[index].classList.add("active");
  }

  function rotateTestimonials() {
    currentIndex = (currentIndex + 1) % testimonials.length;
    showTestimonial(currentIndex);
  }

  // Start rotation
  if (testimonials.length > 0) {
    showTestimonial(currentIndex);
    setInterval(rotateTestimonials, 5000);
  }
});


  // 🎬 Smooth Scroll Navigation
  const navLinks = document.querySelectorAll("nav a[href^='#']");
  navLinks.forEach(link => {
    link.addEventListener("click", function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute("href"));
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
      }
    });
  });

  // 🔒 Lock Job Listings for Unpaid Users
  const blurredJobs = document.querySelectorAll(".blurred-job");
  blurredJobs.forEach(job => {
    job.addEventListener("click", () => {
      alert("Please join and complete payment to access full job details.");
    });
  });

  // 🎉 Show Congrats Message After Payment (optional)
  const urlParams = new URLSearchParams(window.location.search);
  const paid = urlParams.get("paid");
  if (paid === "true") {
    alert("🎉 Congratulations! Your registration is complete. You can now access all job listings.");
  }
document.addEventListener("DOMContentLoaded", function () {
  const headers = document.querySelectorAll(".accordion-header");

  headers.forEach(header => {
    header.addEventListener("click", () => {
      const content = header.nextElementSibling;
      const isOpen = content.style.display === "block";

      // Close all other contents
      document.querySelectorAll(".accordion-content").forEach(c => c.style.display = "none");

      // Toggle current one
      content.style.display = isOpen ? "none" : "block";
    });
  });
});

function toggleDarkMode() {
  document.body.classList.toggle('dark-theme');
}



// Navbar shadow on scroll
document.addEventListener("scroll", () => {
  const nav = document.querySelector(".nav-elevate");
  if (!nav) return;
  if (window.scrollY > 8) nav.classList.add("scrolled");
  else nav.classList.remove("scrolled");
});

// IntersectionObserver: reveal sections on scroll
const revealEls = document.querySelectorAll(".reveal");
const io = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("revealed");
        io.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);
revealEls.forEach((el) => io.observe(el));

// Smooth “back to top”
document.querySelectorAll(".back-to-top").forEach((btn) => {
  btn.addEventListener("click", (e) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
});


// Contact form validation + success toast
(() => {
  const forms = document.querySelectorAll(".needs-validation");
  Array.from(forms).forEach((form) => {
    form.addEventListener(
      "submit",
      (event) => {
        if (!form.checkValidity()) {
          event.preventDefault();
          event.stopPropagation();
        } else {
          event.preventDefault();
          const modalEl = form.closest(".modal");
          if (modalEl) {
            const modal =
              bootstrap.Modal.getInstance(modalEl) ||
              new bootstrap.Modal(modalEl);
            modal.hide();
          }
          const toast = document.createElement("div");
          toast.className = "position-fixed bottom-0 end-0 p-3";
          toast.innerHTML = `
          <div class="toast align-items-center text-bg-success border-0 show" role="alert">
            <div class="d-flex">
              <div class="toast-body">Bericht verzonden (demo)</div>
              <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast"></button>
            </div>
          </div>`;
          document.body.appendChild(toast);
          setTimeout(() => toast.remove(), 3500);
          form.reset();
          form.classList.remove("was-validated");
        }
        form.classList.add("was-validated");
      },
      false
    );
  });
})();

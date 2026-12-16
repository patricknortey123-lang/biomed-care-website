// Feature 1: mobile navigation toggle
const toggle = document.querySelector(".menu-toggle");
const links = document.querySelector(".nav-links");

toggle.addEventListener("click", () => {
  const open = links.classList.toggle("open");
  toggle.setAttribute("aria-expanded", open);
});

// Feature 2: service request form validation (only runs on the contact page)
const form = document.querySelector("#service-form");

if (form) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    form.querySelectorAll(".error").forEach((el) => el.remove());

    const checks = [
      ["name", (v) => v.length >= 2, "Please enter your name."],
      ["phone", (v) => /^0\d{9}$/.test(v.replace(/\s/g, "")), "Enter a 10-digit phone number, e.g. 024 123 4567."],
      ["email", (v) => /^\S+@\S+\.\S+$/.test(v), "Enter a valid email address."],
      ["facility", (v) => v.length >= 2, "Please enter your facility name."],
      ["service", (v) => v !== "", "Please choose a service."],
    ];

    let valid = true;
    for (const [id, test, message] of checks) {
      const field = document.getElementById(id);
      if (!test(field.value.trim())) {
        valid = false;
        const error = document.createElement("p");
        error.className = "error";
        error.textContent = message;
        field.after(error);
      }
    }

    if (valid) {
      form.innerHTML = '<p class="success">Thank you! Your request was sent. We will contact you within one working day.</p>';
    }
  });
}

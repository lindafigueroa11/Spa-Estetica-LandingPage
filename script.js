(function () {
  const whatsappNumber = "34600000000";
  const whatsappText = "Hola, quiero reservar una cita en Belleza del Sur. Me gustaria recibir informacion sobre disponibilidad.";
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappText)}`;

  const menuToggle = document.querySelector(".menu-toggle");
  const navMenu = document.querySelector(".nav-menu");
  const whatsappLinks = document.querySelectorAll("[data-whatsapp]");
  const form = document.querySelector("#contact-form");
  const formMessage = document.querySelector("#form-message");

  whatsappLinks.forEach((link) => {
    link.setAttribute("href", whatsappUrl);
    link.setAttribute("target", "_blank");
    link.setAttribute("rel", "noopener");
  });

  function closeMenu() {
    document.body.classList.remove("menu-open");
    navMenu.classList.remove("is-open");
    menuToggle.classList.remove("is-active");
    menuToggle.setAttribute("aria-expanded", "false");
  }

  menuToggle.addEventListener("click", () => {
    const isOpen = navMenu.classList.toggle("is-open");
    menuToggle.classList.toggle("is-active", isOpen);
    document.body.classList.toggle("menu-open", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (event) => {
      const targetId = anchor.getAttribute("href");

      if (!targetId || targetId === "#") {
        return;
      }

      const target = document.querySelector(targetId);
      if (!target) {
        return;
      }

      event.preventDefault();
      closeMenu();
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const phone = String(data.get("phone") || "").trim();
    const service = String(data.get("service") || "").trim();

    if (name.length < 2) {
      formMessage.textContent = "Por favor, escribe tu nombre.";
      form.querySelector("#name").focus();
      return;
    }

    if (!/^[+0-9\s()-]{7,}$/.test(phone)) {
      formMessage.textContent = "Por favor, introduce un telefono valido.";
      form.querySelector("#phone").focus();
      return;
    }

    if (!service) {
      formMessage.textContent = "Elige el servicio que te interesa.";
      form.querySelector("#service").focus();
      return;
    }

    formMessage.textContent = "Gracias. Hemos recibido tu solicitud y te contactaremos pronto.";
    alert("Gracias por contactar con Belleza del Sur. Te responderemos pronto para confirmar tu cita.");
    form.reset();
  });

  const revealItems = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.16 }
    );

    revealItems.forEach((item) => observer.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add("is-visible"));
  }
})();

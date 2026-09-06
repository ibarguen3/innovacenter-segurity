/* =========================================================
   INNOVACENTER SEGURITY — main.js
   - Inyecta includes/header.html e includes/footer.html
   - Menu movil (hamburguesa)
   - Resalta el link activo del menu segun la pagina actual
   - Oculta el tooltip del WhatsApp flotante tras unos segundos
   - Validacion simple del formulario de contacto
   - Filtro de la galeria de proyectos
   ========================================================= */

(function () {
  function currentPage() {
    const path = window.location.pathname.split("/").pop();
    return path === "" ? "index.html" : path;
  }

  function setActiveLinks(root) {
    const page = currentPage();
    root.querySelectorAll("a[data-nav]").forEach((a) => {
      if (a.getAttribute("data-nav") === page) {
        a.classList.add("active");
      }
    });
  }

  function initBurger() {
    const burger = document.getElementById("burgerBtn");
    const menu = document.getElementById("mobileMenu");
    if (!burger || !menu) return;

    const setMenuState = (isOpen) => {
      document.body.classList.toggle("menu-open", isOpen);
      burger.setAttribute("aria-expanded", String(isOpen));
      burger.setAttribute("aria-label", isOpen ? "Cerrar menu" : "Abrir menu");
    };

    burger.addEventListener("click", () => {
      setMenuState(!document.body.classList.contains("menu-open"));
    });
    menu.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => setMenuState(false));
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") setMenuState(false);
    });
    window.addEventListener("resize", () => {
      if (window.innerWidth > 980) setMenuState(false);
    });
  }

  function initWaTooltip() {
    const tip = document.getElementById("waTip");
    if (!tip) return;
    setTimeout(() => {
      tip.style.display = "none";
    }, 4500);
  }

  function loadInclude(selector, url, callback) {
    const el = document.querySelector(selector);
    if (!el) return;
    fetch(url, { cache: "no-store" })
      .then((res) => {
        if (!res.ok) throw new Error("No se pudo cargar " + url);
        return res.text();
      })
      .then((html) => {
        el.innerHTML = html;
        setActiveLinks(el);
        if (callback) callback();
      })
      .catch((err) => {
        console.error(err);
        el.innerHTML =
          '<div style="padding:14px 24px;background:#0B1E33;color:#fff;font-size:13px;">' +
          "No se pudo cargar este bloque (" + url + "). Si abriste el archivo con doble clic, " +
          "usa un servidor local (ej. Live Server de VS Code o <code>python3 -m http.server</code> " +
          "en esta carpeta) para que los includes funcionen correctamente.</div>";
      });
  }

  function initContactForm() {
    const form = document.getElementById("quoteForm");
    if (!form) return;
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      const required = form.querySelectorAll("[required]");
      let valid = true;
      required.forEach((field) => {
        if (!field.value.trim()) valid = false;
      });
      const feedback = document.getElementById("formFeedback");
      if (!valid) {
        if (feedback) {
          feedback.textContent = "Por favor completa los campos obligatorios.";
          feedback.style.color = "#E13B2B";
        }
        return;
      }
      if (feedback) {
        const data = new FormData(form);
        const message = [
          "Hola, quiero solicitar una cotización.",
          `Nombre: ${data.get("nombre")}`,
          `Teléfono: ${data.get("telefono")}`,
          `Correo: ${data.get("correo") || "No indicado"}`,
          `Servicio: ${data.get("servicio")}`,
          `Detalles: ${data.get("mensaje") || "No indicados"}`
        ].join("\n");
        const whatsappUrl = `https://wa.me/573136317459?text=${encodeURIComponent(message)}`;

        feedback.textContent = "Abriendo WhatsApp...";
        feedback.style.color = "#25D366";
        window.open(whatsappUrl, "_blank", "noopener,noreferrer");
      }
    });
  }

  function initGalleryFilter() {
    const filterBtns = document.querySelectorAll(".filter-btn");
    const items = document.querySelectorAll(".gallery-item");
    if (!filterBtns.length) return;
    filterBtns.forEach((btn) => {
      btn.addEventListener("click", () => {
        filterBtns.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        const filter = btn.getAttribute("data-filter");
        items.forEach((item) => {
          const cat = item.getAttribute("data-cat");
          item.style.display = filter === "todos" || filter === cat ? "" : "none";
        });
      });
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    loadInclude("#header-placeholder", "includes/header.html", initBurger);
    loadInclude("#footer-placeholder", "includes/footer.html", initWaTooltip);
    initContactForm();
    initGalleryFilter();
  });
})();

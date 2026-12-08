/**
 * Portafolio de Raileidys Simé — Lógica interactiva en Vanilla JS
 * Incluye:
 * 1. Menú móvil accesible
 * 2. Filtrado interactivo de proyectos por atributo data-category
 * 3. Modal / Reproductor ampliado 9:16 con cierre por clic o tecla Escape
 */

document.addEventListener("DOMContentLoaded", () => {
  // ------------------------------------------------------------------------
  // 1. Año dinámico en el pie de página
  // ------------------------------------------------------------------------
  const yearEl = document.getElementById("current-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // ------------------------------------------------------------------------
  // 2. Navegación móvil
  // ------------------------------------------------------------------------
  const menuToggle = document.getElementById("menu-toggle");
  const mobileDrawer = document.getElementById("mobile-drawer");
  const mobileLinks = document.querySelectorAll(".mobile-nav-link");

  if (menuToggle && mobileDrawer) {
    const closeMobileMenu = () => {
      mobileDrawer.hidden = true;
      menuToggle.setAttribute("aria-expanded", "false");
    };

    menuToggle.addEventListener("click", () => {
      const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
      mobileDrawer.hidden = isExpanded;
      menuToggle.setAttribute("aria-expanded", String(!isExpanded));
    });

    mobileLinks.forEach((link) => {
      link.addEventListener("click", closeMobileMenu);
    });
  }

  // ------------------------------------------------------------------------
  // 3. Filtrado de proyectos por cliente (Todos, SUINCA, JKPLAY)
  // ------------------------------------------------------------------------
  const filterButtons = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");
  const projectsGrid = document.getElementById("projects-grid");
  const projectsCount = document.getElementById("projects-count");

  /**
   * Filtra las tarjetas según la categoría seleccionada y actualiza contadores.
   * @param {string} category - "all", "suinca" o "jkplay"
   */
  const applyProjectFilter = (category) => {
    let visibleCount = 0;

    projectCards.forEach((card) => {
      const cardCategory = card.dataset.category || "";
      const shouldShow = category === "all" || cardCategory === category;

      card.classList.toggle("is-hidden", !shouldShow);
      if (shouldShow) {
        visibleCount += 1;
      }
    });

    // Ajusta la cuadrícula en escritorio cuando quedan 2 tarjetas visibles
    if (projectsGrid) {
      projectsGrid.classList.toggle("is-filtered-pair", visibleCount === 2);
    }

    if (projectsCount) {
      projectsCount.textContent =
        visibleCount === 1 ? "1 proyecto" : `${visibleCount} proyectos`;
    }
  };

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const selectedCategory = button.dataset.filter || "all";

      filterButtons.forEach((btn) => {
        const isActive = btn === button;
        btn.classList.toggle("active", isActive);
        btn.setAttribute("aria-pressed", String(isActive));
      });

      applyProjectFilter(selectedCategory);
    });
  });

  // ------------------------------------------------------------------------
  // 4. Modal / Reproductor ampliado de video vertical 9:16
  // ------------------------------------------------------------------------
  const modal = document.getElementById("video-modal");
  const modalCloseBtn = document.getElementById("modal-close");
  const modalIframe = document.getElementById("modal-iframe");
  const modalClient = document.getElementById("modal-client");
  const modalTitle = document.getElementById("modal-title");
  const modalDescription = document.getElementById("modal-description");
  const modalTools = document.getElementById("modal-tools");
  const expandButtons = document.querySelectorAll(".btn-expand");
  const featuredPlayBtn = document.querySelector('[data-open-featured="true"]');

  let lastFocusedElement = null;

  /**
   * Abre el modal cargando el video de YouTube y los metadatos del proyecto.
   * @param {HTMLElement} card - Tarjeta .project-card con atributos data-*
   */
  const openVideoModal = (card) => {
    if (!modal || !modalIframe || !card) return;

    const videoUrl = card.dataset.videoUrl || "";
    const client = card.dataset.client || "";
    const title = card.dataset.title || "";
    const description = card.dataset.description || "";
    const tools = card.dataset.tools || "";

    lastFocusedElement = document.activeElement;

    if (modalClient) modalClient.textContent = `${client} · Vertical 9:16`;
    if (modalTitle) modalTitle.textContent = title;
    if (modalDescription) modalDescription.textContent = description;
    if (modalTools) modalTools.textContent = tools;

    // Se agrega autoplay=1 al abrir el reproductor ampliado
    modalIframe.src = `${videoUrl}?autoplay=1&rel=0`;
    modal.hidden = false;
    document.body.style.overflow = "hidden";

    if (modalCloseBtn) {
      modalCloseBtn.focus();
    }
  };

  /**
   * Cierra el modal y limpia el atributo src del iframe para detener el audio al instante.
   */
  const closeVideoModal = () => {
    if (!modal || modal.hidden) return;

    modal.hidden = true;
    document.body.style.overflow = "";

    // Limpieza inmediata del src para detener reproducción y audio
    if (modalIframe) {
      modalIframe.src = "";
    }

    if (lastFocusedElement instanceof HTMLElement) {
      lastFocusedElement.focus();
    }
  };

  // Botones "Ampliar video" dentro de cada tarjeta
  expandButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const card = button.closest(".project-card");
      if (card instanceof HTMLElement) {
        openVideoModal(card);
      }
    });
  });

  // Botón destacado en la imagen principal del Hero
  if (featuredPlayBtn && projectCards.length > 0) {
    featuredPlayBtn.addEventListener("click", () => {
      const firstCard = projectCards[0];
      if (firstCard instanceof HTMLElement) {
        openVideoModal(firstCard);
      }
    });
  }

  // Cierre con botón X
  if (modalCloseBtn) {
    modalCloseBtn.addEventListener("click", closeVideoModal);
  }

  // Cierre al hacer clic fuera del cuadro de diálogo
  if (modal) {
    modal.addEventListener("click", (event) => {
      if (event.target === modal) {
        closeVideoModal();
      }
    });
  }

  // Cierre con la tecla Escape
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeVideoModal();
    }
  });
});

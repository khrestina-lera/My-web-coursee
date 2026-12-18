
document.addEventListener("DOMContentLoaded", () => {
    // ===== MODAL WINDOW =====

    const modal = document.querySelector("#movieModal");
    const modalContent = document.querySelector(".modal-content");
    const modalClose = document.querySelector(".modal-close");
    const modalTitle = document.querySelector("#modalTitle");
    const modalDescription = document.querySelector("#modalDescription");

    let lastFocusedElement = null;

    function openModal(movie) {
        if (!modal) return;

        lastFocusedElement = document.activeElement;

        if (modalTitle) {
            modalTitle.textContent = movie.title || "Інформація про фільм";
        }

        if (modalDescription) {
            modalDescription.textContent =
                movie.description || "Детальна інформація про фільм.";
        }

        modal.classList.add("active");
        document.body.style.overflow = "hidden";

        if (modalClose) modalClose.focus();
    }

    function closeModal() {
        if (!modal) return;

        modal.classList.remove("active");
        document.body.style.overflow = "";

        if (lastFocusedElement) {
            lastFocusedElement.focus();
        }
    }

    document.querySelectorAll("[data-modal-open]").forEach(button => {
        button.addEventListener("click", () => {
            const card = button.closest(".movie-card");

            const movie = {
                title: card?.dataset.title || button.dataset.title,
                description:
                    card?.dataset.description || button.dataset.description
            };

            openModal(movie);
        });
    });

    if (modalClose) {
        modalClose.addEventListener("click", closeModal);
    }

    if (modal) {
        modal.addEventListener("click", event => {
            if (event.target === modal) {
                closeModal();
            }
        });
    }

    // ===== DROPDOWN MENUS =====

    const dropdowns = document.querySelectorAll("[data-dropdown]");

    function closeAllDropdowns() {
        dropdowns.forEach(dropdown => {
            dropdown.classList.remove("open");

            const button = dropdown.querySelector("[data-dropdown-toggle]");
            if (button) button.setAttribute("aria-expanded", "false");
        });
    }

    dropdowns.forEach(dropdown => {
        const button = dropdown.querySelector("[data-dropdown-toggle]");
        const menu = dropdown.querySelector("[data-dropdown-menu]");

        if (!button || !menu) return;

        button.setAttribute("aria-expanded", "false");

        button.addEventListener("click", event => {
            event.stopPropagation();

            const wasOpen = dropdown.classList.contains("open");

            closeAllDropdowns();

            if (!wasOpen) {
                dropdown.classList.add("open");
                button.setAttribute("aria-expanded", "true");
            }
        });

        menu.querySelectorAll("[data-value]").forEach(option => {
            option.addEventListener("click", () => {
                const value = option.dataset.value;
                const label = option.textContent.trim();

                button.textContent = label + " ▼";

                dropdown.dataset.selected = value;

                closeAllDropdowns();

                document.dispatchEvent(
                    new CustomEvent("dropdownChange", {
                        detail: {
                            dropdown: dropdown.dataset.dropdown,
                            value: value
                        }
                    })
                );
            });
        });
    });

    // ===== CLICK OUTSIDE =====

    document.addEventListener("click", event => {
        if (!event.target.closest("[data-dropdown]")) {
            closeAllDropdowns();
        }
    });

    // ===== KEYBOARD CONTROLS =====

    document.addEventListener("keydown", event => {
        // Escape closes modal and dropdowns
        if (event.key === "Escape") {
            if (modal?.classList.contains("active")) {
                closeModal();
            }

            closeAllDropdowns();
        }

        // Focus trap inside modal
        if (event.key === "Tab" && modal?.classList.contains("active")) {
            const focusable = modal.querySelectorAll(
                'button, a[href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
            );

            if (!focusable.length) return;

            const first = focusable[0];
            const last = focusable[focusable.length - 1];

            if (event.shiftKey && document.activeElement === first) {
                event.preventDefault();
                last.focus();
            } else if (
                !event.shiftKey &&
                document.activeElement === last
            ) {
                event.preventDefault();
                first.focus();
            }
        }
    });

    // ===== DROPDOWN ANIMATIONS =====

    dropdowns.forEach(dropdown => {
        const button = dropdown.querySelector("[data-dropdown-toggle]");

        if (button) {
            button.addEventListener("keydown", event => {
                if (event.key === "Enter" || event.key === " ") {
                    event.preventDefault();
                    button.click();
                }
            });
        }
    });

    console.log("HW-12: Modal and dropdowns initialized successfully!");
});


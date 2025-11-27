/* =======================================================
   MAIN JAVASCRIPT FILE (assets/js/main.js)
======================================================= */

document.addEventListener("DOMContentLoaded", () => {

    console.log("MAIN.JS LOADED ✅");

    /* -------------------------------
       1. FAQ ACCORDION
    --------------------------------*/
    const accordionHeaders = document.querySelectorAll('.accordion-header');

    accordionHeaders.forEach(header => {
        header.addEventListener('click', () => {
            const contentId = header.getAttribute('aria-controls');
            const content = document.getElementById(contentId);

            const isExpanded = header.getAttribute('aria-expanded') === 'true';

            accordionHeaders.forEach(other => {
                if (other !== header) {
                    other.setAttribute('aria-expanded', 'false');
                    const cid = other.getAttribute('aria-controls');
                    document.getElementById(cid).style.maxHeight = null;
                }
            });

            if (isExpanded) {
                header.setAttribute('aria-expanded', 'false');
                content.style.maxHeight = null;
            } else {
                header.setAttribute('aria-expanded', 'true');
                content.style.maxHeight = content.scrollHeight + "px";
            }
        });
    });

    /* -------------------------------
       2. MOBILE DROPDOWN
    --------------------------------*/
    const isMobileViewport = () => window.innerWidth <= 900;

    const dropdownParent = document.querySelector('.main-nav .has-dropdown > a');
    const dropdownMenu = document.querySelector('.main-nav .dropdown-menu');

    if (dropdownParent && dropdownMenu) {
        dropdownParent.addEventListener('click', (e) => {
            if (isMobileViewport()) {
                if (!dropdownMenu.classList.contains('show-mobile')) {
                    e.preventDefault();
                    dropdownMenu.classList.add('show-mobile');
                    dropdownParent.setAttribute('aria-expanded', 'true');
                }
            }
        });
    }

});


document.addEventListener("DOMContentLoaded", () => {
    const menuBtn = document.getElementById("menuToggle");
    const nav = document.querySelector(".main-nav");
    const overlay = document.getElementById("menuOverlay");

    if (!menuBtn || !nav) return;

    menuBtn.addEventListener("click", () => {
    menuBtn.classList.toggle("active");
    nav.classList.toggle("open");
    overlay.classList.toggle("show");
    document.body.classList.toggle("menu-open"); // ✅ lock body scroll
});

overlay.addEventListener("click", () => {
    menuBtn.classList.remove("active");
    nav.classList.remove("open");
    overlay.classList.remove("show");
    document.body.classList.remove("menu-open"); // ✅ unlock body
});

    });

/* -------------------------------
   3. Tap to dropdown for mobile
--------------------------------*/
document.querySelectorAll(".has-dropdown > a").forEach(item => {
  item.addEventListener("click", e => {
    e.preventDefault();

    const parent = item.parentElement;

    // close other dropdowns
    document.querySelectorAll(".has-dropdown").forEach(drop => {
      if (drop !== parent) drop.classList.remove("open");
    });

    // toggle current
    parent.classList.toggle("open");
  });
});

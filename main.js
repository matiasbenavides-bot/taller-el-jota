/* ==========================================================================
   EL JOTA — Comportamiento de interfaz
   Responsabilidades:
     1. Menú de navegación en móvil (abrir / cerrar, foco, Escape, bloqueo de scroll)
     2. Sombra del header al hacer scroll
   No maneja contenido ni estilos de layout.
   ========================================================================== */
(function () {
  "use strict";

  document.addEventListener("DOMContentLoaded", function () {
    var toggle = document.getElementById("navToggle");
    var nav = document.getElementById("nav");
    var backdrop = document.getElementById("navBackdrop");
    var header = document.getElementById("header");

    /* ------------------------------------------------------------------
       1. Menú móvil
       ------------------------------------------------------------------ */
    if (toggle && nav) {
      var setMenu = function (open) {
        toggle.setAttribute("aria-expanded", open ? "true" : "false");
        toggle.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
        nav.classList.toggle("is-open", open);
        if (backdrop) backdrop.classList.toggle("is-open", open);
        // Evita que el fondo scrollee con el menú abierto (en html y body)
        document.documentElement.style.overflow = open ? "hidden" : "";
        document.body.style.overflow = open ? "hidden" : "";
        if (open) {
          var first = nav.querySelector("a");
          if (first) first.focus({ preventScroll: true });
        }
      };

      var isOpen = function () {
        return toggle.getAttribute("aria-expanded") === "true";
      };

      toggle.addEventListener("click", function () {
        setMenu(!isOpen());
      });

      if (backdrop) {
        backdrop.addEventListener("click", function () {
          setMenu(false);
          toggle.focus({ preventScroll: true });
        });
      }

      // Al elegir un destino se cierra (el link ya navega al ancla)
      nav.addEventListener("click", function (e) {
        var link = e.target.closest ? e.target.closest("a") : null;
        if (link && isOpen()) setMenu(false);
      });

      document.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && isOpen()) {
          setMenu(false);
          toggle.focus({ preventScroll: true });
        }
      });

      // Si la ventana pasa a escritorio con el menú abierto, se limpia el estado
      if (window.matchMedia) {
        var mq = window.matchMedia("(min-width: 861px)");
        var onChange = function (ev) {
          if (ev.matches && isOpen()) setMenu(false);
        };
        if (mq.addEventListener) mq.addEventListener("change", onChange);
        else if (mq.addListener) mq.addListener(onChange);
      }
    }

    /* ------------------------------------------------------------------
       2. Header con sombra al hacer scroll
       ------------------------------------------------------------------ */
    if (header) {
      var ticking = false;
      var update = function () {
        header.classList.toggle("is-scrolled", window.scrollY > 12);
        ticking = false;
      };
      window.addEventListener(
        "scroll",
        function () {
          if (!ticking) {
            window.requestAnimationFrame(update);
            ticking = true;
          }
        },
        { passive: true }
      );
      update();
    }
  });
})();

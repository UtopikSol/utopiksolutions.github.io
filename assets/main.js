/**
 * UtopikSolutions – Main JS
 *
 * Features:
 * - Smooth navigation
 * - Mobile menu toggle
 * - Dark mode toggle with localStorage
 * - FAQ accordion enhancement
 * - Form validation and submission
 */

// ============================================================================
// THEME TOGGLE
// ============================================================================

const themeToggle = document.getElementById("theme-toggle");
const htmlElement = document.documentElement;
const THEME_KEY = "utopik-theme";

/**
 * Initialize theme on page load
 * Respects system preference and user choice stored in localStorage
 */
function initializeTheme() {
  const storedTheme = localStorage.getItem(THEME_KEY);
  const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;

  let theme = "light";

  if (storedTheme) {
    theme = storedTheme;
  } else if (prefersDark) {
    theme = "dark";
  }

  setTheme(theme);
}

/**
 * Apply theme to the page
 * @param {string} theme - 'light' or 'dark'
 */
function setTheme(theme) {
  if (theme === "dark") {
    htmlElement.setAttribute("data-theme", "dark");
  } else {
    htmlElement.setAttribute("data-theme", "light");
  }
  localStorage.setItem(THEME_KEY, theme);
}

/**
 * Toggle between light and dark themes
 */
function toggleTheme() {
  const currentTheme = htmlElement.getAttribute("data-theme") || "light";
  const newTheme = currentTheme === "light" ? "dark" : "light";
  setTheme(newTheme);
}

if (themeToggle) {
  themeToggle.addEventListener("click", toggleTheme);
}

// Initialize theme on page load
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initializeTheme);
} else {
  initializeTheme();
}

// ============================================================================
// MOBILE NAVIGATION
// ============================================================================

const navToggle = document.getElementById("nav-toggle");
const navMenu = document.getElementById("nav-menu");
const navLinks = document.querySelectorAll(".navbar__link");

/**
 * Toggle mobile menu visibility
 */
function toggleMobileMenu() {
  const isOpen = navToggle.getAttribute("aria-expanded") === "true";
  navToggle.setAttribute("aria-expanded", !isOpen);

  if (navMenu) {
    navMenu.classList.toggle("active", !isOpen);
  }
}

/**
 * Close mobile menu
 */
function closeMobileMenu() {
  navToggle.setAttribute("aria-expanded", "false");
  if (navMenu) {
    navMenu.classList.remove("active");
  }
}

// Toggle menu on button click
if (navToggle) {
  navToggle.addEventListener("click", toggleMobileMenu);
}

// Close menu when a link is clicked
navLinks.forEach((link) => {
  link.addEventListener("click", closeMobileMenu);
});

// Close menu when clicking outside
document.addEventListener("click", (e) => {
  if (
    navToggle &&
    navMenu &&
    !navToggle.contains(e.target) &&
    !navMenu.contains(e.target)
  ) {
    closeMobileMenu();
  }
});

// Close menu on Escape key
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    closeMobileMenu();
  }
});

// ============================================================================
// SMOOTH SCROLLING (Enhanced with anchor handling)
// ============================================================================

/**
 * Smooth scroll to element
 * Account for sticky navbar height
 */
function smoothScrollToElement(target) {
  if (!target) return;

  const navbar = document.querySelector(".navbar");
  const navbarHeight = navbar ? navbar.offsetHeight : 0;
  const elementPosition =
    target.getBoundingClientRect().top + window.pageYOffset - navbarHeight;

  window.scrollTo({
    top: elementPosition,
    behavior: "smooth",
  });
}

// Handle CTA buttons and nav links with smooth scroll
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    const href = this.getAttribute("href");

    // Skip skip-link
    if (href === "#main") return;

    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      smoothScrollToElement(target);
    }
  });
});

// ============================================================================
// FAQ ACCORDION ENHANCEMENT
// ============================================================================

/**
 * Handle FAQ details/summary for better UX
 * Closes other open details when one is opened
 */
const faqDetails = document.querySelectorAll(".faq__item");

faqDetails.forEach((detail) => {
  detail.addEventListener("toggle", (e) => {
    if (e.target.open) {
      // Close other FAQ items
      faqDetails.forEach((otherDetail) => {
        if (otherDetail !== e.target && otherDetail.open) {
          otherDetail.open = false;
        }
      });
    }
  });
});

// ============================================================================
// FORM HANDLING
// ============================================================================

const contactForm = document.getElementById("contact-form");

if (contactForm) {
  contactForm.addEventListener("submit", async (e) => {
    // If using Formspree or similar, let default behavior handle it
    // If you want custom handling, add code here

    // Basic client-side validation
    const name = document.getElementById("name");
    const email = document.getElementById("email");
    const message = document.getElementById("message");

    let isValid = true;

    if (!name.value.trim()) {
      name.classList.add("error");
      isValid = false;
    } else {
      name.classList.remove("error");
    }

    if (!email.value.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
      email.classList.add("error");
      isValid = false;
    } else {
      email.classList.remove("error");
    }

    if (!message.value.trim()) {
      message.classList.add("error");
      isValid = false;
    } else {
      message.classList.remove("error");
    }

    if (!isValid) {
      e.preventDefault();
    }
  });
}

// ============================================================================
// INTERSECTION OBSERVER FOR LAZY ANIMATIONS
// ============================================================================

/**
 * Simple fade-in animation for sections on scroll
 */
function initIntersectionObserver() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = "1";
        entry.target.style.transform = "translateY(0)";
      }
    });
  }, observerOptions);

  // Observe service cards, industry cards, contact cards, and highlights
  document
    .querySelectorAll(
      ".service-card, .industry-card, .contact__card, .highlight",
    )
    .forEach((el) => {
      el.style.opacity = "0";
      el.style.transform = "translateY(10px)";
      el.style.transition = "opacity 0.6s ease, transform 0.6s ease";
      observer.observe(el);
    });
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initIntersectionObserver);
} else {
  initIntersectionObserver();
}

// ============================================================================
// UTILITY: DETECT REDUCED MOTION
// ============================================================================

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

// Disable animations for users who prefer reduced motion
if (prefersReducedMotion()) {
  document.querySelectorAll("*").forEach((el) => {
    el.style.transition = "none";
    el.style.animation = "none";
  });
}

// ============================================================================
// POLYFILL: DETAILS/SUMMARY (for older browsers)
// ============================================================================

/**
 * Simple polyfill for details/summary elements
 * Ensures toggle behavior works on all browsers
 */
function initDetailsPolyfill() {
  // Check if native support exists
  if ("open" in document.createElement("details")) {
    return; // Native support, no need for polyfill
  }

  // Fallback for older browsers
  document.querySelectorAll("details").forEach((details) => {
    details.addEventListener("click", (e) => {
      if (e.target.tagName === "SUMMARY") {
        e.preventDefault();
        details.open = !details.open;

        // Toggle display of content
        const content = details.querySelector(":not(summary)");
        if (content) {
          content.style.display = details.open ? "block" : "none";
        }
      }
    });
  });
}

initDetailsPolyfill();

// ============================================================================
// NAVIGATION SCROLL HIGHLIGHTING (Optional Enhancement)
// ============================================================================

/**
 * Highlight current section in navigation as user scrolls
 */
function initScrollHighlighting() {
  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll(".navbar__link");

  window.addEventListener("scroll", () => {
    let currentSection = "";

    sections.forEach((section) => {
      const sectionTop = section.offsetTop - 200;
      if (window.scrollY >= sectionTop) {
        currentSection = section.getAttribute("id");
      }
    });

    navLinks.forEach((link) => {
      link.classList.remove("active");
      if (link.getAttribute("href") === `#${currentSection}`) {
        link.classList.add("active");
      }
    });
  });
}

// Uncomment to enable scroll highlighting
// initScrollHighlighting();

// ============================================================================
// HELPER: PRINT ONE-PAGER
// ============================================================================

/**
 * Trigger print dialog for one-pager
 * CSS @media print handles styling
 */
window.printOnePager = function () {
  window.print();
};

// ============================================================================
// INITIALIZATION
// ============================================================================

console.log("UtopikSolutions – Site loaded successfully");

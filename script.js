/* ==========================================================
   Maclimo Concepts: page behaviour
   1. Settings you may want to edit
   2. Header state and mobile menu
   3. Active nav link on scroll
   4. Scroll-reveal animations
   5. Inquiry form with inline confirmation
   ========================================================== */

(function () {
  "use strict";

  /* ---------- 1. Settings ---------- */

  // WhatsApp number in international format, no plus sign or spaces
  var WHATSAPP_NUMBER = "2348025655036";

  // Add "js" so CSS only hides .reveal elements when this script is running
  document.documentElement.classList.add("js");

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function waLink(message) {
    return "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(message);
  }

  /* ---------- 2. Header state and mobile menu ---------- */

  var header = document.getElementById("siteHeader");
  var nav = document.getElementById("siteNav");
  var toggle = document.getElementById("navToggle");

  function updateHeader() {
    header.classList.toggle("is-solid", window.scrollY > 40);
  }
  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });

  function setMenu(open) {
    nav.classList.toggle("is-open", open);
    header.classList.toggle("menu-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  }

  toggle.addEventListener("click", function () {
    setMenu(toggle.getAttribute("aria-expanded") !== "true");
  });

  // Close the menu after choosing a link, pressing Escape, or resizing to desktop
  nav.addEventListener("click", function (e) {
    if (e.target.closest("a")) setMenu(false);
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") setMenu(false);
  });
  window.addEventListener("resize", function () {
    if (window.innerWidth > 860) setMenu(false);
  });

  /* ---------- 3. Active nav link ---------- */

  var navLinks = Array.prototype.slice.call(document.querySelectorAll(".site-nav li a"));
  var watched = navLinks
    .map(function (link) { return document.querySelector(link.getAttribute("href")); })
    .filter(Boolean);

  if ("IntersectionObserver" in window && watched.length) {
    var navObserver = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        navLinks.forEach(function (link) {
          link.classList.toggle("is-active", link.getAttribute("href") === "#" + entry.target.id);
        });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });

    watched.forEach(function (section) { navObserver.observe(section); });
  }

  /* ---------- 4. Scroll reveal ---------- */

  var revealEls = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window && !reduceMotion) {
    var revealObserver = new IntersectionObserver(function (entries, observer) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });

    revealEls.forEach(function (el) { revealObserver.observe(el); });
  } else {
    // No observer support, or reduced motion: show everything straight away
    revealEls.forEach(function (el) { el.classList.add("is-visible"); });
  }

  /* ---------- 5. Inquiry form ---------- */

  var form = document.getElementById("inquiryForm");
  var confirmBox = document.getElementById("formConfirm");

  var fields = [
    { input: document.getElementById("fName"), error: document.getElementById("fNameError"), valid: function (v) { return v.trim().length > 1; } },
    { input: document.getElementById("fPhone"), error: document.getElementById("fPhoneError"), valid: function (v) { return v.replace(/\D/g, "").length >= 7; } },
    { input: document.getElementById("fService"), error: document.getElementById("fServiceError"), valid: function (v) { return v !== ""; } }
  ];

  function showError(field, message) {
    field.error.hidden = !message;
    if (message) {
      field.input.setAttribute("aria-invalid", "true");
      field.input.setAttribute("aria-describedby", field.error.id);
    } else {
      field.input.removeAttribute("aria-invalid");
      field.input.removeAttribute("aria-describedby");
    }
  }

  // Clear an error as soon as the field becomes valid
  fields.forEach(function (field) {
    var clear = function () { if (field.valid(field.input.value)) showError(field, false); };
    field.input.addEventListener("input", clear);
    field.input.addEventListener("change", clear);
  });

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    var firstInvalid = null;
    fields.forEach(function (field) {
      var ok = field.valid(field.input.value);
      showError(field, !ok);
      if (!ok && !firstInvalid) firstInvalid = field.input;
    });
    if (firstInvalid) {
      firstInvalid.focus();
      return;
    }

    var name = document.getElementById("fName").value.trim();
    var phone = document.getElementById("fPhone").value.trim();
    var service = document.getElementById("fService").value;
    var location = document.getElementById("fLocation").value.trim();
    var details = document.getElementById("fMessage").value.trim();

    /*
      PROTOTYPE NOTE: this page has no server, so the form does not email
      the inquiry anywhere. The confirmation below hands the details to
      WhatsApp so the lead still reaches the team. To receive form emails
      as well, post the data to a service such as Formspree or Netlify Forms here.
    */

    var message =
      "Hello Maclimo Concepts, my name is " + name + ".\n" +
      "Phone: " + phone + "\n" +
      "Service needed: " + service + "\n" +
      (location ? "Project location: " + location + "\n" : "") +
      (details ? "\n" + details : "");

    document.getElementById("confirmName").textContent = name.split(" ")[0];
    document.getElementById("confirmPhone").textContent = phone;
    document.getElementById("confirmWhatsApp").href = waLink(message);

    form.hidden = true;
    confirmBox.hidden = false;
    confirmBox.focus();
  });

  document.getElementById("formReset").addEventListener("click", function () {
    form.reset();
    fields.forEach(function (field) { showError(field, false); });
    confirmBox.hidden = true;
    form.hidden = false;
    document.getElementById("fName").focus();
  });

  /* ---------- Footer year ---------- */

  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
})();

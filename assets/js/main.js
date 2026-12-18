(function () {
  "use strict";

  var NUM = "+233 24 485 2872";
  var WA = "https://wa.me/233244852872";

  var $ = function (id) {
    return document.getElementById(id);
  };

  // Booking enquiry
  var form = $("enq");
  var wa = $("wa");

  function buildBookingMessage() {
    if (!wa || !$("name") || !$("room") || !$("rooms-n")) return;

    var lines = [
      "Hello, I would like to book at Monte Carlo Prestige Guesthouse."
    ];

    if ($("name").value.trim()) {
      lines.push("Name: " + $("name").value.trim());
    }

    lines.push("Room: " + $("room").value + " x " + ($("rooms-n").value || 1));

    if ($("in") && $("in").value) lines.push("Check-in: " + $("in").value);
    if ($("out") && $("out").value) lines.push("Check-out: " + $("out").value);

    lines.push("Please confirm availability.");

    wa.href = WA + "?text=" + encodeURIComponent(lines.join("\n"));
  }

  function selectRoom(value) {
    var room = $("room");
    if (!room || !value) return;

    var wanted = value.trim().toLowerCase();

    for (var i = 0; i < room.options.length; i++) {
      if (room.options[i].text.trim().toLowerCase() === wanted) {
        room.selectedIndex = i;
        break;
      }
    }

    buildBookingMessage();
  }

  if (form && wa) {
    ["name", "in", "out", "room", "rooms-n"].forEach(function (id) {
      var field = $(id);
      if (!field) return;

      field.addEventListener("input", buildBookingMessage);
      field.addEventListener("change", buildBookingMessage);
    });

    form.addEventListener("submit", function (event) {
      event.preventDefault();
    });

    if ($("out")) {
      $("out").addEventListener("change", function () {
        if ($("in").value && $("out").value && $("out").value <= $("in").value) {
          $("out").value = "";
          buildBookingMessage();
        }
      });
    }

    // Select room from the page URL
    var params = new URLSearchParams(window.location.search);
    var requestedRoom = params.get("room");

    if (requestedRoom) {
      selectRoom(requestedRoom);
    }

    buildBookingMessage();
  }

  // Preselect a room when a room link is used
  document.querySelectorAll("[data-room]").forEach(function (link) {
    link.addEventListener("click", function () {
      selectRoom(link.getAttribute("data-room"));
    });
  });

  // Copy contact number
  var copyButton = $("copy");

  if (copyButton) {
    copyButton.addEventListener("click", function () {
      var message = $("copy-msg");

      function success() {
        if (message) message.textContent = "Number copied.";
      }

      function fallback() {
        var number = $("num");
        if (!number) return;

        var range = document.createRange();
        range.selectNodeContents(number);

        var selection = window.getSelection();
        selection.removeAllRanges();
        selection.addRange(range);

        if (message) {
          message.textContent = "Number selected. Copy it from your device menu.";
        }
      }

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(NUM).then(success, fallback);
      } else {
        fallback();
      }
    });
  }

  // Light and dark theme
  var themeButton = $("theme");

  if (themeButton) {
    themeButton.addEventListener("click", function () {
      var root = document.documentElement;

      var dark =
        root.getAttribute("data-theme") === "dark" ||
        (!root.getAttribute("data-theme") &&
          window.matchMedia("(prefers-color-scheme: dark)").matches);

      root.setAttribute("data-theme", dark ? "light" : "dark");
    });
  }

  // Mobile navigation
  var menuButton = $("menu-toggle");
  var mainNav = $("main-nav");

  if (menuButton && mainNav) {
    menuButton.addEventListener("click", function () {
      var opening = menuButton.getAttribute("aria-expanded") !== "true";

      menuButton.setAttribute("aria-expanded", String(opening));
      mainNav.classList.toggle("is-open", opening);

      var icon = menuButton.querySelector(".menu-icon");
      var label = menuButton.querySelector(".menu-label");

      if (icon) icon.textContent = opening ? "×" : "☰";
      if (label) label.textContent = opening ? "Close" : "Menu";
    });

    mainNav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        menuButton.setAttribute("aria-expanded", "false");
        mainNav.classList.remove("is-open");

        var icon = menuButton.querySelector(".menu-icon");
        var label = menuButton.querySelector(".menu-label");

        if (icon) icon.textContent = "☰";
        if (label) label.textContent = "Menu";
      });
    });
  }
})();

/* =====================================================================
   preferences.js: connects the reading controls to CSS
   ---------------------------------------------------------------------
   This script never sets a style directly. It only writes data
   attributes on <html> (for example data-theme="cream"); tokens.css
   turns those attributes into custom-property values.

   It is loaded in <head>, so Part 1 runs BEFORE the page is drawn
   (no flash of the wrong theme). Part 2 waits for the HTML to load.
   ===================================================================== */
(function () {
  "use strict";

  const STORAGE_KEY = "accessview-preferences";
  const root = document.documentElement;   // the <html> element

  // Each radio group's name becomes a data-* attribute on <html>.
  // These are the values that are checked by default in the HTML.
  const DEFAULTS = {
    size: "100",
    leading: "standard",
    spacing: "normal",
    measure: "optimal",
    font: "sans",
    theme: "daylight"
  };

  // Every allowed value per control. Stored values not in this list are
  // ignored, so stale or edited data can't put the page in a broken state.
  const OPTIONS = {
    size: ["100", "125", "150", "175", "200"],
    leading: ["standard", "relaxed", "wide"],
    spacing: ["normal", "dyslexia"],
    measure: ["narrow", "optimal", "wide"],
    font: ["sans", "legible"],
    theme: ["daylight", "cream", "dark", "yellow"]
  };

  /* ---------- Part 1: runs immediately ---------- */

  // Tells the CSS that JavaScript works, so the controls can be shown.
  root.classList.add("js");

  // Only preferences the reader has actually changed are stored. That
  // matters for the theme: if they never picked one, we keep following
  // their operating system's light or dark setting.
  let prefs = loadPrefs();
  applyPrefs(prefs);

  function loadPrefs() {
    // localStorage can be blocked (private browsing, strict settings);
    // try/catch means the page still works, it just won't remember.
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
    } catch (error) {
      return {};
    }
  }

  function savePrefs() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs));
    } catch (error) {
      /* Storage unavailable: preferences last until the page closes. */
    }
  }

  // Sets data-size="150" etc. for chosen options, and removes attributes
  // that have no choice, so the CSS defaults in :root take over.
  function applyPrefs(current) {
    Object.keys(DEFAULTS).forEach(function (name) {
      if (OPTIONS[name].includes(current[name])) {
        root.setAttribute("data-" + name, current[name]);
      } else {
        root.removeAttribute("data-" + name);
      }
    });
  }

  /* ---------- Part 2: runs once the HTML has loaded ---------- */

  document.addEventListener("DOMContentLoaded", function () {
    const form = document.getElementById("reading-prefs");
    const status = document.getElementById("prefs-status");
    if (!form) return;

    syncForm();

    // One listener on the whole form handles every radio button, because
    // "change" events bubble up from the inputs (event delegation).
    form.addEventListener("change", function (event) {
      const input = event.target;
      if (!(input.name in DEFAULTS)) return;

      prefs[input.name] = input.value;
      applyPrefs(prefs);
      savePrefs();
    });

    // The reset button is type="reset", so the browser itself restores
    // every radio to its default. We clear the saved data and attributes.
    form.addEventListener("reset", function () {
      prefs = {};
      try { localStorage.removeItem(STORAGE_KEY); } catch (error) { /* ignore */ }
      applyPrefs(prefs);

      // The browser resets the radios AFTER this event finishes, so wait
      // one tick before re-syncing (needed for the system dark-mode case).
      setTimeout(syncForm, 0);

      // Clearing first, then setting the text after a short pause, makes
      // screen readers announce the message even on a second reset.
      status.textContent = "";
      setTimeout(function () {
        status.textContent = "Preferences reset to defaults.";
      }, 100);
    });

    // Makes the checked radios match what is actually on screen.
    function syncForm() {
      Object.keys(DEFAULTS).forEach(function (name) {
        let value = prefs[name] || DEFAULTS[name];

        // No theme chosen + OS in dark mode = Dark theme is showing,
        // so the Dark radio should be the checked one.
        if (name === "theme" && !prefs.theme &&
            window.matchMedia("(prefers-color-scheme: dark)").matches) {
          value = "dark";
        }

        const input = form.querySelector(
          'input[name="' + name + '"][value="' + value + '"]'
        );
        if (input) input.checked = true;
      });
    }
  });
})();

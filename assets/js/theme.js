(() => {
  const storageKey = "sijin-chen-theme";
  const root = document.documentElement;
  const systemTheme = window.matchMedia("(prefers-color-scheme: dark)");
  let preference;

  try {
    preference = window.localStorage.getItem(storageKey);
  } catch {
    // The theme can still be changed for this page.
  }

  const getTheme = () => {
    if (preference === "light" || preference === "dark") {
      return preference;
    }
    return systemTheme.matches ? "dark" : "light";
  };

  root.dataset.theme = getTheme();

  document.addEventListener("DOMContentLoaded", () => {
    const button = document.querySelector("[data-theme-toggle]");
    if (!button) return;

    function updateTheme() {
      const theme = getTheme();
      root.dataset.theme = theme;
      button.textContent = theme === "dark" ? "Light mode" : "Dark mode";
    }

    button.addEventListener("click", () => {
      preference = getTheme() === "dark" ? "light" : "dark";
      try {
        window.localStorage.setItem(storageKey, preference);
      } catch {
        // Keep the new theme active for this page.
      }
      updateTheme();
    });

    systemTheme.addEventListener("change", updateTheme);
    updateTheme();
    button.hidden = false;
  });
})();

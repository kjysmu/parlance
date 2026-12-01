// Resolve the palette in the document head, before the first stylesheet paints.
(() => {
  const key = "parlance.appearance";
  const modes = ["system","light","dark"];
  const system = window.matchMedia?.("(prefers-color-scheme: dark)");
  function readChoice() {
    try {
      const saved = window.localStorage.getItem(key);
      return modes.includes(saved) ? saved : "system";
    } catch { return "system"; }
  }
  let choice = readChoice();
  function apply() {
    const theme = choice === "system" ? (system?.matches ? "dark" : "light") : choice;
    document.documentElement.dataset.theme = theme;
    document.documentElement.dataset.appearance = choice;
    document.querySelector('meta[name="theme-color"]').content = theme === "dark" ? "#151c1a" : "#faf9f6";
    const picker = document.getElementById("theme-choice");
    if (picker) picker.value = choice;
  }
  apply();
  document.addEventListener("DOMContentLoaded",apply,{once:true});
  document.addEventListener("change",event => {
    if (event.target.id !== "theme-choice" || !modes.includes(event.target.value)) return;
    choice = event.target.value;
    try { window.localStorage.setItem(key,choice); } catch { /* The selection still applies for this visit. */ }
    apply();
  });
  const followDevice = () => { if (choice === "system") apply(); };
  if (system?.addEventListener) system.addEventListener("change",followDevice);
  else system?.addListener?.(followDevice);
  window.addEventListener("storage",event => {
    if (event.key === key || event.key === null) { choice = readChoice(); apply(); }
  });
})();

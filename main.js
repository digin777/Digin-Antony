document.getElementById("year").textContent = new Date().getFullYear();

const copy = document.getElementById("copy");
const status = document.getElementById("copy-status");

if (navigator.clipboard) {
  copy.hidden = false;
  copy.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText("diginantony777@gmail.com");
      status.textContent = "Address copied.";
    } catch {
      status.textContent = "Couldn’t copy. Select the address and copy it by hand.";
    }
  });
}

const theme = document.getElementById("theme");
const root = document.documentElement;
const isDark = () =>
  root.dataset.theme ? root.dataset.theme === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
const label = () => (theme.textContent = isDark() ? "Light mode" : "Dark mode");

theme.hidden = false;
label();
const calm = matchMedia("(prefers-reduced-motion: reduce)");

theme.addEventListener("click", () => {
  const apply = () => {
    root.dataset.theme = isDark() ? "light" : "dark";
    try {
      localStorage.setItem("theme", root.dataset.theme);
    } catch {}
    label();
  };
  // Cross-fade between themes where the browser supports it
  if (document.startViewTransition && !calm.matches) document.startViewTransition(apply);
  else apply();
});

const hero = document.querySelector(".hero");
hero.addEventListener("pointermove", (event) => {
  if (event.pointerType !== "mouse") return;
  const box = hero.getBoundingClientRect();
  hero.style.setProperty("--mx", ((event.clientX - box.left) / box.width - 0.5) * 2);
  hero.style.setProperty("--my", ((event.clientY - box.top) / box.height - 0.5) * 2);
});
hero.addEventListener("pointerleave", () => {
  hero.style.removeProperty("--mx");
  hero.style.removeProperty("--my");
});

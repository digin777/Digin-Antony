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
theme.addEventListener("click", () => {
  root.dataset.theme = isDark() ? "light" : "dark";
  try {
    localStorage.setItem("theme", root.dataset.theme);
  } catch {}
  label();
});

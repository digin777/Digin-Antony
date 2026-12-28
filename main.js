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

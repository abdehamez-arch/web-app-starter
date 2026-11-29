document.addEventListener("DOMContentLoaded", () => {
  const ctaBtn = document.getElementById("cta-btn");
  const featuresSection = document.getElementById("features");

  if (ctaBtn && featuresSection) {
    ctaBtn.addEventListener("click", (event) => {
      event.preventDefault();
      featuresSection.scrollIntoView({ behavior: "smooth" });
      featuresSection.classList.add("highlight");
      ctaBtn.textContent = "Structure Highlighted";

      setTimeout(() => {
        featuresSection.classList.remove("highlight");
      }, 1500);
    });
  }
});

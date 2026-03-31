//
// For guidance on how to add JavaScript see:
// https://prototype-kit.service.gov.uk/docs/adding-css-javascript-and-images
//

window.GOVUKPrototypeKit.documentReady(() => {
  // Add JavaScript here

  document.addEventListener("DOMContentLoaded", function () {
    const refInput = document.getElementById("reference");
    if (refInput) {
      // create a preview paragraph below the input
      const preview = document.createElement("p");
      preview.className = "govuk-body";
      preview.style.marginTop = "10px";
      preview.style.fontWeight = "bold";
      preview.style.color = "#1d70b8";
      refInput.parentNode.appendChild(preview);

      refInput.addEventListener("input", function () {
        preview.textContent =
          "Reference preview: " + refInput.value.toUpperCase();
      });
    }

    // simple form validation
    const form = document.querySelector("form");
    if (form) {
      form.addEventListener("submit", function (e) {
        if (!refInput.value) {
          e.preventDefault();
          alert("Please enter your reference number before continuing!");
          refInput.focus();
        }
      });
    }
  });
})

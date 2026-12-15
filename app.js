const discoverButton = document.querySelector("#discover-button");
const imageUpload = document.querySelector("#image-upload");
const processingConsent = document.querySelector("#processing-consent");
const processingConsentCheck = document.querySelector(
  "#processing-consent-check",
);
const processingConsentAccept = document.querySelector(
  "#processing-consent-accept",
);

discoverButton.addEventListener("click", () => {
  processingConsentCheck.checked = false;
  processingConsentAccept.disabled = true;
  processingConsent.showModal();
});

processingConsentCheck.addEventListener("change", () => {
  processingConsentAccept.disabled = !processingConsentCheck.checked;
});

processingConsentAccept.addEventListener("click", () => {
  processingConsent.close();
  imageUpload.click();
});

document.querySelectorAll(".consent-cancel").forEach((cancelButton) => {
  cancelButton.addEventListener("click", () => {
    cancelButton.closest("dialog").close();
  });
});

imageUpload.addEventListener("change", () => {
  const [image] = imageUpload.files;

  if (!image) {
    return;
  }

  if (!image.type.startsWith("image/")) {
    alert("Solo puedes subir archivos de imagen.");
    imageUpload.value = "";
  }
});

const discoverButton = document.querySelector("#discover-button");
const imageUpload = document.querySelector("#image-upload");
const processingConsent = document.querySelector("#processing-consent");
const processingConsentCheck = document.querySelector(
  "#processing-consent-check",
);
const processingConsentAccept = document.querySelector(
  "#processing-consent-accept",
);
const categoryInputs = document.querySelectorAll('input[name="category"]');

const updateDiscoverButton = () => {
  discoverButton.disabled = !document.querySelector(
    'input[name="category"]:checked:not(:disabled)',
  );
};

categoryInputs.forEach((categoryInput) => {
  categoryInput.addEventListener("change", updateDiscoverButton);
});

updateDiscoverButton();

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

document.querySelector("#page-background").addEventListener("change", (event) => {
  document.body.style.backgroundImage = `url("${event.target.value}")`;
});

document
  .querySelector("#download-background")
  .addEventListener("click", async () => {
    const selectedBackground = document.querySelector("#background-version");
    const backgroundUrl = selectedBackground.value;
    const response = await fetch(backgroundUrl);

    if (!response.ok) {
      alert("No se pudo descargar el fondo seleccionado.");
      return;
    }

    const blob = await response.blob();
    const downloadUrl = URL.createObjectURL(blob);
    const downloadLink = document.createElement("a");

    downloadLink.href = downloadUrl;
    downloadLink.download = backgroundUrl.split("/").pop();
    downloadLink.click();
    URL.revokeObjectURL(downloadUrl);
  });

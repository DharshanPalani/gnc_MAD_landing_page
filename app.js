const siteConfig = {
  productName: "GNC Mobile App Development IDE",
  version: "1.2.2",
  platform: "Windows",
  installerSize: "33.1 MB",
  releaseDate: "November 29, 2026",
  installerUrl:
    "https://github.com/DharshanPalani/flutter_toolkit/releases/download/v1.2.2/FlutterToolkit-Setup-1.2.2.exe",
  releaseNotesUrl: "https://github.com/DharshanPalani/flutter_toolkit/releases/latest",
  githubUrl: "https://github.com/DharshanPalani/flutter_toolkit",
};

document
  .querySelectorAll("[data-product-name], [data-copyright-name]")
  .forEach((element) => {
    element.textContent = siteConfig.productName;
  });
document.title = siteConfig.productName;
document.querySelector("[data-year]").textContent = new Date().getFullYear();

const releaseValues = {
  "[data-version]": siteConfig.version || "Not published",
  "[data-platform]": siteConfig.platform || "Not specified",
  "[data-size]": siteConfig.installerSize || "Not available",
  "[data-release-date]": siteConfig.releaseDate || "Not published",
};

Object.entries(releaseValues).forEach(([selector, value]) => {
  document.querySelector(selector).textContent = value;
});

const installerLink = document.querySelector("[data-installer-link]");
if (siteConfig.installerUrl) {
  installerLink.href = siteConfig.installerUrl;
  installerLink.removeAttribute("aria-disabled");
  installerLink.textContent = "Download for Windows";
  installerLink.setAttribute("download", "");
} else {
  installerLink.addEventListener("click", (event) => event.preventDefault());
}

const releaseLink = document.querySelector("[data-release-link]");
const releaseNote = document.querySelector("[data-release-note]");
if (siteConfig.releaseNotesUrl) {
  releaseLink.href = siteConfig.releaseNotesUrl;
  releaseLink.target = "_blank";
  releaseLink.rel = "noopener noreferrer";
  releaseLink.hidden = false;
  releaseNote.hidden = true;
}

const githubLink = document.querySelector("[data-github-link]");
if (siteConfig.githubUrl) {
  githubLink.href = siteConfig.githubUrl;
  githubLink.target = "_blank";
  githubLink.rel = "noopener noreferrer";
  githubLink.hidden = false;
}

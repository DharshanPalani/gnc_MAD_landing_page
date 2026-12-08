const siteConfig = {
  productName: "GNC Mobile App Development IDE",
  latestReleaseApiUrl:
    "https://api.github.com/repos/DharshanPalani/flutter_toolkit/releases/latest",
  installerRepositoryPrefix:
    "https://github.com/DharshanPalani/flutter_toolkit/releases/download/",
  githubUrl: "https://github.com/DharshanPalani/flutter_toolkit",
};

document
  .querySelectorAll("[data-product-name], [data-copyright-name]")
  .forEach((element) => {
    element.textContent = siteConfig.productName;
  });
document.title = siteConfig.productName;
document.querySelector("[data-year]").textContent = new Date().getFullYear();

const installerLink = document.querySelector("[data-installer-link]");
const releaseNote = document.querySelector("[data-release-note]");
const githubLink = document.querySelector("[data-github-link]");
githubLink.href = siteConfig.githubUrl;
githubLink.hidden = false;

installerLink.addEventListener("click", (event) => {
  if (installerLink.getAttribute("aria-disabled") === "true") {
    event.preventDefault();
  }
});

function formatFileSize(bytes) {
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function formatReleaseDate(value) {
  if (!value) {
    return "Not provided";
  }

  return new Intl.DateTimeFormat("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  }).format(new Date(value));
}

async function loadLatestRelease() {
  try {
    const response = await fetch(siteConfig.latestReleaseApiUrl, {
      headers: { Accept: "application/vnd.github+json" },
      cache: "no-store",
    });
    if (!response.ok) {
      throw new Error(`GitHub returned ${response.status}`);
    }

    const release = await response.json();
    const asset = Array.isArray(release.assets)
      ? release.assets.find(
          (item) =>
            typeof item.name === "string" && /\.exe$/i.test(item.name),
        )
      : null;

    if (
      typeof release.tag_name !== "string" ||
      !asset ||
      typeof asset.browser_download_url !== "string" ||
      !asset.browser_download_url.startsWith(
        siteConfig.installerRepositoryPrefix,
      ) ||
      typeof asset.size !== "number"
    ) {
      throw new Error("The latest release does not contain a valid Windows installer.");
    }

    document.querySelector("[data-version]").textContent =
      release.tag_name.replace(/^v/i, "");
    document.querySelector("[data-platform]").textContent = "Windows";
    document.querySelector("[data-size]").textContent =
      formatFileSize(asset.size);
    document.querySelector("[data-release-date]").textContent =
      formatReleaseDate(release.published_at);

    installerLink.href = asset.browser_download_url;
    installerLink.removeAttribute("aria-disabled");
    installerLink.classList.remove("button-disabled");
    installerLink.textContent = "Download for Windows";
    installerLink.setAttribute("download", asset.name);

    releaseNote.textContent =
      release.body?.trim() || release.name || "Latest release loaded.";
  } catch (error) {
    console.error("Unable to load the latest release.", error);
    document.querySelector("[data-version]").textContent = "Unavailable";
    document.querySelector("[data-platform]").textContent = "Unavailable";
    document.querySelector("[data-size]").textContent = "Unavailable";
    document.querySelector("[data-release-date]").textContent = "Unavailable";
    installerLink.textContent = "Installer unavailable";
    releaseNote.textContent =
      "Could not load the latest release. Refresh the page to try again.";
  }
}

loadLatestRelease();

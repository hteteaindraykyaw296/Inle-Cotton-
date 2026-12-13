import source from "./brand/cotton-nexus.png";

export function displayBrand() {
  const logo = new Image(1312, 1199);
  logo.alt = "";
  logo.src = source;
  document.querySelector(".site-name").prepend(logo);

  const fullSize = document.createElement("a");
  fullSize.href = source;
  fullSize.className = "brand-artwork";
  const artwork = logo.cloneNode();
  artwork.alt =
    "Cotton Nexus — Engineering Beyond Craftsmanship, full-size logo";
  fullSize.append(artwork);
  document.querySelector("footer").prepend(fullSize);
}

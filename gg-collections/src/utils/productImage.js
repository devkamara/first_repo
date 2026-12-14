export const PRODUCT_IMAGE_FALLBACK = "/placeholder.svg";

export function getProductImageSrc(image) {
  if (!image) return PRODUCT_IMAGE_FALLBACK;

  if (image.startsWith("./assets/images/")) {
    return `/images/${image.split("/").pop()}`;
  }

  if (image === "https://unsplash.com") {
    return "/placeholder.svg";
  }

  return image;
}

export function handleImageError(event) {
  if (event.currentTarget.src.endsWith(PRODUCT_IMAGE_FALLBACK)) return;
  event.currentTarget.src = PRODUCT_IMAGE_FALLBACK;
}

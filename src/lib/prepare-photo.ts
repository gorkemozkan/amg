const MAX_SIDE = 2400;
const QUALITY = 0.85;

/**
 * Redraws a photo as a JPEG of a sensible size. This also drops what the
 * camera hid in the file, such as where the photo was taken.
 * Fails when the browser cannot open the photo.
 */
export async function preparePhoto(file: File): Promise<Blob> {
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, MAX_SIDE / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  canvas.getContext("2d")?.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close();

  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => (blob ? resolve(blob) : reject(new Error("Empty photo"))),
      "image/jpeg",
      QUALITY,
    );
  });
}

// Each entry selects its artwork from the approved concept sheet.
// To replace one icon, set its image to your own asset and remove crop.
const sheet = {
  image: 'assets/icons/one-piece/dock-sheet.png',
  imageWidth: 1536,
  imageHeight: 1024,
};

export const appIconArtwork = {
  welcome: { ...sheet, crop: { x: 104, y: 120, width: 386, height: 380 } },
  about: { ...sheet, crop: { x: 573, y: 120, width: 392, height: 380 } },
  learning: { ...sheet, crop: { x: 1043, y: 120, width: 386, height: 380 } },
  contact: { ...sheet, crop: { x: 104, y: 569, width: 386, height: 375 } },
  terminal: { ...sheet, crop: { x: 573, y: 569, width: 392, height: 375 } },
  desktop: { ...sheet, crop: { x: 1042, y: 569, width: 388, height: 375 } },
};

export function getGoogleStaticMapUrl(
  lat: number,
  lon: number,
  apiKey: string,
  zoom: number = 20,
  size: string = "600x400",
  maptype: string = "satellite"
): string {
  if (!apiKey) return '';
  return `https://maps.googleapis.com/maps/api/staticmap?center=${lat},${lon}&zoom=${zoom}&size=${size}&maptype=${maptype}&key=${apiKey}`;
}

/**
 * Generates random coordinates within a specified radius of a center point
 * @param centerLat - Center latitude
 * @param centerLng - Center longitude
 * @param radiusKm - Radius in kilometers
 * @returns Object with lat and lng properties
 */
export function generateRandomCoordinates(
  centerLat: number,
  centerLng: number,
  radiusKm: number,
): { lat: number; lng: number } {
  const radiusDegrees = radiusKm / 111;
  const angle = Math.random() * 2 * Math.PI;
  const distance = Math.sqrt(Math.random()) * radiusDegrees;
  const latOffset = distance * Math.cos(angle);
  const lngOffset = (distance * Math.sin(angle)) / Math.cos((centerLat * Math.PI) / 180);

  return {
    lat: centerLat + latOffset,
    lng: centerLng + lngOffset,
  };
}

import { Structure } from './types';

export function calculateRoofArea(footprintSqft: number, pitchDegrees: number): number {
  const pitchFactor = 1.0 / Math.cos((pitchDegrees * Math.PI) / 180);
  return footprintSqft * pitchFactor;
}

export function detectPitch(imageData?: string): number {
  // Placeholder logic
  return 20.0;
}

export function identifyStructures(lat: number, lon: number): Structure[] {
  // Mock logic
  return [
    {
      name: "Main House",
      roof_area_sqft: 2800,
      roof_pitch_degrees: 30
    },
    {
      name: "Detached Garage",
      roof_area_sqft: 600,
      roof_pitch_degrees: 15
    }
  ];
}

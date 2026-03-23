export interface Structure {
  name: string;
  roof_area_sqft: number;
  roof_pitch_degrees: number;
}

export interface Estimate {
  removal_cost: number;
  material_cost: number;
  labor_cost: number;
  total_cost: number;
  squares: number;
}

export interface MaterialComparison {
  material_name: string;
  estimated_cost: number;
  lifespan_years: number;
  warranty_years: number;
  wind_rating_mph: number;
}

export interface ROI {
  annual_savings: number;
  ten_year_savings: number;
}

export interface PropertyValueIncrease {
  low_estimate: number;
  high_estimate: number;
}

export interface DamageAssessment {
  category: string;
  severity_factor: number;
}

export interface StructureResult {
  name: string;
  estimates: Estimate;
  comparisons: MaterialComparison[];
  dimensions: {
    area_sqft: number;
    pitch: number;
  };
}

export interface MeasurementResult {
  structure_results: StructureResult[];
  grand_total_cost: number;
  grand_total_squares: number;
  property_value: PropertyValueIncrease;
  solar_roi: ROI;
  damage_assessment: DamageAssessment;
  annual_sunlight_hours: number;
}

export interface LocationData {
  lat: number;
  lon: number;
  address: string;
}

export interface ReportData {
  location: LocationData;
  results: MeasurementResult;
  image_url: string;
}

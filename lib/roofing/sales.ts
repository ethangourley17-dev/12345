import { Estimate, MaterialComparison, ROI, PropertyValueIncrease, DamageAssessment } from './types';

export class DamageAssessor {
  assess(damageProbability: number): DamageAssessment {
    if (damageProbability < 0.3) {
      return { category: 'Intact', severity_factor: 1.0 };
    } else if (damageProbability < 0.7) {
      return { category: 'Minor Damage', severity_factor: 1.2 };
    } else {
      return { category: 'Severe Damage', severity_factor: 1.5 };
    }
  }
}

export class CostEstimator {
  private removalPricePerSq: number;
  private installPricePerSq: number;

  constructor(removalPricePerSq = 50.0, installPricePerSq = 350.0) {
    this.removalPricePerSq = removalPricePerSq;
    this.installPricePerSq = installPricePerSq;
  }

  calculateEstimate(
    areaSqft: number,
    pitchFactor: number = 1.0,
    wastePercent: number = 10.0,
    removalMultiplier: number = 1.0
  ): Estimate {
    const actualArea = areaSqft * pitchFactor * (1 + wastePercent / 100.0);
    const squares = actualArea / 100.0;

    const removalCost = squares * this.removalPricePerSq * removalMultiplier;
    const totalInstallCost = squares * this.installPricePerSq;
    const materialCost = totalInstallCost * 0.40;
    const laborCost = totalInstallCost * 0.60;
    const totalCost = removalCost + totalInstallCost;

    return {
      removal_cost: parseFloat(removalCost.toFixed(2)),
      material_cost: parseFloat(materialCost.toFixed(2)),
      labor_cost: parseFloat(laborCost.toFixed(2)),
      total_cost: parseFloat(totalCost.toFixed(2)),
      squares: parseFloat(squares.toFixed(2)),
    };
  }
}

export class MaterialComparator {
  compare(baseCost: number): MaterialComparison[] {
    return [
      {
        material_name: 'Asphalt Shingle',
        estimated_cost: parseFloat((baseCost * 1.0).toFixed(2)),
        lifespan_years: 20,
        warranty_years: 15,
        wind_rating_mph: 110,
      },
      {
        material_name: 'Metal Seam',
        estimated_cost: parseFloat((baseCost * 2.5).toFixed(2)),
        lifespan_years: 50,
        warranty_years: 40,
        wind_rating_mph: 140,
      },
      {
        material_name: 'Clay Tile',
        estimated_cost: parseFloat((baseCost * 3.0).toFixed(2)),
        lifespan_years: 75,
        warranty_years: 50,
        wind_rating_mph: 150,
      },
    ];
  }
}

export class ROIAnalyzer {
  calculatePropertyValueIncrease(totalProjectCost: number): PropertyValueIncrease {
    return {
      low_estimate: parseFloat((totalProjectCost * 0.60).toFixed(2)),
      high_estimate: parseFloat((totalProjectCost * 0.70).toFixed(2)),
    };
  }

  calculateSolarROI(
    annualSunlightHours: number,
    kwCapacity: number,
    energyRatePerKwh: number = 0.15
  ): ROI {
    const annualSavings = annualSunlightHours * kwCapacity * energyRatePerKwh;
    const tenYearSavings = annualSavings * 10;

    return {
      annual_savings: parseFloat(annualSavings.toFixed(2)),
      ten_year_savings: parseFloat(tenYearSavings.toFixed(2)),
    };
  }
}

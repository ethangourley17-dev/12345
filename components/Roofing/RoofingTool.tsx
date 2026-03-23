import React, { useState } from 'react';
import AddressInput from './AddressInput';
import ReportView from './ReportView';
import { ReportData, StructureResult } from '../../lib/roofing/types';
import { identifyStructures, calculateRoofArea } from '../../lib/roofing/measurement';
import { CostEstimator, MaterialComparator, ROIAnalyzer, DamageAssessor } from '../../lib/roofing/sales';
import { getGoogleStaticMapUrl } from '../../lib/roofing/satellite';

const RoofingTool: React.FC = () => {
  const [reportData, setReportData] = useState<ReportData | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const processAddress = async (address: string, apiKey: string) => {
    setIsLoading(true);
    setError(null);

    try {
      // 1. Mock Geocoding (In a real app, use Geocoding API)
      // For now, we use a fixed location or random if not matching the mock
      let lat = 53.4357;
      let lon = -113.2185;

      // 2. Fetch Image (Helper just generates URL)
      const imageUrl = getGoogleStaticMapUrl(lat, lon, apiKey);

      // 3. Identification
      // Simulating network delay
      await new Promise(resolve => setTimeout(resolve, 1500));
      const structures = identifyStructures(lat, lon);

      // 4. Sales/Measurement Logic
      const costEstimator = new CostEstimator();
      const materialComparator = new MaterialComparator();
      const roiAnalyzer = new ROIAnalyzer();
      const damageAssessor = new DamageAssessor();

      const annualSunlightHours = 2200;
      const damageProbability = 0.85; // Mock
      const solarCapacityKw = 10.5;

      const damageAssessment = damageAssessor.assess(damageProbability);

      let grandTotalCost = 0;
      let grandTotalSquares = 0;
      const structureResults: StructureResult[] = [];

      for (const struct of structures) {
        const actualArea = calculateRoofArea(struct.roof_area_sqft, struct.roof_pitch_degrees);
        const pitchFactor = 1.0 / Math.cos((struct.roof_pitch_degrees * Math.PI) / 180);

        const estimates = costEstimator.calculateEstimate(
            struct.roof_area_sqft,
            pitchFactor,
            10,
            damageAssessment.severity_factor
        );

        const comparisons = materialComparator.compare(estimates.total_cost);

        structureResults.push({
            name: struct.name,
            estimates,
            comparisons,
            dimensions: {
                area_sqft: actualArea,
                pitch: struct.roof_pitch_degrees
            }
        });

        grandTotalCost += estimates.total_cost;
        grandTotalSquares += estimates.squares;
      }

      const propertyValue = roiAnalyzer.calculatePropertyValueIncrease(grandTotalCost);
      const solarRoi = roiAnalyzer.calculateSolarROI(annualSunlightHours, solarCapacityKw);

      setReportData({
        location: { lat, lon, address },
        results: {
            structure_results: structureResults,
            grand_total_cost: grandTotalCost,
            grand_total_squares: grandTotalSquares,
            property_value: propertyValue,
            solar_roi: solarRoi,
            damage_assessment: damageAssessment,
            annual_sunlight_hours: annualSunlightHours
        },
        image_url: imageUrl
      });

    } catch (err) {
      console.error(err);
      setError("Failed to generate report. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto">
      {!reportData ? (
        <div className="py-12">
           <AddressInput onProcess={processAddress} isLoading={isLoading} />
           {error && (
             <div className="mt-4 p-4 bg-red-500/10 border border-red-500/20 text-red-400 rounded-xl text-center">
               {error}
             </div>
           )}
        </div>
      ) : (
        <div>
          <button
            onClick={() => setReportData(null)}
            className="mb-6 flex items-center gap-2 text-slate-400 hover:text-white transition-colors"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back to Search
          </button>
          <ReportView data={reportData} />
        </div>
      )}
    </div>
  );
};

export default RoofingTool;
